"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { PAGES } from "@/lib/links";
import { asset } from "@/lib/asset";

export function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="wrap nav" aria-label="Main">
      <Link className="logo" href="/">
        <img src={asset("shore-logo-white.png")} alt="Shore GTM home" />
      </Link>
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
  );
}
