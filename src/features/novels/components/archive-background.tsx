import type { VisualTheme } from "../types";

type ArchiveBackgroundProps = {
  theme: VisualTheme;
};

export function ArchiveBackground({ theme }: ArchiveBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 overflow-hidden"
      style={{
        top: "calc(-1 * var(--header-height))",
      }}
    >
      {/* Base atmosphere */}
      <div
        className="absolute inset-0 motion-safe:transition-colors motion-safe:duration-700"
        style={{
          backgroundColor: theme.background,
        }}
      />

      {/* Environmental lighting */}
      <div
        className="absolute inset-0 opacity-50 motion-safe:transition-colors motion-safe:duration-700"
        style={{
          backgroundColor: theme.accent,
          maskImage: "radial-gradient(ellipse 65% 75% at 50% 45%, black, transparent)",
        }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.35)_100%)]" />

      {/* Paper texture */}
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage: "url('/textures/grain.svg')",
          backgroundRepeat: "repeat",
        }}
      />
    </div>
  );
}
