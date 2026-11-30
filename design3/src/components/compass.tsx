import { useId, type Ref } from "react";

type CompassProps = {
  /** The needle is turned through this. */
  needleRef?: Ref<SVGGElement>;
  /** Small version without lettering, for the guide button. */
  small?: boolean;
};

const TICKS = Array.from({ length: 72 }, (_, i) => i * 5);

// One point of the star, split down the middle so it catches the light.
const point = (length: number, width: number) => ({
  light: `M0 ${-length} L${-width} ${-width} L0 0 Z`,
  dark: `M0 ${-length} L${width} ${-width} L0 0 Z`,
});

/** The Shore compass: a pale dial and a fine needle, in brand colours. */
export function Compass({ needleRef, small = false }: CompassProps) {
  const bezel = `bezel${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const major = point(small ? 62 : 54, 8);
  const minor = point(34, 6);
  return (
    <svg className="compass" viewBox="-100 -100 200 200" aria-hidden="true">
      <defs>
        <linearGradient id={bezel} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".38" stopColor="#6db7ae" />
          <stop offset=".55" stopColor="#eef3f5" />
          <stop offset="1" stopColor="#136b6b" />
        </linearGradient>
      </defs>
      <circle className="c-face" r="96" />
      <circle r="95" fill="none" stroke={`url(#${bezel})`} strokeWidth="6" />
      <circle className="c-ring" r="88" />
      {!small && (
        <g className="c-ticks">
          {TICKS.map((t) => (
            <line key={t} y1={-88} y2={t % 45 === 0 ? -78 : -83} transform={`rotate(${t})`} />
          ))}
        </g>
      )}
      <g>
        {[45, 135, 225, 315].map((r) => (
          <g key={r} transform={`rotate(${r})`}>
            <path className="c-light" d={minor.light} />
            <path className="c-dark" d={minor.dark} />
          </g>
        ))}
        {[0, 90, 180, 270].map((r) => (
          <g key={r} transform={`rotate(${r})`}>
            <path className="c-light" d={major.light} />
            <path className="c-dark" d={major.dark} />
          </g>
        ))}
      </g>
      {!small && (
        <g className="c-letters">
          <text y="-66">N</text>
          <text x="67">E</text>
          <text y="67">S</text>
          <text x="-67">W</text>
        </g>
      )}
      <g ref={needleRef} className="c-needle">
        <path className="c-north" d={`M0 -80 L${small ? 9 : 6} 0 L${small ? -9 : -6} 0 Z`} />
        <path className="c-south" d={`M0 ${small ? 70 : 80} L${small ? 9 : 6} 0 L${small ? -9 : -6} 0 Z`} />
      </g>
      <circle className="c-hub" r="7" />
      <circle className="c-pin" r="2.5" />
    </svg>
  );
}
