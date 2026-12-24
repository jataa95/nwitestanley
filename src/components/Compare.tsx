"use client";

import Image from "next/image";
import { useState } from "react";

export function Compare() {
  const [at, setAt] = useState(58);
  return (
    <figure className="compare" style={{ "--at": `${at}%` } as React.CSSProperties}>
      <div className="compare-stage">
        <Image
          src="/studio/priestess-finished.webp"
          alt="The Oracle’s Priestess, finished."
          width={1050}
          height={1390}
        />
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
          value={at}
          onChange={(e) => setAt(Number(e.target.value))}
          aria-label="Compare the drawing in progress with the finished work"
          aria-valuetext={`${at}% in progress`}
        />
      </div>
      <figcaption>
        <span>In progress</span>
        <span>Finished</span>
      </figcaption>
    </figure>
  );
}
