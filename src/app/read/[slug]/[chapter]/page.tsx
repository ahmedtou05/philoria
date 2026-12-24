import { notFound } from "next/navigation";
import { getWork, getChapter } from "@/modules/catalog/public";
import { Reader } from "@/modules/reading/reader";

type Props = { params: Promise<{ slug: string; chapter: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug, chapter: chapterSlug } = await params;
  const work = await getWork(slug);
  const chapter = work?.chapters.find((entry) => entry.slug === chapterSlug);
  return work && chapter ? { title: chapter.title + " · " + work.title } : {};
}

export default async function ReadPage({ params }: Props) {
  const { slug, chapter: chapterSlug } = await params;
  const work = await getWork(slug);
  if (!work) notFound();
  const chapter = await getChapter(work, chapterSlug);
  if (!chapter) notFound();
  const { paragraphs, ...summary } = chapter;
  const index = work.chapters.findIndex((entry) => entry.slug === chapter.slug);
  return <Reader key={chapter.revision} work={work.slug} workTitle={work.title} chapter={summary}
    previous={work.chapters[index - 1]} next={work.chapters[index + 1]} supportUrl={work.supportUrl}>
    {paragraphs.map(({ id, text }) => <p id={id} data-paragraph key={id}>{text}</p>)}
  </Reader>;
}
