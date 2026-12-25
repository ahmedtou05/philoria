import { featuredNovel } from "./featured";
import type { Artwork, VisualTheme } from "./types";

export type GalleryItem = {
  id: string;
  type: "cover" | "chapter";
  title: string;
  number?: number;
  description: string;
  artwork: Artwork;
  theme: VisualTheme;
};

export const galleryItems: GalleryItem[] = [
  {
    id: "cover",
    type: "cover",
    title: featuredNovel.title,
    description: featuredNovel.description,
    artwork: featuredNovel.cover,
    theme: featuredNovel.theme,
  },
  {
    id: "chapter-01",
    type: "chapter",
    number: 1,
    title: "الليلة التي سقطت فيها السماء",
    description: "لكن قبل ذلك بساعة، كان كاي ريو يجرّ جثة.",
    artwork: {
      src: "/illustrations/novels/dead-sky/chapter-01.png",
      alt: "كاي ريو عند أسفل الدرج الحجري والمشرف يحمل فانوساً",
      width: 1024,
      height: 1536,
    },
    theme: {
      background: "#15110F",
      foreground: "#EFE5D5",
      accent: "#654737",
    },
  },
];
