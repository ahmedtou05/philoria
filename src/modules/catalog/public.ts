import "server-only";
import type { Chapter, Work } from "./types";

export async function getCatalog(): Promise<Work[]> {
  if (process.env.NODE_ENV === "production" || process.env.PHILORIA_DEMO === "0") return [];
  const { sampleWork } = await import("./fixture");
  return [sampleWork];
}

export async function getWork(slug: string) {
  return (await getCatalog()).find((work) => work.slug === slug);
}

export async function getChapter(work: Work, chapterSlug: string): Promise<Chapter | undefined> {
  if (!work.sample || process.env.NODE_ENV === "production") return undefined;
  const { sampleChapters } = await import("./fixture");
  return sampleChapters.find((chapter) => chapter.slug === chapterSlug);
}
