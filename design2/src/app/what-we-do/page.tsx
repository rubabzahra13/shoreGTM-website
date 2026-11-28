import type { Metadata } from "next";
import { Actions } from "@/components/actions";
import { ClosingBand } from "@/components/closing-band";
import { FiveSteps } from "@/components/five-steps";
import { Hero } from "@/components/hero";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "What We Do",
  description: "Five steps from a problem to a working fix. Start at the one that matches where you are.",
};

const QUESTIONS = [
  ["Do we have to start with the Diagnostic?", "No. Start at the step that matches where you are."],
  ["Do you build, or only advise?", "Both. We can build it ourselves or work with your team and current providers."],
  ["Can you work with the tools we already use?", "Yes. Where it makes sense, we connect and improve them."],
  ["How do you measure success?", "We agree on the measure and record the starting point before work begins."],
];

export default function WhatWeDoPage() {
  return (
    <>
      <Hero image="compass.jpg" focus="right center" title="From “something’s off” to a working fix.">
        <p>Five steps. Start at the one that matches where you are.</p>
      </Hero>

      <main>
        <div className="section">
          <div className="wrap">
            <section className="start" aria-labelledby="start-title">
              <div>
                <h2 id="start-title">Start here</h2>
                <p>Take the free assessment (about 15 minutes) or book a call.</p>
              </div>
              <Actions callLabel="Book a call" />
            </section>
            <FiveSteps />
          </div>
        </div>

        <section className="section section-white" aria-labelledby="build">
          <div className="wrap">
            <div className="section-head"><h2 id="build">What we build</h2></div>
            <figure className="photo photo-wide">
              <img src={asset("patrick-meeting.jpg")} alt="Patrick Rooney reviewing a go-to-market plan with two colleagues" loading="lazy" style={{ objectPosition: "center 5%" }} />
            </figure>
            <div className="grid grid-3">
              <article className="card s1"><h3>Operations</h3><p>Less manual work in the day-to-day.</p></article>
              <article className="card s2"><h3>Sales and marketing</h3><p>Less research and admin, better-fit prospects.</p></article>
              <article className="card s4"><h3>Customer success</h3><p>Earlier warning of customers at risk.</p></article>
            </div>
            <p className="promise">AI handles the repetitive work. Your people review and decide.</p>
          </div>
        </section>

        <section className="section" aria-labelledby="questions">
          <div className="wrap">
            <div className="section-head"><h2 id="questions">Common questions</h2></div>
            <div className="faq">
              {QUESTIONS.map(([question, answer]) => (
                <details key={question}><summary>{question}</summary><p>{answer}</p></details>
              ))}
            </div>
          </div>
        </section>

        <ClosingBand white />
      </main>
    </>
  );
}
