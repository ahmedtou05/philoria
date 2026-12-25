export type NovelStatus = "ongoing" | "completed" | "hiatus";

export type Author = {
  id: string;
  name: string;
  slug: string;
  avatar?: string;
  biography?: string;
};

export type Artwork = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type VisualTheme = {
  background: string;
  foreground: string;
  accent: string;
};

export type Chapter = {
  id: string;
  slug: string;
  number: number;
  title: string;
  illustration?: Artwork;
  theme?: Partial<VisualTheme>;
  publishedAt: string;
  wordCount: number;
};

export type StoryArc = {
  id: string;
  slug: string;
  number: number;
  title: string;
  description?: string;
  illustration?: Artwork;
  theme?: Partial<VisualTheme>;
  chapters: Chapter[];
};

export type Novel = {
  id: string;
  slug: string;
  title: string;
  originalTitle?: string;
  description: string;
  author: Author;
  status: NovelStatus;
  genres: string[];
  cover: Artwork;
  theme: VisualTheme;
  arcs: StoryArc[];
};
