import Image from "next/image";

import type { Novel } from "../types";

type NovelCoverProps = {
  novel: Pick<Novel, "title" | "cover">;
};

export function NovelCover({ novel }: NovelCoverProps) {
  return (
    <figure className="@container relative aspect-2/3 w-[min(72vw,66.666cqh,440px)]">
      <div className="absolute inset-0 translate-x-2 translate-y-5 bg-black/40 blur-2xl" />

      <div className="relative h-full overflow-hidden shadow-2xl">
        <Image
          src={novel.cover.src}
          alt={novel.cover.alt}
          width={novel.cover.width}
          height={novel.cover.height}
          sizes="(max-width: 640px) 72vw, 440px"
          preload
          className="size-full object-cover"
        />

        <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/25 via-transparent to-black/10" />

        <div className="pointer-events-none absolute inset-y-0 right-0 w-[3%] bg-linear-to-l from-black/40 to-transparent" />

        <div className="absolute inset-x-0 top-[8%] text-center">
          <h1 className="px-[8%] font-display text-[10cqw] leading-normal font-bold text-balance text-[#eee6d5]">
            {novel.title}
          </h1>
        </div>
      </div>
    </figure>
  );
}
