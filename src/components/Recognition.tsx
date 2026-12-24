"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { recognition } from "@/content/site";

/** The list, with a picture for each entry that follows the mouse up and down. */
export function Recognition() {
  const [shown, setShown] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const at = useRef({ x: 0, y: 0, tx: 0, ty: 0, frame: 0 });

  useEffect(() => {
    const a = at.current;
    return () => cancelAnimationFrame(a.frame);
  }, []);

  const follow = () => {
    const a = at.current;
    const dx = a.tx - a.x;
    a.x += dx * 0.14;
    a.y += (a.ty - a.y) * 0.14;
    if (box.current)
      box.current.style.transform = `translate(${a.x}px, ${a.y}px) translate(-50%, -50%) rotate(${Math.max(-9, Math.min(9, (a.ty - a.y) * 0.04))}deg)`;
    a.frame = Math.abs(dx) + Math.abs(a.ty - a.y) > 0.2 ? requestAnimationFrame(follow) : 0;
  };

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const a = at.current;
    // Kept to the open column so it never covers the words; the mouse only nudges it sideways.
    const list = e.currentTarget.getBoundingClientRect();
    a.tx = list.left + list.width * 0.76 + (e.clientX - list.left - list.width / 2) * 0.08;
    a.ty = e.clientY;
    if (shown === null) {
      a.x = a.tx;
      a.y = a.ty;
    }
    a.frame ||= requestAnimationFrame(follow);
  };

  return (
    <>
      <ul onPointerMove={move} onPointerLeave={() => setShown(null)}>
        {recognition.map((r, i) => (
          <li key={r.title} data-in onPointerEnter={(e) => e.pointerType === "mouse" && setShown(i)}>
            <h3>
              {r.url ? (
                <a href={r.url} target="_blank" rel="noreferrer">
                  {r.title}
                </a>
              ) : (
                r.title
              )}
            </h3>
            <p>{r.detail}</p>
            <span>{r.when}</span>
          </li>
        ))}
      </ul>
      <div ref={box} className={`trail${shown === null ? "" : " on"}`} aria-hidden="true">
        {recognition.map((r, i) => (
          <Image key={r.title} src={r.image} alt="" width={720} height={900} className={i === shown ? "on" : ""} />
        ))}
      </div>
    </>
  );
}
