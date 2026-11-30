import type { Metadata } from "next";
import { PatrickByline } from "@/components/patrick-byline";
import { asset } from "@/lib/asset";
import { external } from "@/lib/links";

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
    <main className="page">
      <section className="wrap" aria-labelledby="headline">
        <div className="panel sheet">
          <header className="sheet-head with-byline">
            <div>
              <h1 id="headline">Clear thinking on AI and growth.</h1>
              <p>Practical notes from Patrick Rooney.</p>
            </div>
            <PatrickByline />
          </header>
          <div className="articles">
            {FEATURED.map((article) => (
              <a key={article.slug} className="article" href={BLOG + article.slug} {...external}>
                <img src={asset(article.image)} alt="" />
                <h2>{article.title}</h2>
                <p>{article.summary}</p>
                <span>Read article</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap" aria-labelledby="more">
        <div className="panel sheet" data-rise="">
          <h2 id="more" className="more-title">More articles</h2>
          <div className="articles">
            {MORE.map((article) => (
              <a key={article.slug} className="article" href={BLOG + article.slug} {...external}>
                <img src={asset(article.image)} alt="" loading="lazy" />
                <h3>{article.title}</h3>
                <span>Read article</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
