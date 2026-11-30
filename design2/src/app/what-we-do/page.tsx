import type { Metadata } from "next";
import { Actions } from "@/components/actions";
import { CloseSection } from "@/components/close-section";
import { FiveSteps } from "@/components/five-steps";
import { Lines } from "@/components/lines";
import { PageLead } from "@/components/page-lead";
import { WavePhoto } from "@/components/wave-photo";

export const metadata: Metadata = {
  title: "What We Do",
  description: "Five steps from a problem to a working fix. Start at the one that matches where you are.",
};

const BUILD = [
  { title: "Operations", text: "Less manual work in the day-to-day." },
  { title: "Sales and marketing", text: "Less research and admin, better-fit prospects." },
  { title: "Customer success", text: "Earlier warning of customers at risk." },
];

const QUESTIONS = [
  ["Do we have to start with the Diagnostic?", "No. Start at the step that matches where you are."],
  ["Do you build, or only advise?", "Both. We can build it ourselves or work with your team and current providers."],
  ["Can you work with the tools we already use?", "Yes. Where it makes sense, we connect and improve them."],
  ["How do you measure success?", "We agree on the measure and record the starting point before work begins."],
];

export default function WhatWeDoPage() {
  return (
    <main>
      <PageLead title="From “something’s off” to a working fix." photo="v2/web/what-we-do.jpg" position="65% center">
        <p>Five steps. Start at the one that matches where you are.</p>
        <Actions />
        <p className="note">The assessment takes about 15 minutes.</p>
      </PageLead>

      <section className="path" aria-label="The five steps">
        <div className="wrap">
          <FiveSteps />
        </div>
      </section>

      <section className="row flip teal" aria-labelledby="build">
        <div className="wrap">
          <div className="copy">
            <h2 id="build">What we build</h2>
            <Lines items={BUILD} />
            <p className="promise">AI handles the repetitive work. Your people review and decide.</p>
          </div>
        </div>
        <WavePhoto src="patrick-meeting.jpg" alt="Patrick Rooney reviewing a go-to-market plan with two colleagues" edge="right" className="side teal-photo" position="48% center" />
      </section>

      <section className="questions" aria-labelledby="questions">
        <div className="wrap two-col">
          <h2 id="questions">Common questions</h2>
          <div className="faq">
            {QUESTIONS.map(([question, answer]) => (
              <details key={question}><summary>{question}</summary><p>{answer}</p></details>
            ))}
          </div>
        </div>
      </section>

      <CloseSection title="Not sure what’s wrong? Start there." text="No brief needed. Bring the problem that keeps coming up.">
        <Actions />
      </CloseSection>
    </main>
  );
}
