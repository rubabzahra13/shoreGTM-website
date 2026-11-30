"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { reducedMotion } from "@/lib/motion";

/** A number that counts to its value when it scrolls into view. */
export function Count({ to, from = 0 }: { to: number; from?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || reducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);
    const counter = { value: from };
    element.textContent = String(from);
    const tween = gsap.to(counter, {
      value: to,
      duration: 2,
      ease: "power2.out",
      onUpdate: () => { element.textContent = String(Math.round(counter.value)); },
      scrollTrigger: { trigger: element, start: "top 82%", once: true },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      element.textContent = String(to);
    };
  }, [from, to]);

  // The real value is in the page from the start, for screen readers and without scripts.
  return (
    <>
      <span ref={ref} aria-hidden="true">{to}</span>
      <span className="sr">{to}</span>
    </>
  );
}
