"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { STEPS } from "@/lib/steps";

/** Interactive diagram: pick a step to see its service in detail. */
export function FiveSteps() {
  const [current, setCurrent] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const scrollTo = useRef<number | null>(null);

  // A link such as /what-we-do#step-3 opens on that step.
  useEffect(() => {
    const openFromHash = () => {
      const n = Number(window.location.hash.replace("#step-", ""));
      if (n >= 1 && n <= STEPS.length) {
        scrollTo.current = n - 1;
        setCurrent(n - 1);
      }
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  // Scroll after the panel has moved, so narrow screens land in the right place.
  useEffect(() => {
    if (scrollTo.current !== current) return;
    scrollTo.current = null;
    requestAnimationFrame(() => tabs.current[current]?.scrollIntoView({ block: "start" }));
  }, [current]);

  const onKeyDown = (event: KeyboardEvent) => {
    const last = STEPS.length - 1;
    const next = {
      ArrowRight: Math.min(current + 1, last),
      ArrowDown: Math.min(current + 1, last),
      ArrowLeft: Math.max(current - 1, 0),
      ArrowUp: Math.max(current - 1, 0),
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setCurrent(next);
    tabs.current[next]?.focus();
  };

  const step = STEPS[current];
  // On narrow screens the panel sits directly under the selected arrow.
  const journeyStyle = { "--panel-order": (current + 1) * 2 + 1 } as CSSProperties;

  return (
    <div className="journey" style={journeyStyle}>
      <div className="steps" role="tablist" aria-label="Five steps" onKeyDown={onKeyDown}>
        {STEPS.map((s, i) => (
          <button
            key={s.name}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`step-${i + 1}`}
            className={`step s${i + 1}`}
            style={{ "--o": (i + 1) * 2 } as CSSProperties}
            aria-selected={i === current}
            aria-controls="step-panel"
            tabIndex={i === current ? 0 : -1}
            onClick={() => setCurrent(i)}
          >
            <span className="shape">
              <span className="num">STEP {i + 1}</span>
              <span className="name">{s.name}</span>
              <span className="plain">{s.plain}</span>
            </span>
            <span className="tag">{s.service}</span>
          </button>
        ))}
      </div>

      <section className={`panel s${current + 1}`} id="step-panel" role="tabpanel" aria-labelledby={`step-${current + 1}`} tabIndex={0}>
        <div className="panel-head">
          <h2>{current + 1}. {step.name}</h2>
          <p className="service">Service: {step.service}</p>
        </div>
        <div className="cols">
          <div><h3>Start here if</h3><p>{step.when}</p></div>
          <div><h3>What happens</h3><p>{step.how}</p></div>
          <div>
            <h3>You get</h3>
            <ul className="checks">
              {step.get.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
