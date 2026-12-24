"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Work } from "@/content/site";

const LENS = 240;

/** The full drawing with a magnifying lens. Follows a mouse; on touch it is switched on with a button. */
export function Loupe({ work }: { work: Work }) {
  const [on, setOn] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const src = `/works/${work.slug}.webp`;

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" && !on) return;
    const box = stage.current!.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    const zoom = Math.max(2, work.width / box.width);
    const s = lens.current!.style;
    // On touch, lift the lens clear of the finger.
    const lift = e.pointerType === "mouse" ? 0 : LENS * 0.6;
    s.transform = `translate(${x - LENS / 2}px, ${y - LENS / 2 - lift}px)`;
    s.backgroundSize = `${box.width * zoom}px ${box.height * zoom}px`;
    s.backgroundPosition = `${LENS / 2 - x * zoom}px ${LENS / 2 - y * zoom}px`;
    s.opacity = x >= 0 && y >= 0 && x <= box.width && y <= box.height ? "1" : "0";
  };
  const hide = () => {
    lens.current!.style.opacity = "0";
  };

  return (
    <div className={`loupe${work.onPaper ? " on-paper" : ""}`}>
      <div
        ref={stage}
        className={`loupe-stage${on ? " active" : ""}`}
        style={{ "--ratio": work.width / work.height } as React.CSSProperties}
        onPointerMove={move}
        onPointerDown={move}
        onPointerLeave={hide}
        onPointerUp={(e) => e.pointerType !== "mouse" && hide()}
        onPointerCancel={hide}
      >
        <Image src={src} alt={work.alt} width={work.width} height={work.height} preload />
        <div ref={lens} className="lens" style={{ backgroundImage: `url(${src})` }} aria-hidden="true" />
      </div>
      <button type="button" className="loupe-toggle" aria-pressed={on} onClick={() => setOn(!on)}>
        {on ? "Put the magnifier away" : "Look closer with the magnifier"}
      </button>
    </div>
  );
}
