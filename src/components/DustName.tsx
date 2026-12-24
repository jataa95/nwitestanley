"use client";

import { useEffect, useRef } from "react";

const REACH = 120;
const SHADES = ["#f6f7f7", "#b9bdbf", "#7c8184"];

type Grain = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; s: number; pull: number };

/**
 * The name in loose graphite. It gathers when it comes into view, parts around the pointer and
 * scatters when pressed. The real text underneath sets the size and is what shows without motion.
 */
export function DustName() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = wrap.current!;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let groups: Grain[][] = [];
    let frame = 0;
    let visible = false;
    let alive = true;
    let width = 0;
    let height = 0;
    let pad = 0;
    let dpr = 1;
    const hand = { x: -9999, y: -9999 };

    const scatter = (g: Grain) => {
      g.x = Math.random() * width;
      g.y = height * (0.55 + Math.random() * 0.5);
      g.vx = (Math.random() - 0.5) * 2;
      g.vy = -Math.random() * 2;
    };

    const build = () => {
      const box = el.getBoundingClientRect();
      if (!box.width) return;
      // The canvas is taller than the text so grains have room to fly.
      pad = Math.min(140, box.height * 0.6);
      width = box.width;
      height = box.height + pad * 2;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.style.top = `${-pad}px`;
      canvas.style.height = `${height}px`;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      const stencil = document.createElement("canvas");
      stencil.width = Math.ceil(width);
      stencil.height = Math.ceil(height);
      const s = stencil.getContext("2d", { willReadFrequently: true })!;
      const style = getComputedStyle(el);
      s.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      s.letterSpacing = style.letterSpacing;
      s.textBaseline = "alphabetic";
      for (const word of el.querySelectorAll<HTMLElement>("span")) {
        const r = word.getBoundingClientRect();
        const m = s.measureText(word.textContent!);
        const line = m.fontBoundingBoxAscent + m.fontBoundingBoxDescent;
        s.fillText(word.textContent!, r.left - box.left, r.top - box.top + pad + (r.height - line) / 2 + m.fontBoundingBoxAscent);
      }
      const px = s.getImageData(0, 0, stencil.width, stencil.height).data;
      let ink = 0;
      for (let i = 3; i < px.length; i += 4) if (px[i] > 128) ink++;
      const most = width < 761 ? 5000 : 12000;
      const gap = Math.max(1.5, Math.sqrt(ink / most));
      groups = SHADES.map(() => []);
      for (let y = 0; y < stencil.height; y += gap)
        for (let x = 0; x < stencil.width; x += gap) {
          if (px[(Math.floor(y) * stencil.width + Math.floor(x)) * 4 + 3] < 128) continue;
          const g: Grain = {
            hx: x + (Math.random() - 0.5) * gap,
            hy: y + (Math.random() - 0.5) * gap,
            x: 0,
            y: 0,
            vx: 0,
            vy: 0,
            s: gap * (0.55 + Math.random() * 0.6),
            pull: 0.006 + Math.random() * 0.016,
          };
          scatter(g);
          const roll = Math.random();
          groups[roll < 0.6 ? 0 : roll < 0.88 ? 1 : 2].push(g);
        }
      el.classList.add("live");
      wake();
    };

    const tick = () => {
      frame = 0;
      let moving = false;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      groups.forEach((grains, k) => {
        ctx.fillStyle = SHADES[k];
        for (const g of grains) {
          const dx = g.x - hand.x;
          const dy = g.y - hand.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < REACH * REACH) {
            const d = Math.sqrt(d2) || 1;
            const push = (1 - d / REACH) * 1.5;
            g.vx += (dx / d) * push;
            g.vy += (dy / d) * push;
          }
          g.vx = (g.vx + (g.hx - g.x) * g.pull) * 0.88;
          g.vy = (g.vy + (g.hy - g.y) * g.pull) * 0.88;
          g.x += g.vx;
          g.y += g.vy;
          if (Math.abs(g.vx) + Math.abs(g.vy) > 0.02) moving = true;
          ctx.fillRect(g.x, g.y, g.s, g.s);
        }
      });
      if (moving) wake();
    };
    const wake = () => {
      if (visible && !frame) frame = requestAnimationFrame(tick);
    };

    const place = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      hand.x = e.clientX - box.left;
      hand.y = e.clientY - box.top;
      wake();
    };
    const leave = () => {
      hand.x = hand.y = -9999;
      wake();
    };
    const press = (e: PointerEvent) => {
      place(e);
      for (const g of groups.flat()) {
        const dx = g.x - hand.x;
        const dy = g.y - hand.y;
        const d = Math.hypot(dx, dy) || 1;
        const kick = (34 * Math.random()) / (1 + d / 160);
        g.vx += (dx / d) * kick;
        g.vy += (dy / d) * kick;
      }
      if (e.pointerType !== "mouse") leave();
    };

    const watch = new IntersectionObserver(
      ([e]) => {
        const was = visible;
        visible = e.isIntersecting;
        if (visible && !was) wake();
        if (!visible && was) groups.flat().forEach(scatter); // Gathers again next time.
      },
      { rootMargin: "0px 0px -18% 0px" },
    );
    let seenWidth = 0;
    const sizes = new ResizeObserver(() => {
      if (el.clientWidth === seenWidth) return;
      seenWidth = el.clientWidth;
      void document.fonts.ready.then(() => alive && build());
    });
    sizes.observe(el);
    watch.observe(el);
    canvas.addEventListener("pointermove", place);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointercancel", leave);
    canvas.addEventListener("pointerdown", press);
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      sizes.disconnect();
      watch.disconnect();
      canvas.removeEventListener("pointermove", place);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("pointercancel", leave);
      canvas.removeEventListener("pointerdown", press);
      el.classList.remove("live");
    };
  }, []);

  return (
    <div ref={wrap} className="dust-name">
      <span>Stanley</span> <span>Nwite</span>
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
