export type Author = {
  handle: string;
  name: string;
  bio: string;
};

export type ChapterSummary = {
  slug: string;
  title: string;
  number: number;
  minutes: number;
  publishedAt: string;
};

export type Chapter = ChapterSummary & {
  revision: string;
  paragraphs: { id: string; text: string }[];
};

export type Work = {
  slug: string;
  title: string;
  pitch: string;
  synopsis: string;
  genres: string[];
  status: "ongoing" | "complete" | "hiatus" | "cancelled";
  author: Author;
  chapters: ChapterSummary[];
  cover?: string;
  illustration?: string;
  excerpt?: string;
  sample?: boolean;
  supportUrl?: string;
};

export const workUrl = (work: string) => "/novels/" + work;
export const readUrl = (work: string, chapter: string) => "/read/" + work + "/" + chapter;

export function filterWorks(works: Work[], query: string, genre: string, normalize: (value: string) => string) {
  const terms = normalize(query).split(" ").filter(Boolean);
  return works.filter((work) => {
    if (genre && !work.genres.includes(genre)) return false;
    const corpus = normalize([work.title, work.author.name, ...work.genres].join(" "));
    return terms.every((term) => corpus.includes(term));
  });
}
