import Link from "next/link";
import { EMAIL, PAGES } from "@/lib/links";
import { Actions } from "./actions";
import { asset } from "@/lib/asset";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div>
          <img src={asset("shore-logo-white.png")} alt="Shore GTM" />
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
        <Actions />
      </div>
    </footer>
  );
}
