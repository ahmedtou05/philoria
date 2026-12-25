import type { Novel } from "./types";

export const featuredNovel = {
  title: "سليل السماء الميتة",
  slug: "heir-of-the-dead-sky",

  description: "منذ ألف عام، لم يرَ أحدٌ النجوم. الليلة، سقطت إحداها في يده.",

  cover: {
    src: "/illustrations/novels/dead-sky/cover.png",
    alt: "كاي ريو يمد يده نحو نجمة تسقط من السماء",
    width: 1024,
    height: 1536,
  },

  theme: {
    background: "#0B1018",
    foreground: "#E8E3D8",
    accent: "#C5B298",
  },
} satisfies Pick<Novel, "title" | "slug" | "description" | "cover" | "theme">;
