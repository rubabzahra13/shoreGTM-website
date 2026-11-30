import type { Metadata } from "next";
import { Closing } from "@/components/closing";
import { ServiceExplorer } from "@/components/service-explorer";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "What We Do",
  description: "Five services, from finding the problem to building the fix. Start with the one that matches yours.",
};

const BUILD = [
  { title: "Operations", text: "Less manual work in the day-to-day." },
  { title: "Sales and marketing", text: "Less research and admin, better-fit prospects." },
  { title: "Customer success", text: "Earlier warning of customers at risk." },
];

const QUESTIONS = [
  ["Do we have to start with the Diagnostic?", "No. Start with the service that matches your problem."],
  ["Do you build, or only advise?", "Both. We can build it ourselves or work with your team and current providers."],
  ["Can you work with the tools we already use?", "Yes. Where it makes sense, we connect and improve them."],
  ["How do you measure success?", "We agree on the measure and record the starting point before work begins."],
];

export default function WhatWeDoPage() {
  return (
    <main className="page">
      <section className="wrap" aria-labelledby="headline">
        <div className="panel sheet">
          <header className="sheet-head">
            <h1 id="headline">From “something’s off” to a working fix.</h1>
            <p>Five services. Start with the one that matches your problem.</p>
          </header>
          <ServiceExplorer />
        </div>
      </section>

      <section className="wrap" aria-labelledby="build">
        <div className="panel split" data-rise="">
          <div className="split-copy">
            <h2 id="build">What we build</h2>
            <ul className="lines">
              {BUILD.map((item) => (
                <li key={item.title}><h3>{item.title}</h3><p>{item.text}</p></li>
              ))}
            </ul>
            <p className="promise">AI handles the repetitive work. Your people review and decide.</p>
          </div>
          <img src={asset("patrick-meeting.jpg")} alt="Patrick Rooney reviewing a go-to-market plan with two colleagues" loading="lazy" />
        </div>
      </section>

      <section className="wrap" aria-labelledby="questions">
        <div className="panel sheet two-col" data-rise="">
          <h2 id="questions">Common questions</h2>
          <div className="faq">
            {QUESTIONS.map(([question, answer]) => (
              <details key={question}><summary>{question}</summary><p>{answer}</p></details>
            ))}
          </div>
        </div>
      </section>

      <Closing title="Not sure what’s wrong? Start there." />
    </main>
  );
}
