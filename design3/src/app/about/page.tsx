import type { Metadata } from "next";
import { Closing } from "@/components/closing";
import { PatrickByline } from "@/components/patrick-byline";
import { asset } from "@/lib/asset";
import { STATS } from "@/lib/stats";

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
    <main className="page">
      <section className="wrap lead-photo" aria-labelledby="headline">
        <div className="panel sheet">
          <h1 id="headline">Advice from someone who has had to make the call.</h1>
          <p>Meet Patrick Rooney, founder of Shore GTM.</p>
          <PatrickByline />
        </div>
        {/* Shown whole, at its own proportions. */}
        <img src={asset("why-shore.jpg")} alt="Patrick Rooney speaking to a room" width={1018} height={988} />
      </section>

      <section className="wrap" aria-labelledby="story">
        <div className="panel sheet" data-rise="">
          <div className="two-col story">
            <div className="story-side">
              <h2 id="story">25+ years of making the decisions from inside the business.</h2>
              <figure>
                <img src={asset("patrick-meeting.jpg")} alt="Patrick Rooney reviewing a go-to-market plan with two colleagues" loading="lazy" />
              </figure>
            </div>
            <div className="prose">
              <p className="opening">Patrick Rooney has spent his career building, running, growing, and changing businesses.</p>
              <p>He founded and sold Zocalo Group to Omnicom and founded QUEsocial, an employee advocacy SaaS platform later acquired by private equity.</p>
              <p>He has served as a CEO, CMO, GM, and Chief Marketing &amp; Innovation Officer and has led GTM across marketing, sales, customer success, and product.</p>
              <p>He has also led the integration of seven businesses into one company: work that required more than strategy. It required decisions about people, process, positioning, customers, technology, investment, and how the work would actually get done.</p>
            </div>
          </div>
          <ul className="stats stats-row">
            {STATS.map((stat) => (
              <li key={stat.label}><strong>{stat.value}{stat.suffix}</strong>{stat.label}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap" aria-labelledby="today">
        <div className="panel sheet" data-rise="">
          <h2 id="today">That experience shapes how Shore works today.</h2>
          <ul className="lines three">
            {PRINCIPLES.map((item) => (
              <li key={item.title}><h3>{item.title}</h3><p>{item.text}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap" aria-labelledby="certs">
        <div className="panel sheet" data-rise="">
          <h2 id="certs">Certifications</h2>
          <ul className="certs">
            <li><img src={asset("cert-gtm-os.png")} alt="GTM OS Certified Partner" loading="lazy" /></li>
            <li><img src={asset("cert-mit.png")} alt="MIT Sloan School: AI Adoption, Driving Business Value and Impact" loading="lazy" /></li>
            <li><img src={asset("cert-ai-academy.webp")} alt="AI Academy by SmarterX" loading="lazy" /></li>
          </ul>
        </div>
      </section>

      <Closing title="Ready to talk it through?" text="30 minutes. No brief or sales pitch." callOnly />
    </main>
  );
}
