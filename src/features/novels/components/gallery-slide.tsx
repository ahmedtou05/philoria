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
            x: direction === 0 ? 0 : -direction * 70,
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
              stagger: 0.06,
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
      className="flex flex-1 flex-col items-center justify-center gap-6 page-padding py-6"
    >
      <div data-cover>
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
        className="flex flex-col items-center gap-3 text-center"
      >
        <span data-caption className="text-xs opacity-60">
          {item.type === "cover"
            ? "غلاف الرواية"
            : `الفصل ${formatChapterNumber(item.number ?? 0)}`}
        </span>

        <p
          data-caption
          className="max-w-md font-display text-xl leading-loose text-balance opacity-85 md:text-2xl"
        >
          {item.description}
        </p>
      </div>
    </div>
  );
}
