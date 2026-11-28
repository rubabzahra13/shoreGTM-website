import type { Metadata } from "next";
import { Hero } from "@/components/hero";
import { ASSESSMENT, CALL, EMAIL, external } from "@/lib/links";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell us what is slowing you down.",
};

export default function ContactPage() {
  return (
    <>
      <Hero image="contact-hero.jpg" title="Tell us what’s slowing you down.">
        <p>30 minutes. No brief or sales pitch. We’ll talk through the problem and suggest a next step.</p>
      </Hero>

      <main>
        <section className="section">
          <div className="wrap">
            <div className="grid grid-2">
              <article className="card contact-card s4">
                <h3>Talk to us</h3>
                <div className="byline">
                  <img src={asset("patrick.png")} alt="" />
                  <p><strong>Patrick Rooney</strong>Founder, Shore GTM</p>
                </div>
                <a className="btn btn-main" href={CALL} {...external}>Book a 30-minute call</a>
              </article>
              <article className="card contact-card s2">
                <h3>Email us</h3>
                <p>We reply within one business day.</p>
                <a className="big-link" href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </article>
            </div>
            <p className="section-foot">
              Prefer to start on your own?{" "}
              <a className="text-link" href={ASSESSMENT} {...external}>Take the free 15-minute assessment</a>
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
