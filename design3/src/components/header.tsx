"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { asset } from "@/lib/asset";
import { ASSESSMENT, PAGES, external } from "@/lib/links";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [path]);

  return (
    <header className="header">
      <Link className="logo" href="/">
        <img src={asset("shore-logo-navy.png")} alt="Shore GTM home" />
      </Link>
      <nav aria-label="Main">
        <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          Menu
        </button>
        <ul id="menu" className={open ? "open" : undefined}>
          {PAGES.map((page) => (
            <li key={page.href}>
              <Link href={page.href} aria-current={path === page.href ? "page" : undefined} onClick={() => setOpen(false)}>
                {page.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <a className="btn btn-main" href={ASSESSMENT} {...external}>Free assessment</a>
    </header>
  );
}
