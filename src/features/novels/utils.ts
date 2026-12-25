import type { Chapter, Novel, StoryArc, VisualTheme } from "./types";

export function getNovelChapters(novel: Novel): Chapter[] {
  return novel.arcs.flatMap((arc) => arc.chapters);
}

export function getChapterCount(novel: Novel): number {
  return novel.arcs.reduce((total, arc) => total + arc.chapters.length, 0);
}

export function getReadingTime(wordCount: number): number {
  return Math.max(1, Math.ceil(wordCount / 200));
}

export function formatChapterNumber(number: number): string {
  return String(number).padStart(2, "0");
}

export function resolveTheme(
  novel: Novel,
  arc?: StoryArc,
  chapter?: Chapter,
): VisualTheme {
  return {
    ...novel.theme,
    ...arc?.theme,
    ...chapter?.theme,
  };
}

export function resolveArtwork(novel: Novel, arc?: StoryArc, chapter?: Chapter) {
  return chapter?.illustration ?? arc?.illustration ?? novel.cover;
}
