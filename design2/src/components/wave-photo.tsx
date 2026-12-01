import { asset } from "@/lib/asset";

type WavePhotoProps = {
  src: string;
  alt: string;
  /** Which side of the photo blends into the page along the wave. */
  edge: "left" | "right";
  className?: string;
  position?: string;
  eager?: boolean;
};

// The wave from the logo, top to bottom. Matches curve() in scripts/make-wave-masks.py.
const curve = (t: number) => 9 - 8 * Math.sin(2 * Math.PI * t - 0.2);

const line = (offset: number) =>
  Array.from({ length: 51 }, (_, i) => `${i ? "L" : "M"} ${(curve(i / 50) + offset).toFixed(2)} ${i * 2}`).join(" ");

// The mask fades from the curve out to 22% of the width (FEATHER in make-wave-masks.py).
// Its midpoint is 11%, so the single line sits exactly on the visible edge of the photo.
const EDGE_MIDPOINT = 11;

/** A photo that fades softly into the page along a wave, traced by one line on its edge. */
export function WavePhoto({ src, alt, edge, className, position = "center", eager = false }: WavePhotoProps) {
  return (
    <figure className={`wave wave-${edge}${className ? ` ${className}` : ""}`}>
      <img src={asset(src)} alt={alt} loading={eager ? "eager" : "lazy"} style={{ objectPosition: position }} />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d={line(EDGE_MIDPOINT)} />
      </svg>
    </figure>
  );
}
