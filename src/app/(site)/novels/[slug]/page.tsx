import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { ChapterDirectory, Cover, ExperienceLink } from "@/modules/catalog/components";
import { getWork } from "@/modules/catalog/public";
import { ReadAction, SaveWork } from "@/modules/reading/library-ui";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const work = await getWork((await params).slug);
  return work ? { title: work.title, description: work.pitch } : {};
}

export default async function NovelPage({ params }: Props) {
  const work = await getWork((await params).slug);
  if (!work) notFound();
  const t = await getTranslations("catalog");
  return <div className="wrap page-space">
    <section className="novel-summary">
      <Cover work={work}/>
      <div>
        <h1>{work.title}</h1>
        <Link className="text-link" href={"/authors/" + work.author.handle}>{work.author.name}</Link>
        <ul className="inline-meta">
          <li>{t(work.status)}</li>
          {work.genres.map((genre) => <li key={genre}>{genre}</li>)}
          {work.sample && <li>{t("sample")}</li>}
        </ul>
        <p>{work.synopsis}</p>
        <div className="actions"><ReadAction work={work}/><SaveWork slug={work.slug} /></div>
      </div>
    </section>
    {work.excerpt && <div className="experience-entry"><ExperienceLink work={work} /></div>}
    {work.chapters.length > 0 && <ChapterDirectory work={work} chapters={work.chapters.slice(0, 6)} showLink />}
    {work.supportUrl && <p><a className="text-link" href={work.supportUrl} rel="noreferrer">ادعم الكاتب</a></p>}
  </div>;
}
