import Link from "next/link";
import { ArrowUpLeft, BookOpen, Orbit } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { number } from "@/lib/format";
import { ReadingStatus } from "@/modules/reading/library-ui";
import { readUrl, workUrl, type ChapterSummary, type Work } from "./types";

export function Cover({ work }: { work: Work }) {
  return <div className="cover" aria-hidden="true">
    <div className="cover-inner">
      <span>{work.title}</span>
      <svg viewBox="0 0 100 110" fill="none">
        <path d="M13 104V44a37 37 0 0 1 74 0v60H13Z" stroke="currentColor"/>
        <path d="M22 104V48a28 28 0 0 1 56 0v56M31 104V53a19 19 0 0 1 38 0v51M41 104V62a9 9 0 0 1 18 0v42" stroke="currentColor"/>
        <path d="M13 104h74M6 109h88M50 16v11m-5-5h10" stroke="currentColor"/>
        <path d="M50 69v35" stroke="#a83f2b" strokeWidth="1.5"/>
      </svg>
      <small>{work.author.name}</small>
    </div>
  </div>;
}

export async function ChapterRow({ work, chapter, showWork = false }: { work: Work; chapter: ChapterSummary; showWork?: boolean }) {
  const t = await getTranslations("catalog");
  return <li>
    <Link className="chapter-row" href={readUrl(work.slug, chapter.slug)}>
      <span className="chapter-number" aria-label={t("chapter", { number: number(chapter.number) })}><bdi>{number(chapter.number)}</bdi></span>
      <span className="chapter-label">{chapter.title}{showWork && <small>{work.title}</small>}</span>
      <ReadingStatus work={work.slug} chapter={chapter.slug} />
      <span className="chapter-duration">{t("minutes", { number: number(chapter.minutes) })}</span>
      <ArrowUpLeft size={18} aria-hidden="true" />
    </Link>
  </li>;
}

export async function WorkCard({ work }: { work: Work }) {
  const t = await getTranslations("catalog");
  return <article className="work-card">
    <Link href={workUrl(work.slug)} className="cover-link" aria-label={work.title}><Cover work={work} /></Link>
    <div>
      <h2><Link href={workUrl(work.slug)}>{work.title}</Link></h2>
      <Link className="muted" href={"/authors/" + work.author.handle}>{work.author.name}</Link>
      <p>{work.pitch}</p>
      {work.sample && <small className="muted">{t("sample")}</small>}
    </div>
  </article>;
}

export async function ChapterDirectory({ work, chapters, showLink = false }: { work: Work; chapters: ChapterSummary[]; showLink?: boolean }) {
  const t = await getTranslations("catalog");
  return <section className="directory" aria-labelledby="directory-title">
    <div className="section-heading">
      <h2 id="directory-title"><BookOpen size={22} />{t("all")}</h2>
      {showLink && <Link className="text-link" href={workUrl(work.slug) + "/chapters"}>{t("all")}<ArrowUpLeft size={16}/></Link>}
    </div>
    <ul className="chapter-list">{chapters.map((chapter) => <ChapterRow key={chapter.slug} work={work} chapter={chapter} />)}</ul>
  </section>;
}

export async function ExperienceLink({ work }: { work: Work }) {
  const t = await getTranslations("catalog");
  return <Link className="button outline" href={workUrl(work.slug) + "/experience"}><Orbit size={18} />{t("experience")}</Link>;
}
