"use client";

import { useRef } from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import type { GalleryItem } from "../gallery";
import { formatChapterNumber } from "../utils";

import { NovelCover } from "./novel-cover";

gsap.registerPlugin(useGSAP);

type GallerySlideProps = {
  item: GalleryItem;
  direction: number;
};

export function GallerySlide({ item, direction }: GallerySlideProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
        });

        timeline
          .from("[data-cover]", {
            x: -direction * 70,
            y: direction === 0 ? 24 : 0,
            rotation: direction * -2,
            scale: 0.96,
            opacity: 0,
            duration: 0.65,
          })
          .from(
            "[data-caption]",
            {
              y: 14,
              opacity: 0,
              duration: 0.4,
              stagger: 0.07,
            },
            "-=0.35",
          );
      });

      return () => media.revert();
    },
    {
      scope: containerRef,
      dependencies: [item.id, direction],
      revertOnUpdate: true,
    },
  );

  return (
  <div
    ref={containerRef}
    className="flex min-h-0 flex-1 flex-col items-center gap-[clamp(0.75rem,2.5vh,1.5rem)] page-padding py-[clamp(0.75rem,2vh,1.5rem)]"
  >
    <div
      data-cover
      className="flex min-h-0 w-full flex-1 items-center justify-center [container-type:size]"
    >
      <NovelCover
        novel={{
          title: item.title,
          cover: item.artwork,
        }}
      />
    </div>

    <div
      aria-live="polite"
      aria-atomic="true"
      className="flex shrink-0 flex-col items-center gap-2 text-center"
    >
      <span data-caption className="text-xs opacity-60">
        {item.type === "cover"
          ? "غلاف الرواية"
          : `الفصل ${formatChapterNumber(item.number ?? 0)}`}
      </span>

      <p
        data-caption
        className="line-clamp-2 h-[2lh] max-w-lg text-center font-display text-[clamp(1.125rem,2.5vh,1.5rem)] leading-[1.7] text-balance opacity-85"
      >
        {item.description}
      </p>
    </div>
  </div>
);
}
