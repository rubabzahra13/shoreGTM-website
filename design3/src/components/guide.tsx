"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { asset } from "@/lib/asset";
import { reducedMotion } from "@/lib/motion";
import { STATS } from "@/lib/stats";
import { Count } from "./count";

/** Patrick settles into view as the visitor scrolls. */
export function Guide() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const scrub = { trigger: ".portraits", start: "top 90%", end: "top 30%", scrub: 0.6 };
      gsap.fromTo(".portrait img", { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: scrub });
      gsap.fromTo(".inset", { y: 48 }, { y: -12, ease: "none", scrollTrigger: { trigger: section.current, start: "top bottom", end: "bottom top", scrub: true } });
    }, section);
    return () => context.revert();
  }, []);

  return (
    <section className="guide" id="guide" ref={section} aria-labelledby="guide-title">
      <div className="wrap">
        <div className="portraits">
          <figure className="portrait">
            <img src={asset("why-shore.jpg")} alt="Patrick Rooney speaking to a room" width={1018} height={988} loading="lazy" />
          </figure>
          <figure className="inset">
            <img src={asset("patrick-meeting.jpg")} alt="Patrick Rooney reviewing a go-to-market plan with two colleagues" loading="lazy" />
          </figure>
        </div>
        <div className="panel guide-copy">
          <div data-rise="">
            <p className="eyebrow">Your guide</p>
            <h2 id="guide-title">Led by someone who has been in your seat.</h2>
            <p className="name">Patrick Rooney, founder of Shore GTM</p>
          </div>
          <ul className="stats">
            {STATS.map((stat, i) => (
              <li key={stat.label} data-rise={i * 0.08}>
                <strong><Count to={stat.value} />{stat.suffix}</strong>
                {stat.label}
              </li>
            ))}
          </ul>
          <Link className="text-link" href="/about" data-rise="">Meet Patrick</Link>
        </div>
      </div>
    </section>
  );
}
