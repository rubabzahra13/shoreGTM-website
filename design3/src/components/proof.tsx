"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Count } from "./count";

/** The two published results, each shown shrinking from "before" to "after". */
export function Proof() {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setSeen(true), { threshold: 0.35 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="proof" id="proof" aria-labelledby="proof-title">
      <div className="wrap">
        <div className="panel sheet" data-rise="">
          <header>
            <p className="eyebrow">Proof</p>
            <h2 id="proof-title">Less drag. More headway.</h2>
          </header>

          <div className={seen ? "results seen" : "results"} ref={ref}>
            <article className="result">
              <p className="sector">Digital media and e-commerce</p>
              <p className="figure"><Count to={75} /><small>%</small></p>
              <h3>less time on order management</h3>
              <div className="gauge" role="img" aria-label="Time on order management fell from 100 to 25 percent">
                <span>Before</span><i style={{ "--to": 1 } as CSSProperties} />
                <span>After</span><i style={{ "--to": 0.25 } as CSSProperties} />
              </div>
              <p>Orders, scheduling and payroll prep moved into one dashboard. AI drafts the customer messages; people approve them.</p>
            </article>

            <article className="result">
              <p className="sector">Cybersecurity software</p>
              <p className="figure"><small>under </small><Count from={20} to={3} /><small> hrs</small></p>
              <h3>of weekly prospecting, down from 20</h3>
              <div className="gauge" role="img" aria-label="Weekly prospecting fell from 20 hours to under 3">
                <span>Before</span><i style={{ "--to": 1 } as CSSProperties} />
                <span>After</span><i style={{ "--to": 0.15 } as CSSProperties} />
              </div>
              <p>We built a system that finds warm introductions and handles the paperwork. The rep still decides who to ask and hits send.</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
