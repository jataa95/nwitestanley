"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const COLS = 6;
const ROWS = 9;
const STROKES = 16;
const CELL_MS = 420;

/** The stepped corner left as bare paper for the visitor, like the unfinished edge of a real sheet. */
const isLeftBlank = (c: number, r: number) => (r === 6 && c > 3) || (r === 7 && c > 1) || r === 8;

type Cell = { c: number; r: number; start: number; drawn: number; blank: boolean };

/**
 * The Oracle's Priestess, drawn in front of you. A line drawing sits on gridded paper and each
 * square is hatched to its finished tone. The last squares are shaded by dragging across them.
 */
export function Drawing() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const finishRef = useRef<() => void>(() => {});
  const [phase, setPhase] = useState<"drawing" | "yours" | "done">("drawing");

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const mask = document.createElement("canvas");
    const m = mask.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const img = new window.Image();

    let cell = 0;
    let frame = 0;
    let began = 0;
    let ready = false;
    let handedOver = false;
    let over = false;

    const cells: Cell[] = [];
    for (let r = 0; r < ROWS; r++)
      for (let c = 0; c < COLS; c++)
        cells.push({
          c,
          r,
          start: (r * 1.15 + c * 0.75 + Math.random() * 0.9) * 230,
          drawn: 0,
          blank: isLeftBlank(c, r),
        });

    const fill = ({ c, r }: Cell) => {
      // Overlap by a pixel so neighbouring finished squares leave no seam.
      m.fillRect(c * cell - 0.5, r * cell - 0.5, cell + 1, cell + 1);
    };

    /** Hatches one stroke, working across the square from its top-left corner. */
    const stroke = (k: Cell, i: number) => {
      const x = k.c * cell;
      const y = k.r * cell;
      const d = ((i + 0.5) / STROKES) * cell * 2;
      const wobble = () => (Math.random() - 0.5) * cell * 0.08;
      m.save();
      m.beginPath();
      m.rect(x, y, cell, cell);
      m.clip();
      m.lineWidth = (cell * 2) / STROKES / 1.7;
      m.beginPath();
      m.moveTo(x + d + wobble(), y + wobble());
      m.lineTo(x + wobble(), y + d + wobble());
      m.stroke();
      m.restore();
    };

    const advance = (k: Cell, to: number) => {
      while (k.drawn < Math.min(to, STROKES)) stroke(k, k.drawn++);
      if (k.drawn >= STROKES) fill(k);
    };

    const paint = () => {
      ctx.globalCompositeOperation = "copy";
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = "destination-in";
      ctx.drawImage(mask, 0, 0);
    };

    const checkDone = () => {
      if (!over && cells.every((k) => k.drawn >= STROKES)) {
        over = true;
        setPhase("done");
      }
    };

    const tick = (now: number) => {
      began ||= now;
      const t = now - began;
      let busy = false;
      for (const k of cells) {
        if (k.blank || k.drawn >= STROKES) continue;
        advance(k, Math.floor(((t - k.start) / CELL_MS) * STROKES));
        if (k.drawn < STROKES) busy = true;
      }
      paint();
      if (busy) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = 0;
        if (!handedOver) {
          handedOver = true;
          setPhase("yours");
        }
        checkDone();
      }
    };

    const run = () => {
      if (!frame && ready) frame = requestAnimationFrame(tick);
    };

    const size = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(canvas.clientWidth * ratio);
      if (!w || w === canvas.width) return;
      canvas.width = mask.width = w;
      canvas.height = mask.height = Math.round((w * ROWS) / COLS);
      cell = w / COLS;
      m.lineCap = "round";
      for (const k of cells) {
        const n = k.drawn;
        if (n >= STROKES) fill(k);
        else for (let i = 0; i < n; i++) stroke(k, i);
      }
      if (ready) paint();
    };

    const shade = (e: PointerEvent) => {
      if (!ready) return;
      const box = canvas.getBoundingClientRect();
      const c = ((e.clientX - box.left) / box.width) * COLS;
      const r = ((e.clientY - box.top) / box.height) * ROWS;
      let changed = false;
      for (const k of cells) {
        if (!k.blank || k.drawn >= STROKES) continue;
        // Reaches a little past the square under the pointer, as a hand would.
        if (Math.hypot(k.c + 0.5 - c, k.r + 0.5 - r) > 0.8) continue;
        advance(k, k.drawn + 2);
        changed = true;
      }
      if (changed) {
        if (!frame) paint();
        checkDone();
      }
    };

    finishRef.current = () => {
      const from = began ? performance.now() - began : 0;
      let i = 0;
      for (const k of cells)
        if (k.blank && k.drawn < STROKES) {
          k.blank = false;
          k.start = from + i++ * 55 - (k.drawn / STROKES) * CELL_MS;
        }
      run();
    };

    const observer = new ResizeObserver(size);
    observer.observe(canvas);
    canvas.addEventListener("pointermove", shade);
    canvas.addEventListener("pointerdown", shade);

    img.onload = () => {
      size();
      ready = true;
      if (still) {
        for (const k of cells) advance(k, STROKES);
        paint();
        checkDone();
      } else run();
    };
    img.src = "/works/the-oracles-priestess.webp";

    return () => {
      img.onload = null;
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointermove", shade);
      canvas.removeEventListener("pointerdown", shade);
    };
  }, []);

  return (
    <div className="drawing">
      <div className="sheet">
        <Image
          src="/works/the-oracles-priestess-line.webp"
          alt="The Oracle’s Priestess: a seated priestess, her face veiled by strings of beads, holding a flame before a full moon."
          width={683}
          height={1024}
          loading="eager"
          fetchPriority="high"
        />
        <canvas ref={canvasRef} aria-hidden="true" />
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/works/the-oracles-priestess.webp" alt="" />
        </noscript>
      </div>
      <p className={`drawing-note ${phase}`}>
        {phase === "done" ? (
          <Link href="/works/the-oracles-priestess">The Oracle’s Priestess, 4 × 5 ft</Link>
        ) : (
          <>
            <span>Drag across the paper to shade it in</span>
            <button type="button" onClick={() => finishRef.current()}>
              Finish it for me
            </button>
          </>
        )}
      </p>
    </div>
  );
}
