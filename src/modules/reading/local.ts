"use client";

import { useSyncExternalStore } from "react";
import { z } from "zod";

export const palettes = ["midnight", "ink", "paper", "daylight"] as const;
const preferencesSchema = z.object({
  palette: z.enum(palettes),
  size: z.number().min(14).max(36).optional(),
  leading: z.number().min(1.4).max(2.8).optional(),
  width: z.number().min(480).max(960).optional(),
  font: z.enum(["naskh", "amiri"]),
});
const locationSchema = z.object({
  work: z.string().min(1),
  chapter: z.string().min(1),
  revision: z.string().min(1),
  paragraph: z.string().min(1),
  progress: z.number().min(0).max(1),
  updatedAt: z.number().int().nonnegative(),
});
const librarySchema = z.object({
  version: z.literal(1),
  preferences: preferencesSchema,
  saves: z.array(z.string()).max(500),
  progress: z.record(z.string(), locationSchema),
  completions: z.array(z.string()).max(2000),
  bookmarks: z.array(locationSchema).max(500),
});

export type Location = z.infer<typeof locationSchema>;
export type Preferences = z.infer<typeof preferencesSchema>;
type LocalLibrary = z.infer<typeof librarySchema>;

const storageKey = "philoria-library-v1";
export const defaults: Preferences = { palette: "midnight", font: "naskh" };
const initial: LocalLibrary = { version: 1, preferences: defaults, saves: [], progress: {}, completions: [], bookmarks: [] };
const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cached = initial;
let memoryOnly = false;

function snapshot() {
  if (memoryOnly) return cached;
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw === cachedRaw) return cached;
    cachedRaw = raw;
    const parsed = raw && librarySchema.safeParse(JSON.parse(raw));
    cached = parsed && parsed.success ? parsed.data : initial;
  } catch {
    cached = initial;
  }
  return cached;
}

function update(change: (previous: LocalLibrary) => LocalLibrary) {
  cached = change(snapshot());
  try {
    cachedRaw = JSON.stringify(cached);
    localStorage.setItem(storageKey, cachedRaw);
  } catch {
    memoryOnly = true;
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === storageKey || event.key === null) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useLocalLibrary() {
  return useSyncExternalStore(subscribe, snapshot, () => initial);
}
export function getLocalLibrary() {
  return snapshot();
}
export function changePreferences(preferences: Preferences) {
  update((previous) => ({ ...previous, preferences }));
}
export function toggleSave(slug: string) {
  update((previous) => ({
    ...previous,
    saves: previous.saves.includes(slug) ? previous.saves.filter((item) => item !== slug) : [...previous.saves, slug].slice(-500),
  }));
}
export function savePosition(position: Location, finished = false) {
  update((previous) => {
    const current = previous.progress[position.work];
    const key = chapterKey(position.work, position.chapter);
    const completions = finished && !previous.completions.includes(key)
      ? [...previous.completions, key].slice(-2000) : previous.completions;
    return {
      ...previous,
      completions,
      progress: current && current.updatedAt > position.updatedAt
        ? previous.progress : { ...previous.progress, [position.work]: position },
    };
  });
}
export function chapterKey(work: string, chapter: string) {
  return work + "/" + chapter;
}
export function sameLocation(first: Location, second: Location) {
  return first.work === second.work && first.chapter === second.chapter
    && first.revision === second.revision && first.paragraph === second.paragraph;
}
export function toggleBookmark(position: Location) {
  update((previous) => ({
    ...previous,
    bookmarks: previous.bookmarks.some((item) => sameLocation(item, position))
      ? previous.bookmarks.filter((item) => !sameLocation(item, position))
      : [...previous.bookmarks, position].slice(-500),
  }));
}
