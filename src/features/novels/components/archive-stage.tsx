"use client";

import type { GalleryItem } from "../gallery";
import { useGallery } from "../hooks/use-gallery";

import { ArchiveBackground } from "./archive-background";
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
      className="relative isolate flex h-[calc(100dvh-var(--header-height))] touch-pan-y flex-col overflow-x-clip motion-safe:transition-colors motion-safe:duration-700"
      style={{
        color: currentItem.theme.foreground,
      }}
    >
      <ArchiveBackground theme={currentItem.theme} />

      <GallerySlide item={currentItem} direction={gallery.direction} />

      <div className="flex shrink-0 items-center justify-center page-padding pb-[clamp(0.75rem,3vh,2rem)]">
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
