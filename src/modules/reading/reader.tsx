"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Bookmark, List, Maximize, ScanLine, Settings2, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { number } from "@/lib/format";
import { readUrl, workUrl, type Chapter, type ChapterSummary } from "@/modules/catalog/types";
import {
  changePreferences, defaults, getLocalLibrary, palettes, sameLocation, savePosition, toggleBookmark, useLocalLibrary,
  type Location, type Preferences,
} from "./local";

type Props = {
  work: string;
  workTitle: string;
  chapter: Omit<Chapter, "paragraphs">;
  previous?: ChapterSummary;
  next?: ChapterSummary;
  supportUrl?: string;
  children: React.ReactNode;
};

const subscribeFullscreenSupport = () => () => {};
const hasFullscreenSupport = () => document.fullscreenEnabled;
const serverFullscreenSupport = () => false;

export function Reader({ work, workTitle, chapter, previous, next, supportUrl, children }: Props) {
  const t = useTranslations();
  const local = useLocalLibrary();
  const settings = useRef<HTMLDialogElement>(null);
  const settingsButton = useRef<HTMLButtonElement>(null);
  const prose = useRef<HTMLDivElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const showTools = useRef<HTMLButtonElement>(null);
  const focusButton = useRef<HTMLButtonElement>(null);
  const [focused, setFocused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [paragraph, setParagraph] = useState<string>();
  const fullscreen = useSyncExternalStore(subscribeFullscreenSupport, hasFullscreenSupport, serverFullscreenSupport);
  const preferences = local.preferences;
  const indexHref = workUrl(work) + "/chapters";

  const locate = useCallback((id: string, value: number): Location => ({
    work, chapter: chapter.slug, revision: chapter.revision, paragraph: id, updatedAt: Date.now(), progress: value,
  }), [work, chapter.slug, chapter.revision]);

  useEffect(() => {
    const element = prose.current;
    if (!element) return;
    const paragraphs = [...element.querySelectorAll<HTMLElement>("[data-paragraph]")];
    let disposed = false;
    let ready = false;
    let dirty = false;
    let pending = 0;
    let frame = 0;

    const position = () => {
      const available = Math.max(1, element.offsetHeight - window.innerHeight * 0.55);
      const value = Math.min(1, Math.max(0, (104 - element.getBoundingClientRect().top) / available));
      const marker = paragraphs.findLast((entry) => entry.getBoundingClientRect().top <= 132) ?? paragraphs[0];
      return { value, marker, complete: Boolean(end.current && end.current.getBoundingClientRect().top <= window.innerHeight - 24) };
    };
    const flush = () => {
      if (!dirty) return;
      const { value, marker, complete } = position();
      if (marker) savePosition(locate(marker.id, value), complete);
      dirty = false;
    };
    const measure = () => {
      const { value, marker } = position();
      setProgress(value);
      setParagraph(marker?.id);
    };
    const scroll = () => {
      if (!ready) return;
      dirty = true;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
      window.clearTimeout(pending);
      pending = window.setTimeout(flush, 350);
    };
    const hide = () => { if (document.visibilityState === "hidden") flush(); };
    const bootstrap = async () => {
      await document.fonts.ready;
      if (disposed) return;
      const current = getLocalLibrary().progress[work];
      const hash = window.location.hash.slice(1);
      const start = paragraphs.find((entry) => encodeURIComponent(entry.id) === hash)
        ?? (current?.chapter === chapter.slug ? paragraphs.find((entry) => entry.id === current.paragraph) : undefined);
      if (start) start.scrollIntoView({ block: "start" });
      ready = true;
      measure();
      if (start || !current || current.chapter !== chapter.slug) {
        dirty = true;
        flush();
      }
    };
    void bootstrap();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", hide);
    return () => {
      disposed = true;
      flush();
      cancelAnimationFrame(frame);
      window.clearTimeout(pending);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
      window.removeEventListener("pagehide", flush);
      document.removeEventListener("visibilitychange", hide);
    };
  }, [chapter.slug, locate, work]);

  const setFocusMode = useCallback((value: boolean) => {
    setFocused(value);
    requestAnimationFrame(() => (value ? showTools.current : focusButton.current)?.focus({ preventScroll: true }));
  }, []);

  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if (event.key === "Escape" && focused && !settings.current?.open) setFocusMode(false);
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [focused, setFocusMode]);

  const anchor = paragraph ? locate(paragraph, progress) : undefined;
  const marked = anchor && local.bookmarks.some((entry) => sameLocation(entry, anchor));
  const style = {
    "--prose-size": preferences.size ? preferences.size + "px" : undefined,
    "--prose-leading": preferences.leading,
    "--prose-width": preferences.width ? preferences.width + "px" : undefined,
    "--prose-font": preferences.font === "amiri" ? "Amiri, serif" : undefined,
  } as CSSProperties;
  const change = (patch: Partial<Preferences>) => changePreferences({ ...preferences, ...patch });

  return <main className="reader" data-palette={preferences.palette} style={style} id="main">
    {!focused && <header className="reader-header">
      <div className="reader-tools wrap">
        <Link className="icon-button" href={indexHref} aria-label={t("reader.index")} title={t("reader.index")}><List size={21} /></Link>
        <Link className="reader-work" href={workUrl(work)}>{workTitle}</Link>
        <div className="reader-actions">
          <button type="button" className="icon-button" aria-label={t(marked ? "reader.bookmarked" : "reader.bookmark")}
            aria-pressed={Boolean(marked)} disabled={!anchor} onClick={() => { if (anchor) toggleBookmark(anchor); }}>
            <Bookmark size={20} fill={marked ? "currentColor" : "none"} />
          </button>
          <button type="button" className="icon-button" aria-label={t("reader.focus")} title={t("reader.focus")}
            ref={focusButton} onClick={() => setFocusMode(true)}><ScanLine size={20} /></button>
          <button type="button" className="icon-button" aria-label={t("reader.options")} title={t("reader.options")}
            ref={settingsButton} onClick={() => settings.current?.showModal()}><Settings2 size={20} /></button>
        </div>
      </div>
      <progress className="reader-progress" value={progress} max={1} aria-label={t("reader.progress")} />
    </header>}
    {focused && <button ref={showTools} className="button outline restore-tools" type="button" onClick={() => setFocusMode(false)}>
      <ScanLine size={18} />{t("reader.restore")}
    </button>}
    <article className="reader-column">
      <header className="chapter-heading">
        <span>{t("catalog.chapter", { number: number(chapter.number) })}</span>
        <h1>{chapter.title}</h1>
      </header>
      <div className="prose" ref={prose}>{children}</div>
      <div ref={end} className="chapter-end">{t("reader.end")}</div>
      <nav className="chapter-nav" aria-label={t("reader.index")}>
        {next && <Link className="button reader-primary" href={readUrl(work, next.slug)}>{t("reader.next")}<ArrowLeft size={18}/></Link>}
        {previous && <Link className="button outline" href={readUrl(work, previous.slug)}><ArrowRight size={18}/>{t("reader.previous")}</Link>}
        <Link className="button outline" href={indexHref}>{t("reader.index")}</Link>
      </nav>
      {supportUrl && <a className="text-link" href={supportUrl} rel="noreferrer">ادعم الكاتب</a>}
    </article>
    <dialog ref={settings} className="reader-dialog" aria-labelledby="reader-settings-title"
      onClose={() => settingsButton.current?.focus()}>
      <div className="dialog-heading"><h2 id="reader-settings-title">{t("reader.options")}</h2>
        <button type="button" className="icon-button" aria-label={t("reader.close")} onClick={() => settings.current?.close()}><X size={21}/></button>
      </div>
      <fieldset><legend>{t("reader.palette")}</legend>
        <div className="palette-grid">{palettes.map((palette) => <button key={palette} type="button" className="palette-choice"
          data-preview={palette} aria-pressed={preferences.palette === palette} onClick={() => change({ palette })}>{t("reader." + palette)}</button>)}</div>
      </fieldset>
      <label className="field"><span>{t("reader.font")}</span><select value={preferences.font} onChange={(event) => change({ font: event.target.value === "amiri" ? "amiri" : "naskh" })}>
        <option value="naskh">{t("reader.naskh")}</option><option value="amiri">{t("reader.amiri")}</option>
      </select></label>
      <label className="field"><span>{t("reader.size")} <bdi>{number(preferences.size ?? 22)}</bdi></span>
        <input dir="ltr" type="range" min={14} max={36} value={preferences.size ?? 22} onChange={(event) => change({ size: event.target.valueAsNumber })} /></label>
      <label className="field"><span>{t("reader.line")} <bdi>{number(preferences.leading ?? 2)}</bdi></span>
        <input dir="ltr" type="range" min={1.4} max={2.8} step={0.05} value={preferences.leading ?? 2} onChange={(event) => change({ leading: event.target.valueAsNumber })} /></label>
      <label className="field"><span>{t("reader.width")} <bdi>{number(preferences.width ?? 720)}</bdi></span>
        <input dir="ltr" type="range" min={480} max={960} step={20} value={preferences.width ?? 720} onChange={(event) => change({ width: event.target.valueAsNumber })} /></label>
      <div className="actions">
        <button type="button" className="button outline" onClick={() => changePreferences(defaults)}>{t("reader.reset")}</button>
        {fullscreen && <button type="button" className="button outline" onClick={async () => {
          try {
            if (document.fullscreenElement) await document.exitFullscreen();
            else await document.documentElement.requestFullscreen();
          } catch {
            settings.current?.close();
          }
        }}><Maximize size={18} />{t("reader.fullscreen")}</button>}
      </div>
    </dialog>
  </main>;
}
