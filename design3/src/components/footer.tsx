import Link from "next/link";
import { EMAIL, PAGES } from "@/lib/links";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p><strong>Shore GTM</strong> Find what’s slowing you down. Fix what’s worth fixing.</p>
        <ul>
          {PAGES.map((page) => (
            <li key={page.href}><Link href={page.href}>{page.name}</Link></li>
          ))}
          <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
        </ul>
      </div>
    </footer>
  );
}
