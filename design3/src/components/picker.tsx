"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ASSESSMENT, external } from "@/lib/links";
import { goTo, reducedMotion } from "@/lib/motion";
import { SERVICES, bearing, shortestTurn } from "@/lib/services";
import { Compass } from "./compass";

type PickerProps = {
  choice: number | null;
  onChoose: (index: number) => void;
};

/** The first screen. One click turns the needle and shows the service that fits the problem. */
export function Picker({ choice, onChoose }: PickerProps) {
  const needle = useRef<SVGGElement>(null);
  const dial = useRef<HTMLDivElement>(null);
  const match = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  const aim = useRef<number | null>(null);

  useEffect(() => {
    aim.current = hover ?? choice;
  }, [hover, choice]);

  // The needle points at the line in focus; otherwise it follows the pointer.
  useEffect(() => {
    const still = reducedMotion();
    let angle = 0;
    let pointer: number | null = null;
    let frame = 0;

    const onPointer = (event: PointerEvent) => {
      const box = dial.current?.getBoundingClientRect();
      if (!box) return;
      const dx = event.clientX - (box.left + box.width / 2);
      const dy = event.clientY - (box.top + box.height / 2);
      pointer = (Math.atan2(dx, -dy) * 180) / Math.PI;
    };

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      const idle = still ? 0 : (pointer ?? 8 * Math.sin(now / 1800));
      const goal = aim.current === null ? idle : bearing(aim.current);
      angle += shortestTurn(angle, goal) * (still ? 1 : 0.07);
      if (needle.current) needle.current.style.transform = `rotate(${angle}deg)`;
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  // Where the answer sits below the choices, bring it into view without another tap.
  useEffect(() => {
    if (choice === null || !window.matchMedia("(max-width: 960px)").matches) return;
    const box = match.current?.getBoundingClientRect();
    if (box) goTo(box.top + window.scrollY - 76);
  }, [choice]);

  const service = choice === null ? null : SERVICES[choice];

  return (
    <section className="start" id="start" aria-labelledby="headline">
      <div className="wrap">
        <div className="panel intro">
          <h1 id="headline">Where are you <em>stuck?</em></h1>
          <p className="lede">We help B2B companies find the problem and build the fix. Pick the one that sounds like you.</p>
          <ul className="quotes">
            {SERVICES.map((s, i) => (
              <li key={s.slug}>
                <button
                  type="button"
                  className="quote"
                  aria-pressed={choice === i}
                  onClick={() => onChoose(i)}
                  onPointerEnter={() => setHover(i)}
                  onPointerLeave={() => setHover(null)}
                  onFocus={() => setHover(i)}
                  onBlur={() => setHover(null)}
                >
                  <span>{s.quote}</span>
                  <span className="quote-service">{s.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel match" ref={match}>
          <div className="match-dial" ref={dial}>
            <Compass needleRef={needle} />
          </div>
          <div className="match-body" aria-live="polite">
            {service ? (
              <div className="match-card" key={service.slug}>
                <p className="eyebrow">Start with</p>
                <h2>{service.name}</h2>
                <p className="match-plain">{service.plain}</p>
                <ul className="checks">
                  {service.get.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <div className="match-actions">
                  <a className="btn btn-main" href={ASSESSMENT} {...external}>Take the free assessment</a>
                  <Link className="text-link" href={`/what-we-do?service=${service.slug}`}>How it works</Link>
                </div>
              </div>
            ) : (
              <div className="match-empty">
                <p className="eyebrow">Your match</p>
                <p>Pick a line and the needle will point to the service that fits.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
