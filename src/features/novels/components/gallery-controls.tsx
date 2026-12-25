import { ArrowLeft, ArrowRight } from "lucide-react";

import { formatChapterNumber } from "../utils";

type GalleryControlsProps = {
  current: number;
  total: number;
  onPrevious: () => void;
  onNext: () => void;
};

export function GalleryControls({
  current,
  total,
  onPrevious,
  onNext,
}: GalleryControlsProps) {
  return (
    <nav aria-label="التنقل بين الفصول" className="flex items-center gap-6">
      <button
        type="button"
        aria-label="السابق"
        onClick={onPrevious}
        disabled={current === 0}
        className="flex size-12 items-center justify-center rounded-full border border-current/20 transition-colors duration-200 hover:enabled:bg-white/10 disabled:cursor-default disabled:opacity-25"
      >
        <ArrowRight size={20} strokeWidth={1.4} />
      </button>

      <div dir="ltr" className="flex items-center gap-3 text-xs tabular-nums">
        <span>{formatChapterNumber(current + 1)}</span>

        <span className="h-px w-12 bg-current opacity-30" />

        <span className="opacity-50">{formatChapterNumber(total)}</span>
      </div>

      <button
        type="button"
        aria-label="التالي"
        onClick={onNext}
        disabled={current === total - 1}
        className="flex size-12 items-center justify-center rounded-full border border-current/20 transition-colors duration-200 hover:enabled:bg-white/10 disabled:cursor-default disabled:opacity-25"
      >
        <ArrowLeft size={20} strokeWidth={1.4} />
      </button>
    </nav>
  );
}
