"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  ["Works", "/#works"],
  ["Process", "/#process"],
  ["Artist", "/#artist"],
  ["Recognition", "/#recognition"],
];

/** Sits over the hero at the top of the page, then returns as a solid bar whenever you scroll back up. */
export function Header() {
  const [state, setState] = useState<"top" | "hidden" | "bar">("top");
  const home = usePathname() === "/";

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 80) setState("top");
      else if (Math.abs(y - last) > 6) setState(y < last ? "bar" : "hidden");
      else return;
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`header ${state}${home ? " over-hero" : ""}`}>
      <Link href="/" className="brand">
        Stanley Nwite
      </Link>
      <nav aria-label="Main">
        {links.map(([label, href]) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
        <a href="#enquire" className="nav-enquire">
          Enquire
        </a>
      </nav>
    </header>
  );
}
