"use client";

import Link from "next/link";
import { ArrowUpLeft, BookOpen, Bookmark } from "lucide-react";
import { useTranslations } from "next-intl";
import { readUrl, workUrl, type Work } from "@/modules/catalog/types";
import { number } from "@/lib/format";
import { chapterKey, toggleSave, useLocalLibrary } from "./local";

export function SaveWork({ slug }: { slug: string }) {
  const t = useTranslations("reader");
  const saved = useLocalLibrary().saves.includes(slug);
  return <button type="button" className="button outline" aria-pressed={saved} onClick={() => toggleSave(slug)}>
    <Bookmark size={18} fill={saved ? "currentColor" : "none"} />{t(saved ? "saved" : "save")}
  </button>;
}

export function ReadAction({ work, className = "button primary" }: { work: Work; className?: string }) {
  const t = useTranslations("catalog");
  const position = useLocalLibrary().progress[work.slug];
  const resumed = work.chapters.find((chapter) => chapter.slug === position?.chapter);
  const chapter = resumed ?? work.chapters[0];
  if (!chapter) return null;
  return <Link className={className} href={readUrl(work.slug, chapter.slug)}>
    <BookOpen size={18} />{t(resumed ? "resume" : "start")}
  </Link>;
}

export function ContinueReading({ works }: { works: Work[] }) {
  const t = useTranslations("catalog");
  const library = useLocalLibrary();
  const active = Object.values(library.progress).sort((a, b) => b.updatedAt - a.updatedAt).flatMap((item) => {
    const work = works.find((work) => work.slug === item.work);
    const chapter = work?.chapters.find((chapter) => chapter.slug === item.chapter);
    return work && chapter ? [{ work, chapter, item }] : [];
  })[0];
  if (!active) return null;
  const { work, chapter, item } = active;
  return <div className="continue wrap">
    <div><strong>{work.title}</strong><span>{chapter.title} · <bdi>{number(Math.round(item.progress * 100))}%</bdi></span></div>
    <Link className="text-link" href={readUrl(work.slug, chapter.slug)}>{t("resume")}<ArrowUpLeft size={18} /></Link>
  </div>;
}

export function ReadingStatus({ work, chapter }: { work: string; chapter: string }) {
  const t = useTranslations("catalog");
  const library = useLocalLibrary();
  const done = library.completions.includes(chapterKey(work, chapter));
  if (done) return <span className="chapter-status">{t("done")}</span>;
  if (library.progress[work]?.chapter === chapter) return <span className="chapter-status">{t("current")}</span>;
  return null;
}

export function LibraryContents({ works }: { works: Work[] }) {
  const t = useTranslations();
  const local = useLocalLibrary();
  const saved = works.filter((work) => local.saves.includes(work.slug));
  const history = Object.values(local.progress).sort((a, b) => b.updatedAt - a.updatedAt).flatMap((item) => {
    const work = works.find((work) => work.slug === item.work);
    const chapter = work?.chapters.find((chapter) => chapter.slug === item.chapter);
    return work && chapter ? [{ work, chapter }] : [];
  });
  const bookmarks = local.bookmarks.slice().reverse().flatMap((item) => {
    const work = works.find((work) => work.slug === item.work);
    const chapter = work?.chapters.find((chapter) => chapter.slug === item.chapter);
    return work && chapter ? [{ work, chapter, item }] : [];
  });

  if (!saved.length && !history.length && !bookmarks.length) return <div className="empty-state">
    <p>{t("reader.empty")}</p>
    <Link className="button primary" href="/novels">{t("site.exploreNovels")}</Link>
  </div>;

  return <div className="library-sections">
    {history.length > 0 && <section><h2>{t("reader.history")}</h2>
      <ul className="plain-list">{history.map(({ work, chapter }) =>
        <li key={work.slug}><Link href={readUrl(work.slug, chapter.slug)}>{work.title} · {chapter.title}</Link></li>)}</ul>
    </section>}
    {saved.length > 0 && <section><h2>{t("reader.savedWorks")}</h2>
      <ul className="plain-list">{saved.map((work) =>
        <li key={work.slug}><Link href={workUrl(work.slug)}>{work.title}</Link><SaveWork slug={work.slug} /></li>)}</ul>
    </section>}
    {bookmarks.length > 0 && <section><h2>{t("reader.bookmarks")}</h2>
      <ul className="plain-list">{bookmarks.map(({ work, chapter, item }) =>
        <li key={[work.slug, chapter.slug, item.revision, item.paragraph].join("/")}>
          <Link href={readUrl(work.slug, chapter.slug) + "#" + encodeURIComponent(item.paragraph)}>{work.title} · {chapter.title}</Link>
        </li>)}</ul>
    </section>}
  </div>;
}
