import type { Metadata } from "next";
import { Hero } from "@/components/hero";
import { external } from "@/lib/links";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "Insights",
  description: "Practical notes from Patrick Rooney on AI and growth.",
};

const BLOG = "https://shoregtm.com/blog/";

const FEATURED = [
  {
    slug: "ai-strategy",
    image: "article-ai-strategy.jpg",
    title: "If your AI projects are flailing, it’s not the tools. It’s the sequence.",
    summary: "Why order matters more than technology.",
  },
  {
    slug: "gtm-performance",
    image: "article-performance.jpg",
    title: "The difference between AI activity and AI performance, and why most GTM teams are stuck in the first one.",
    summary: "Personal AI use doesn’t automatically improve company results.",
  },
  {
    slug: "adoption",
    image: "article-adoption.jpg",
    title: "Your AI transformation won’t be won or lost on the technology. It’ll be won or lost on the people.",
    summary: "Helping teams change how they work.",
  },
];

const MORE = [
  {
    slug: "practical-ai-for-the-gtm-part-1-total-relevant-market",
    image: "article-icp.jpg",
    title: "Your ICP Is a Hypothesis Until Your Data Says Otherwise",
  },
  { slug: "brand-and-demand", image: "article-brand.jpg", title: "Your messaging may not be as great as you think" },
  {
    slug: "the-agency-dilemma-a-classic-case-of-cobbler-s-children",
    image: "article-agency.jpg",
    title: "The Agency Dilemma: A Classic Case of Cobbler’s Children",
  },
];

export default function InsightsPage() {
  return (
    <>
      <Hero image="insights-hero.jpg" title="Clear thinking on AI and growth.">
        <p>Practical notes from Patrick Rooney.</p>
      </Hero>

      <main>
        <section className="section" aria-labelledby="featured">
          <div className="wrap">
            <div className="section-head"><h2 id="featured">Featured</h2></div>
            <div className="grid grid-3">
              {FEATURED.map((article) => (
                <a key={article.slug} className="card article" href={BLOG + article.slug} {...external}>
                  <img src={asset(article.image)} alt="" />
                  <div>
                    <h3>{article.title}</h3>
                    <p>{article.summary}</p>
                    <span>Read article</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-white" aria-labelledby="more">
          <div className="wrap">
            <div className="section-head"><h2 id="more">More articles</h2></div>
            <ul className="rows">
              {MORE.map((article) => (
                <li key={article.slug}>
                  <a href={BLOG + article.slug} {...external}>
                    <img src={asset(article.image)} alt="" loading="lazy" />
                    <span>{article.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}
