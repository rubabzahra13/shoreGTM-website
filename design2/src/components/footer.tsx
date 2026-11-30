import Link from "next/link";
import { ASSESSMENT, CALL, EMAIL, PAGES, external } from "@/lib/links";
import { asset } from "@/lib/asset";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div>
          <img src={asset("shore-logo-navy.png")} alt="Shore GTM" />
          <p>Find what’s slowing you down. Fix what’s worth fixing.</p>
        </div>
        <div>
          <ul>
            {PAGES.map((page) => (
              <li key={page.href}><Link href={page.href}>{page.name}</Link></li>
            ))}
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          </ul>
        </div>
        <ul>
          <li><a href={ASSESSMENT} {...external}>Take the free assessment</a></li>
          <li><a href={CALL} {...external}>Book a 30-minute call</a></li>
        </ul>
      </div>
    </footer>
  );
}
