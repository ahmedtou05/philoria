import type { Novel } from "../types";

import { NovelCover } from "./novel-cover";

type ArchiveStageProps = {
  novel: Pick<Novel, "title" | "description" | "cover" | "theme">;
};

export function ArchiveStage({ novel }: ArchiveStageProps) {
  return (
    <section
      className="relative isolate flex min-h-[calc(100svh-var(--header-height))] flex-col"
      style={{
        color: novel.theme.foreground,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10"
        style={{
          top: "calc(-1 * var(--header-height))",
          backgroundColor: novel.theme.background,
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: `radial-gradient(
            ellipse at 50% 45%,
            ${novel.theme.accent}12,
            transparent 65%
          )`,
        }}
      />

      <div className="flex flex-1 flex-col items-center justify-center gap-8 page-padding py-8">
        <NovelCover novel={novel} />

        <p className="max-w-md text-center font-display text-xl leading-loose text-balance opacity-80 md:text-2xl">
          {novel.description}
        </p>
      </div>
    </section>
  );
}
