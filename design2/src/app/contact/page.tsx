import type { Metadata } from "next";
import { PageLead } from "@/components/page-lead";
import { PatrickByline } from "@/components/patrick-byline";
import { ASSESSMENT, CALL, EMAIL, external } from "@/lib/links";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell us what is slowing you down.",
};

export default function ContactPage() {
  return (
    <main>
      <PageLead title="Tell us what’s slowing you down." photo="v2/web/contact.jpg" position="62% center">
        <p>30 minutes. No brief or sales pitch. We’ll talk through the problem and suggest a next step.</p>
        <PatrickByline />
        <div className="actions">
          <a className="btn btn-main" href={CALL} {...external}>Book a 30-minute call</a>
        </div>
      </PageLead>

      <section className="proof ways" aria-label="Other ways to start">
        <div className="wrap">
          <article>
            <h2>Email us</h2>
            <a className="big-link" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <p>We reply within one business day.</p>
          </article>
          <article>
            <h2>Prefer to start on your own?</h2>
            <a className="big-link" href={ASSESSMENT} {...external}>Take the free assessment</a>
            <p>It takes about 15 minutes.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
