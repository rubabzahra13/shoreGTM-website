"use client";

import { useEffect, useRef, useState } from "react";
import { goTo } from "@/lib/motion";
import { SERVICES, bearing, shortestTurn } from "@/lib/services";
import { Compass } from "./compass";

/** The five services. Picking one turns the needle and shows what happens and what you get. */
export function ServiceExplorer() {
  const [current, setCurrent] = useState(0);
  const [asked, setAsked] = useState(false);
  const needle = useRef<SVGGElement>(null);
  const detail = useRef<HTMLDivElement>(null);
  const angle = useRef(0);

  // A link such as /what-we-do?service=gtm-build opens on that service.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("service");
    const found = SERVICES.findIndex((s) => s.slug === slug);
    if (found >= 0) {
      setCurrent(found);
      setAsked(true);
    }
  }, []);

  useEffect(() => {
    angle.current += shortestTurn(angle.current, bearing(current));
    if (needle.current) needle.current.style.transform = `rotate(${angle.current}deg)`;
  }, [current]);

  // Where the detail sits below the list, bring it into view without another tap.
  useEffect(() => {
    if (!asked || !window.matchMedia("(max-width: 960px)").matches) return;
    const box = detail.current?.getBoundingClientRect();
    if (box) goTo(box.top + window.scrollY - 76);
  }, [current, asked]);

  const service = SERVICES[current];

  return (
    <div className="explorer">
      <ul className="tabs" aria-label="Services">
        {SERVICES.map((s, i) => (
          <li key={s.slug}>
            <button type="button" aria-pressed={i === current} aria-controls="service-detail" onClick={() => { setCurrent(i); setAsked(true); }}>
              <strong>{s.name}</strong>
              <span>{s.quote}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="detail" id="service-detail" ref={detail} aria-live="polite">
        <div className="detail-head">
          <div>
            <h2>{service.name}</h2>
            <p className="match-plain">{service.plain}</p>
          </div>
          <div className="detail-dial">
            <Compass needleRef={needle} />
          </div>
        </div>
        <div className="detail-cols" key={service.slug}>
          <div>
            <h3>What happens</h3>
            <p>{service.how}</p>
          </div>
          <div>
            <h3>You get</h3>
            <ul className="checks">
              {service.get.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
