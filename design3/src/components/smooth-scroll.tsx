"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { reducedMotion, setScroller } from "@/lib/motion";

/** Smooth scrolling, kept in step with GSAP, and the shared "rise into view" effect. */
export function SmoothScroll() {
  const path = usePathname();

  useEffect(() => {
    if (reducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({ lerp: 0.11 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setScroller(lenis);

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((element) => {
        gsap.from(element, {
          y: 24,
          opacity: 0,
          duration: 1,
          delay: Number(element.dataset.rise) || 0,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });
    });

    return () => {
      context.revert();
      gsap.ticker.remove(tick);
      setScroller(null);
      lenis.destroy();
    };
  }, [path]);

  return null;
}
