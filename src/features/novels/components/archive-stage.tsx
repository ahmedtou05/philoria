"use client";

import type { GalleryItem } from "../gallery";
import { useGallery } from "../hooks/use-gallery";

import { GalleryControls } from "./gallery-controls";
import { GallerySlide } from "./gallery-slide";

type ArchiveStageProps = {
  items: GalleryItem[];
};

export function ArchiveStage({ items }: ArchiveStageProps) {
  const gallery = useGallery(items.length);

  const currentItem = items[gallery.index];

  if (!currentItem) return null;

  return (
    <section
      aria-label="معرض الرواية"
      aria-roledescription="معرض تفاعلي"
      tabIndex={0}
      onKeyDown={gallery.handleKeyDown}
      onWheel={gallery.handleWheel}
      onPointerDown={gallery.handlePointerDown}
      onPointerUp={gallery.handlePointerUp}
      onPointerCancel={gallery.handlePointerCancel}
      className="relative isolate flex min-h-[calc(100svh-var(--header-height))] touch-pan-y flex-col overflow-x-clip"
      style={{
        color: currentItem.theme.foreground,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 motion-safe:transition-colors motion-safe:duration-700"
        style={{
          top: "calc(-1 * var(--header-height))",
          backgroundColor: currentItem.theme.background,
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-10 motion-safe:transition-colors motion-safe:duration-700"
        style={{
          backgroundColor: currentItem.theme.accent,
          maskImage: "radial-gradient(ellipse at 50% 45%, black, transparent 65%)",
        }}
      />

      <GallerySlide item={currentItem} direction={gallery.direction} />

      <div className="flex items-center justify-center page-padding pb-8">
        <GalleryControls
          current={gallery.index}
          total={items.length}
          onPrevious={gallery.previous}
          onNext={gallery.next}
        />
      </div>
    </section>
  );
}
