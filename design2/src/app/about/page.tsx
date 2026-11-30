import type { Metadata } from "next";
import { CloseSection } from "@/components/close-section";
import { ExperienceStats } from "@/components/experience-stats";
import { Lines } from "@/components/lines";
import { PatrickByline } from "@/components/patrick-byline";
import { WavePhoto } from "@/components/wave-photo";
import { CALL, external } from "@/lib/links";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "About",
  description: "Patrick Rooney has spent his career building, running, growing, and changing businesses.",
};

const PRINCIPLES = [
  { title: "The business problem comes first.", text: "Technology follows." },
  { title: "Evidence over opinion.", text: "We test assumptions against your data." },
  { title: "Plan through to build.", text: "We can stay until the solution is in use." },
];

export default function AboutPage() {
  return (
    <main>
      {/* This photo is shown whole, so it sits beside the headline without the wave or any crop. */}
      <section className="lead lead-whole" aria-labelledby="headline">
        <div className="wrap">
          <div className="copy">
            <h1 id="headline">Advice from someone who has had to make the call.</h1>
            <p>Meet Patrick Rooney, founder of Shore GTM.</p>
            <PatrickByline />
          </div>
          <img src={asset("why-shore.jpg")} alt="Patrick Rooney speaking to a room" width={1018} height={988} />
        </div>
      </section>

      <section className="story" aria-labelledby="story">
        <div className="wrap">
          <div className="two-col">
            <h2 id="story">25+ years of making the decisions from inside the business.</h2>
            <div className="prose">
              <p className="opening">Patrick Rooney has spent his career building, running, growing, and changing businesses.</p>
              <p>He founded and sold Zocalo Group to Omnicom and founded QUEsocial, an employee advocacy SaaS platform later acquired by private equity.</p>
              <p>He has served as a CEO, CMO, GM, and Chief Marketing &amp; Innovation Officer and has led GTM across marketing, sales, customer success, and product.</p>
              <p>He has also led the integration of seven businesses into one company: work that required more than strategy. It required decisions about people, process, positioning, customers, technology, investment, and how the work would actually get done.</p>
            </div>
          </div>
          <ExperienceStats row />
        </div>
      </section>

      <section className="row flip teal" aria-labelledby="today">
        <div className="wrap">
          <div className="copy">
            <h2 id="today">That experience shapes how Shore works today.</h2>
            <Lines items={PRINCIPLES} />
          </div>
        </div>
        <WavePhoto src="patrick-meeting.jpg" alt="Patrick Rooney reviewing a go-to-market plan with two colleagues" edge="right" className="side teal-photo" position="48% center" />
      </section>

      <section className="certifications" aria-labelledby="certs">
        <div className="wrap">
          <h2 id="certs">Certifications</h2>
          <ul className="certs">
            <li><img src={asset("cert-gtm-os.png")} alt="GTM OS Certified Partner" loading="lazy" /></li>
            <li><img src={asset("cert-mit.png")} alt="MIT Sloan School: AI Adoption, Driving Business Value and Impact" loading="lazy" /></li>
            <li><img src={asset("cert-ai-academy.webp")} alt="AI Academy by SmarterX" loading="lazy" /></li>
          </ul>
        </div>
      </section>

      <CloseSection title="Ready to talk it through?">
        <div className="actions">
          <a className="btn btn-main" href={CALL} {...external}>Book a 30-minute call</a>
        </div>
      </CloseSection>
    </main>
  );
}
