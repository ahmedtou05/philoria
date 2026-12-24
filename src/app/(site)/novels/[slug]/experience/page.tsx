import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { ChapterDirectory } from "@/modules/catalog/components";
import { getWork } from "@/modules/catalog/public";
import { ReadAction } from "@/modules/reading/library-ui";
import { workUrl } from "@/modules/catalog/types";

export default async function ExperiencePage({ params }: { params: Promise<{ slug: string }> }) {
  const work = await getWork((await params).slug);
  if (!work) notFound();
  const t = await getTranslations("catalog");
  return <div className="experience">
    <section className="experience-hero">
      {work.sample && <div className="hero-plate" aria-hidden="true"><Image src="/art/city.webp" alt="" fill sizes="100vw" preload /></div>}
      <div className="wrap experience-header">
        <h1>{work.title}</h1><p>{work.pitch}</p>
        <div className="actions"><ReadAction work={work} />
          <Link className="button outline" href={workUrl(work.slug) + "/chapters"}>{t("all")}</Link></div>
        {work.sample && <p className="sample-note">{t("sample")}</p>}
      </div>
    </section>
    {work.excerpt && <section className="vellum experience-quote"><blockquote className="wrap">{work.excerpt}</blockquote></section>}
    <div className="wrap experience-body">
      <section><h2>{t("synopsis")}</h2><p>{work.synopsis}</p></section>
      {work.chapters.length > 0 && <ChapterDirectory work={work} chapters={work.chapters.slice(0, 8)} showLink />}
      <section><h2>{t("author")}</h2><Link className="text-link" href={"/authors/" + work.author.handle}>{work.author.name}</Link><p>{work.author.bio}</p></section>
      {work.supportUrl && <a className="button outline" href={work.supportUrl} rel="noreferrer">ادعم الكاتب</a>}
    </div>
  </div>;
}
