import type { Metadata } from "next";
import { ExperienceStats } from "@/components/experience-stats";
import { Hero } from "@/components/hero";
import { CALL, external } from "@/lib/links";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "About",
  description: "Patrick Rooney has spent his career building, running, growing, and changing businesses.",
};

export default function AboutPage() {
  return (
    <>
      <Hero image="about-hero.jpg" title="Advice from someone who has had to make the call.">
        <p>Meet Patrick Rooney, founder of Shore GTM.</p>
      </Hero>

      <main>
        <section className="section section-white" aria-labelledby="story">
          <div className="wrap">
            <div className="split">
              <figure className="photo">
                <img src={asset("why-shore.jpg")} alt="Patrick Rooney speaking to a room" />
              </figure>
              <div>
                <div className="byline">
                  <img src={asset("patrick.png")} alt="" />
                  <p><strong>Patrick Rooney</strong>Founder, Shore GTM</p>
                </div>
                <h2 id="story">25+ years of making the decisions from inside the business.</h2>
                <p className="lead">Patrick Rooney has spent his career building, running, growing, and changing businesses.</p>
                <p>He founded and sold Zocalo Group to Omnicom and founded QUEsocial, an employee advocacy SaaS platform later acquired by private equity.</p>
                <p>He has served as a CEO, CMO, GM, and Chief Marketing &amp; Innovation Officer and has led GTM across marketing, sales, customer success, and product.</p>
                <p>He has also led the integration of seven businesses into one company—work that required more than strategy. It required decisions about people, process, positioning, customers, technology, investment, and how the work would actually get done.</p>
              </div>
            </div>
            <ExperienceStats row />
          </div>
        </section>

        <section className="section" aria-labelledby="today">
          <div className="wrap">
            <div className="section-head"><h2 id="today">That experience shapes how Shore works today.</h2></div>
            <figure className="photo photo-wide">
              <img src={asset("patrick-workshop.jpg")} alt="Patrick Rooney leading a strategy workshop at a whiteboard" loading="lazy" style={{ objectPosition: "center 5%" }} />
            </figure>
            <div className="grid grid-3">
              <article className="card s1"><h3>The business problem comes first.</h3><p>Technology follows.</p></article>
              <article className="card s2"><h3>Evidence over opinion.</h3><p>We test assumptions against your data.</p></article>
              <article className="card s4"><h3>Plan through to build.</h3><p>We can stay until the solution is in use.</p></article>
            </div>
          </div>
        </section>

        <section className="section section-white" aria-labelledby="certs">
          <div className="wrap">
            <div className="section-head"><h2 id="certs">Certifications</h2></div>
            <ul className="certs">
              <li><img src={asset("cert-gtm-os.png")} alt="GTM OS Certified Partner" loading="lazy" /></li>
              <li><img src={asset("cert-mit.png")} alt="MIT Sloan School: AI Adoption, Driving Business Value and Impact" loading="lazy" /></li>
              <li><img src={asset("cert-ai-academy.webp")} alt="AI Academy by SmarterX" loading="lazy" /></li>
            </ul>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="band band-dark">
              <div><h2>Ready to talk it through?</h2></div>
              <div className="actions">
                <a className="btn btn-main" href={CALL} {...external}>Book a 30-minute call</a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
