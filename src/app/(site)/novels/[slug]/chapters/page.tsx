import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { normalizeArabic } from "@/lib/format";
import { ChapterDirectory } from "@/modules/catalog/components";
import { getWork } from "@/modules/catalog/public";
import { workUrl } from "@/modules/catalog/types";

const pageSize = 24;

export default async function ChaptersPage({ params, searchParams }: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  const work = await getWork((await params).slug);
  if (!work) notFound();
  const [t, query] = await Promise.all([getTranslations(), searchParams]);
  const term = typeof query.q === "string" ? query.q.slice(0, 160) : "";
  const normalized = normalizeArabic(term);
  const found = work.chapters.filter((chapter) =>
    normalizeArabic(chapter.title).includes(normalized) || String(chapter.number) === normalized);
  const pages = Math.max(1, Math.ceil(found.length / pageSize));
  const requestedPage = Number(query.page);
  const page = Number.isSafeInteger(requestedPage) ? Math.min(pages, Math.max(1, requestedPage)) : 1;
  const directoryUrl = workUrl(work.slug) + "/chapters";
  const pageUrl = (value: number) => directoryUrl + "?" + new URLSearchParams({ q: term, page: String(value) });
  return <div className="wrap page-space">
    <Link className="text-link" href={workUrl(work.slug)}>{t("catalog.synopsis")}</Link>
    <h1>{work.title}</h1>
    {work.chapters.length > 0 && <form action={directoryUrl} className="search-form">
      <label className="field search-field"><span>{t("catalog.searchChapters")}</span>
        <input name="q" type="search" defaultValue={term} maxLength={160} /></label>
      <button className="button primary" type="submit">{t("site.search")}</button>
    </form>}
    {found.length > 0
      ? <ChapterDirectory work={work} chapters={found.slice((page - 1) * pageSize, page * pageSize)} />
      : <p className="empty-state">{term ? "لم نجد فصلًا مطابقًا." : "لم تُنشر فصول بعد."}</p>}
    {pages > 1 && <nav className="actions pagination" aria-label={t("catalog.all")}>
      {page > 1 && <Link className="button outline" href={pageUrl(page - 1)}>{t("catalog.prevPage")}</Link>}
      {page < pages && <Link className="button outline" href={pageUrl(page + 1)}>{t("catalog.nextPage")}</Link>}
    </nav>}
  </div>;
}
