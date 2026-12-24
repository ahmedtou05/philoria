import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpLeft, Feather } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ChapterRow, Cover } from "@/modules/catalog/components";
import { getCatalog } from "@/modules/catalog/public";
import { workUrl } from "@/modules/catalog/types";
import { ContinueReading, ReadAction } from "@/modules/reading/library-ui";

export default async function HomePage() {
  const [t, works] = await Promise.all([getTranslations(), getCatalog()]);
  const featured = works[0];
  const latest = works.flatMap((work) => work.chapters.map((chapter) => ({ work, chapter })))
    .sort((a, b) => b.chapter.publishedAt.localeCompare(a.chapter.publishedAt)).slice(0, 4);

  return <>
    <section className="hero">
      <div className="hero-plate" aria-hidden="true">
        <Image src="/art/library.webp" alt="" fill sizes="(max-width: 720px) 100vw, 75vw" preload />
      </div>
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <h1>{t("site.promise")}</h1>
          <p>{t("site.intro")}</p>
          <div className="actions">
            <Link href="/novels" className="button primary">{t("site.exploreNovels")}<ArrowLeft size={19} /></Link>
            <Link href="/publish" className="text-link">{t("site.publish")}</Link>
          </div>
        </div>
      </div>
    </section>
    <ContinueReading works={works} />
    {works.length >= 5 ? <section className="vellum collection">
      <div className="wrap">
        <div className="section-heading"><h2>{t("catalog.featured")}</h2><Link href="/novels" className="text-link">{t("site.explore")}</Link></div>
        <div className="collection-shelf">{works.slice(0, 5).map((work) =>
          <Link className="shelf-work" key={work.slug} href={workUrl(work.slug)}>
            <Cover work={work} /><strong>{work.title}</strong><small>{work.author.name}</small>
          </Link>)}</div>
      </div>
    </section> : featured ? <section className="featured vellum" aria-labelledby="featured-title">
      <div className="wrap featured-inner">
        <Link href={workUrl(featured.slug)} className="cover-link" aria-label={featured.title}><Cover work={featured} /></Link>
        <div className="featured-copy">
          <h2 id="featured-title">{t("catalog.featured")}</h2>
          <h3><Link href={workUrl(featured.slug)}>{featured.title}</Link></h3>
          <Link className="featured-author" href={"/authors/" + featured.author.handle}>{featured.author.name}</Link>
          <p>{featured.pitch}</p>
          <div className="actions">
            <ReadAction work={featured} className="button dark-button" />
            <Link className="text-link" href={workUrl(featured.slug)}>{t("catalog.synopsis")}<ArrowUpLeft size={17} /></Link>
          </div>
          {featured.sample && <p className="sample-note">{t("catalog.sample")}</p>}
        </div>
        {featured.sample && <div className="featured-plate" aria-hidden="true">
          <Image src="/art/key.webp" alt="" fill sizes="(max-width: 720px) 0px, 31vw" />
        </div>}
      </div>
    </section> : <section className="vellum"><div className="wrap vacant">
      <h2>{t("catalog.featured")}</h2><p>{t("catalog.empty")}</p>
    </div></section>}
    {latest.length > 0 && <section className="wrap latest" aria-labelledby="recent-title">
      <div className="section-heading">
        <h2 id="recent-title">{t("catalog.recent")}</h2>
        {featured && <Link className="text-link" href={workUrl(featured.slug) + "/chapters"}>{t("catalog.all")}<ArrowUpLeft size={17} /></Link>}
      </div>
      <ul className="chapter-list">{latest.map(({ work, chapter }) =>
        <ChapterRow key={work.slug + "/" + chapter.slug} work={work} chapter={chapter} showWork />)}</ul>
    </section>}
    <section className="vellum">
      <div className="wrap invitation">
        {featured && <div className="founder">
          <h2>{t("catalog.author")}</h2>
          <h3><Link href={"/authors/" + featured.author.handle}>{featured.author.name}</Link></h3>
          <p>{featured.author.bio}</p>
        </div>}
        <div className="invitation-content">
          <Feather className="invitation-feather" aria-hidden="true" />
          <h2>{t("publish.invite")}</h2><p>{t("publish.intro")}</p>
          <Link className="text-link" href="/publish">{t("site.publish")}<ArrowUpLeft size={17} /></Link>
        </div>
      </div>
    </section>
  </>;
}
