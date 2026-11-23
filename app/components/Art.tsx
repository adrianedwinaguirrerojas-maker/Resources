import { ART, VIEWBOX, type ArtKind } from "./art/art";

export type { ArtKind };

/** SVG illustration of a section. Fills its container (must be position: relative). */
export default function Art({ kind, className = "" }: { kind: ArtKind; className?: string }) {
  return (
    <div className={`visual ${className}`} aria-hidden="true">
      <svg
        className="art"
        viewBox={VIEWBOX[kind]}
        preserveAspectRatio="xMidYMid meet"
        focusable="false"
        dangerouslySetInnerHTML={{ __html: ART[kind] }}
      />
    </div>
  );
}