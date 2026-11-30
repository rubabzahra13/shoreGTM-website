import Link from "next/link";
import type { CSSProperties } from "react";
import { Actions } from "@/components/actions";
import { CloseSection } from "@/components/close-section";
import { ExperienceStats } from "@/components/experience-stats";
import { Lines } from "@/components/lines";
import { PageLead } from "@/components/page-lead";
import { PatrickByline } from "@/components/patrick-byline";
import { WavePhoto } from "@/components/wave-photo";
import { STEPS } from "@/lib/steps";
import { asset } from "@/lib/asset";

const SIGNS = [
  { title: "Growth is off plan.", text: "Everyone has a different idea why." },
  { title: "Your team is buried in manual work.", text: "Hours go to research, data entry and chasing details." },
  { title: "You have plenty of AI ideas.", text: "You don’t know which will pay off." },
];

export default function HomePage() {
  return (
    <main>
      <PageLead home title="Find what’s slowing your business down." photo="v2/web/home.jpg">
        <p>We help B2B companies find the problem, choose what’s worth fixing, and build the fix with you, using AI where it helps.</p>
        <Actions />
        <p className="note">The assessment takes about 15 minutes.</p>
      </PageLead>

      <section className="proof" aria-label="Results">
        <div className="wrap">
          <article>
            <p className="figure">20<span> to under </span>3</p>
            <div>
              <h2>Hours a week spent prospecting</h2>
              <p>Cybersecurity software. We built a system that finds warm introductions and handles the paperwork. The rep still decides who to ask and hits send.</p>
            </div>
          </article>
          <article>
            <p className="figure">75%<span> less</span></p>
            <div>
              <h2>Time spent on order management</h2>
              <p>Digital media and e-commerce. Orders, scheduling and payroll prep moved into one dashboard. AI drafts the customer messages; people approve them.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="row flip signs" aria-labelledby="signs">
        <WavePhoto src="v2/web/problem-sand.jpg" alt="" edge="right" className="side" position="60% center" />
        <div className="wrap">
          <div className="copy">
            <h2 id="signs">Sound familiar?</h2>
            <Lines items={SIGNS} />
          </div>
        </div>
      </section>

      <section className="help" aria-labelledby="help">
        <div className="wrap">
          <div className="help-top">
            <div>
              <h2 id="help">You don’t need to know the answer yet.</h2>
              <p>Five steps. Start at the one that matches where you are.</p>
              <Link className="text-link" href="/what-we-do">See how we work</Link>
            </div>
            <figure className="compass">
              <img src={asset("compass.jpg")} alt="An antique compass resting on a map" loading="lazy" />
            </figure>
          </div>
          <div className="journey journey-compact">
            {STEPS.map((step, i) => (
              <Link key={step.name} className={`step s${i + 1}`} href={`/what-we-do#step-${i + 1}`} style={{ "--o": i + 1 } as CSSProperties}>
                <span className="shape">
                  <span className="num">STEP {i + 1}</span>
                  <span className="name">{step.name}</span>
                  <span className="plain">{step.summary}</span>
                </span>
                <span className="tag">{step.service}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="row teal" aria-labelledby="why">
        <div className="wrap">
          <div className="copy">
            <h2 id="why">Led by someone who has been in your seat.</h2>
            <PatrickByline />
            <p>Patrick Rooney has spent his career building, running, growing, and changing businesses.</p>
            <p>He founded and sold Zocalo Group to Omnicom, founded QUEsocial, later acquired by private equity, and led the integration of seven businesses into one company. He has served as a CEO, CMO, GM, and Chief Marketing &amp; Innovation Officer.</p>
            <ExperienceStats />
            <Link className="text-link" href="/about">Meet Patrick</Link>
          </div>
        </div>
        <WavePhoto src="why-shore.jpg" alt="Patrick Rooney speaking to a room" edge="left" className="side teal-photo" position="right top" />
      </section>

      <CloseSection tucked title="Not sure what’s wrong? Start there." text="No brief needed. Bring the problem that keeps coming up.">
        <Actions />
      </CloseSection>
    </main>
  );
}
