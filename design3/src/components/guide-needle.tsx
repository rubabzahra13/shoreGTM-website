"use client";

import { useEffect, useRef, useState } from "react";
import { goTo } from "@/lib/motion";
import { Compass } from "./compass";

const SCENES = [
  { id: "proof", label: "See the proof" },
  { id: "guide", label: "Meet your guide" },
  { id: "shore", label: "Come ashore" },
];

/** The compass that stays with the visitor, turning as they travel and pointing to what is next. */
export function GuideNeedle() {
  const needle = useRef<SVGGElement>(null);
  const [next, setNext] = useState(0);
  const [away, setAway] = useState(false);

  useEffect(() => {
    const update = () => {
      const view = window.innerHeight;
      const travel = window.scrollY / (document.documentElement.scrollHeight - view || 1);
      if (needle.current) needle.current.style.transform = `rotate(${180 - travel * 540}deg)`;
      const found = SCENES.findIndex((s) => (document.getElementById(s.id)?.getBoundingClientRect().top ?? 0) > view * 0.45);
      setNext(found);
      // The first screen has its own compass.
      setAway(window.scrollY < view * 0.5 || found === -1);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scene = SCENES[next] ?? SCENES[SCENES.length - 1];
  return (
    <button type="button" className={away ? "guide-needle away" : "guide-needle"} onClick={() => goTo(scene.id)} tabIndex={away ? -1 : 0} aria-hidden={away}>
      <span className="guide-label"><small>Next</small>{scene.label}</span>
      <Compass needleRef={needle} small />
    </button>
  );
}
