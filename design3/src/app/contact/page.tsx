import type { Metadata } from "next";
import { PatrickByline } from "@/components/patrick-byline";
import { ASSESSMENT, CALL, EMAIL, external } from "@/lib/links";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell us what is slowing you down.",
};

export default function ContactPage() {
  return (
    <main className="page">
      <section className="wrap contact" aria-labelledby="headline">
        <div className="panel sheet">
          <h1 id="headline">Tell us what’s slowing you down.</h1>
          <p>30 minutes. No brief or sales pitch. We’ll talk through the problem and suggest a next step.</p>
          <PatrickByline />
          <a className="btn btn-main" href={CALL} {...external}>Book a 30-minute call</a>
        </div>
        <div className="panel sheet ways">
          <div>
            <h2>Email us</h2>
            <a className="big-link" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <p>We reply within one business day.</p>
          </div>
          <div>
            <h2>Prefer to start on your own?</h2>
            <a className="big-link" href={ASSESSMENT} {...external}>Take the free assessment</a>
            <p>It takes about 15 minutes.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
