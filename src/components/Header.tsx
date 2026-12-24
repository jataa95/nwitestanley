"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { priceOf, works } from "@/content/site";

/** A quiet bar, and an index of every work so nobody has to scroll the room to find one. */
export function Header() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [shown, setShown] = useState(0);
  const home = usePathname() === "/";
  const [away, setAway] = useState(false);

  // Below the room the menu steps aside while reading down, and returns on the way back up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      const room = document.querySelector(".room");
      const past = room ? room.getBoundingClientRect().bottom < window.innerHeight * 0.9 : y > 120;
      setAway(past && y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => dialog.current?.close();

  return (
    <header className={`header${home ? " at-home" : ""}${away ? " away" : ""}`}>
      <Link href="/" className="brand">
        Stanley Nwite
      </Link>
      <nav aria-label="Main">
        <button type="button" onClick={() => dialog.current?.showModal()}>
          Index
        </button>
        <Link href="/#artist">Artist</Link>
        <a href="#enquire">Enquire</a>
      </nav>

      <dialog ref={dialog} className="index" aria-label="Index of works">
        <button type="button" className="index-close" onClick={close}>
          Close
        </button>
        <ul>
          {works.map((w, i) => (
            <li key={w.slug}>
              <Link
                href={`/works/${w.slug}`}
                onClick={close}
                onPointerEnter={() => setShown(i)}
                onFocus={() => setShown(i)}
              >
                <strong>{w.title}</strong>
                <span>{priceOf(w)}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="index-preview" aria-hidden="true">
          {works.map((w, i) => (
            <Image
              key={w.slug}
              className={i === shown ? "on" : ""}
              src={`/works/${w.slug}-sm.webp`}
              alt=""
              width={w.width}
              height={w.height}
              loading="lazy"
            />
          ))}
        </div>
      </dialog>
    </header>
  );
}
