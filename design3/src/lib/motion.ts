import type Lenis from "lenis";

let lenis: Lenis | null = null;

export const setScroller = (instance: Lenis | null) => {
  lenis = instance;
};

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Scroll to a position or an element id, smoothly unless the visitor prefers less motion. */
export function goTo(target: number | string) {
  const top =
    typeof target === "number"
      ? target
      : (document.getElementById(target)?.getBoundingClientRect().top ?? 0) + window.scrollY;
  if (lenis) lenis.scrollTo(top, { duration: 1.4 });
  else window.scrollTo({ top, behavior: reducedMotion() ? "auto" : "smooth" });
}
