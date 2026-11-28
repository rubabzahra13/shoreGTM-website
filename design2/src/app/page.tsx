import Link from "next/link";
import type { CSSProperties } from "react";
import { Actions } from "@/components/actions";
import { ClosingBand } from "@/components/closing-band";
import { ExperienceStats } from "@/components/experience-stats";
import { Hero } from "@/components/hero";
import { STEPS } from "@/lib/steps";
import { asset } from "@/lib/asset";

export default function HomePage() {
  return (
    <>
      <Hero image="home-hero.jpg" title="Find what’s slowing your business down." large>
        <p>We help B2B companies find the problem, choose what’s worth fixing, and build the fix with you, using AI where it helps.</p>
        <Actions />
        <p className="note">The assessment takes about 15 minutes.</p>
      </Hero>

      <main>
        <section className="section" aria-labelledby="signs">
          <div className="wrap">
            <div className="section-head"><h2 id="signs">Sound familiar?</h2></div>
            <div className="grid grid-3">
              <article className="card s1"><h3>Growth is off plan.</h3><p>Everyone has a different idea why.</p></article>
              <article className="card s2"><h3>Your team is buried in manual work.</h3><p>Hours go to research, data entry and chasing details.</p></article>
              <article className="card s4"><h3>You have plenty of AI ideas.</h3><p>You don’t know which will pay off.</p></article>
            </div>
          </div>
        </section>

        <section className="section section-white" aria-labelledby="help">
          <div className="wrap">
            <div className="section-head"><h2 id="help">You don’t need to know the answer yet.</h2></div>
            <figure className="photo photo-wide">
              <img src={asset("patrick-workshop.jpg")} alt="Patrick Rooney leading a strategy workshop at a whiteboard" loading="lazy" style={{ objectPosition: "center 5%" }} />
            </figure>
            <div className="journey journey-compact">
              {STEPS.map((step, i) => (
                <Link key={step.name} className={`step s${i + 1}`} href={`/what-we-do#step-${i + 1}`} style={{ "--o": i + 1 } as CSSProperties}>
                  <span className="shape">
                    <span className="num">STEP {i + 1}</span>
                    <span className="name">{step.name}</span>
                    <span className="plain">{step.summary}</span>
                  </span>
                </Link>
              ))}
            </div>
            <p className="section-foot"><Link className="text-link" href="/what-we-do">See how we work</Link></p>
          </div>
        </section>

        <section className="section" aria-labelledby="results">
          <div className="wrap">
            <div className="section-head"><h2 id="results">Less busywork. More time for customers.</h2></div>
            <div className="grid grid-2">
              <article className="card s2">
                <p className="eyebrow">Cybersecurity software</p>
                <p className="metric">20 to under 3</p>
                <p className="metric-label">hours a week spent prospecting</p>
                <p>We built a system that finds warm introductions and handles the paperwork. The rep still decides who to ask and hits send.</p>
              </article>
              <article className="card s4">
                <p className="eyebrow">Digital media and e-commerce</p>
                <p className="metric">75% less</p>
                <p className="metric-label">time spent on order management</p>
                <p>Orders, scheduling and payroll prep moved into one dashboard. AI drafts the customer messages; people approve them.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section section-white" aria-labelledby="why">
          <div className="wrap split">
            <figure className="photo">
              <img src={asset("why-shore.jpg")} alt="Patrick Rooney speaking to a room" loading="lazy" />
            </figure>
            <div>
              <h2 id="why">Led by someone who has been in your seat.</h2>
              <p>Patrick Rooney has spent his career building, running, growing, and changing businesses.</p>
              <p>He founded and sold Zocalo Group to Omnicom, founded QUEsocial, later acquired by private equity, and led the integration of seven businesses into one company. He has served as a CEO, CMO, GM, and Chief Marketing &amp; Innovation Officer.</p>
              <ExperienceStats />
              <Link className="text-link" href="/about">Meet Patrick</Link>
            </div>
          </div>
        </section>

        <ClosingBand />
      </main>
    </>
  );
}
