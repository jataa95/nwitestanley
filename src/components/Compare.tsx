"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** In progress against finished. Scrolling finishes the drawing until the visitor takes the handle. */
export function Compare() {
  const [at, setAt] = useState(58);
  const stage = useRef<HTMLDivElement>(null);
  const taken = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onScroll = () => {
      if (taken.current || !stage.current) return;
      const r = stage.current.getBoundingClientRect();
      if (r.top > window.innerHeight || r.bottom < 0) return;
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.7 - r.top) / (window.innerHeight * 0.75)));
      setAt(Math.round((96 - 84 * p) * 10) / 10);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <figure className="compare" style={{ "--at": `${at}%` } as React.CSSProperties}>
      <div className="compare-stage" ref={stage}>
        <Image src="/studio/priestess-finished.webp" alt="The Oracle’s Priestess, finished." width={1050} height={1390} />
        <Image
          className="compare-top"
          src="/studio/priestess-progress.webp"
          alt="The same drawing in progress: Stanley Nwite works on the moon while the lower half is still bare, gridded canvas."
          width={1050}
          height={1390}
        />
        <span className="compare-line" aria-hidden="true" />
        <input
          type="range"
          min={0}
          max={100}
          step="any"
          value={at}
          onPointerDown={() => (taken.current = true)}
          onKeyDown={(e) => {
            if (e.key !== "Tab") taken.current = true;
          }}
          onChange={(e) => setAt(Number(e.target.value))}
          aria-label="Compare the drawing in progress with the finished work"
          aria-valuetext={`${Math.round(at)}% in progress`}
        />
      </div>
      <figcaption>
        <span>In progress</span>
        <span>Finished</span>
      </figcaption>
    </figure>
  );
}
