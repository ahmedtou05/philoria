import Link from "next/link";
import { Search } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { normalizeArabic } from "@/lib/format";
import { WorkCard } from "@/modules/catalog/components";
import { getCatalog } from "@/modules/catalog/public";
import { filterWorks } from "@/modules/catalog/types";

export const metadata = { title: "استكشف الروايات" };

export default async function BrowsePage({ searchParams }: { searchParams: Promise<{ q?: string; genre?: string }> }) {
  const [t, works, params] = await Promise.all([getTranslations(), getCatalog(), searchParams]);
  const query = typeof params.q === "string" ? params.q.slice(0, 160) : "";
  const genre = typeof params.genre === "string" ? params.genre : "";
  const genres = [...new Set(works.flatMap((work) => work.genres))];
  const results = filterWorks(works, query, genre, normalizeArabic);
  return <div className="wrap page-space">
    <h1>{t("site.exploreNovels")}</h1>
    {works.length > 0 && <form className="search-form" action="/novels" id="search">
      <label className="field search-field"><span>{t("catalog.searchLabel")}</span>
        <input name="q" type="search" defaultValue={query} maxLength={160} /></label>
      {works.length >= 5 && <label className="field"><span>النوع الأدبي</span>
        <select name="genre" defaultValue={genre}><option value="">جميع الأنواع</option>
          {genres.map((item) => <option key={item}>{item}</option>)}
        </select></label>}
      <button type="submit" className="button primary"><Search size={17}/>{t("site.search")}</button>
    </form>}
    {results.length > 0 ? <div className={works.length >= 5 ? "work-grid" : "work-results"}>
      {results.map((work) => <WorkCard key={work.slug} work={work} />)}
    </div> : <div className="empty-state">
      <p>{t(works.length ? "catalog.noResults" : "catalog.empty")}</p>
      {works.length > 0 && <Link className="text-link" href="/novels">{t("site.exploreNovels")}</Link>}
    </div>}
  </div>;
}
