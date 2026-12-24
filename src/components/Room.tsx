"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { priceOf, works } from "@/content/site";
import { Arrow } from "./Arrow";
import { createDust, type Picture, type Rect } from "./dust";

/** Share of the scroll between two works spent holding still on either side of the change. */
const HOLD = 0.2;
const INTRO_MS = 3400;

const ease = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/**
 * The room. Without WebGL, or with reduced motion, this is an ordinary run of full-height sections.
 * Otherwise the sections are pinned on top of each other and a canvas plays the drawings between them.
 */
export function Room() {
  const roomRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const room = roomRef.current!;
    const canvas = canvasRef.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const small = window.innerWidth < 761;
    let dust: ReturnType<typeof createDust> = null;
    try {
      dust = createDust(canvas, small ? [150, 225] : [260, 380]);
    } catch {
      return;
    }
    if (!dust) return;
    const gl = dust;

    const stage = canvas.parentElement!;
    const panels = [...room.querySelectorAll<HTMLElement>(".panel")];
    const frames = panels.map((p) => p.querySelector<HTMLElement>(".frame")!);
    const texts = panels.map((p) => [...p.querySelectorAll<HTMLElement>(".fade")]);
    room.classList.add("live");

    const empty = gl.picture();
    const pictures: Picture[] = works.map(() => empty);
    const loading = new Set<number>();
    let rects: Rect[] = [];
    let raf = 0;
    let alive = true;
    let introFrom = 0;
    let dirty = true;
    const lamp = { x: 0, y: 0, on: 0, tx: 0, ty: 0, want: 0 };

    const load = (i: number) => {
      if (i < 0 || i >= works.length || loading.has(i)) return;
      loading.add(i);
      const img = new window.Image();
      img.src = `/works/${works[i].slug}${small ? "-sm" : ""}.webp`;
      img.decode().then(
        () => {
          if (!alive) return;
          pictures[i] = gl.picture(img);
          if (i) pictures[i].alpha = 0.01;
          dirty = true;
        },
        () => loading.delete(i),
      );
    };

    const measure = () => {
      const box = stage.getBoundingClientRect();
      if (!box.width) return;
      gl.resize(box.width, box.height, Math.min(window.devicePixelRatio || 1, small ? 2 : 1.75));
      rects = frames.map((f) => {
        const r = f.getBoundingClientRect();
        return { x: r.left - box.left, y: r.top - box.top, w: r.width, h: r.height };
      });
      dirty = true;
    };

    const step = () => (room.offsetHeight - stage.offsetHeight) / (works.length - 1);
    let last = -1;

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const length = step();
      if (!(length > 0)) return; // The page is on its way out and has no size.
      const p = Math.min(works.length - 1, Math.max(0, -room.getBoundingClientRect().top / length));
      const i = Math.min(works.length - 2, Math.floor(p));
      const t = ease(HOLD, 1 - HOLD, p - i);

      if (p !== last) {
        texts.forEach((els, k) => {
          const d = p - k;
          const o = 1 - ease(0.12, 0.3, Math.abs(d));
          for (const el of els) {
            el.style.opacity = String(o);
            el.style.transform = `translateY(${d * -60}px)`;
          }
          panels[k].style.pointerEvents = o > 0.5 ? "auto" : "none";
        });
        const near = Math.round(p);
        load(near);
        load(near + 1);
        load(near - 1);
        last = p;
        dirty = true;
      }

      // Late pictures ease in rather than pop.
      for (const q of pictures)
        if (q !== empty && q.alpha < 1) {
          q.alpha = Math.min(1, q.alpha + 0.05);
          dirty = true;
        }

      const glide = (from: number, to: number) => from + (to - from) * 0.12;
      if (Math.abs(lamp.tx - lamp.x) + Math.abs(lamp.ty - lamp.y) > 0.3 || Math.abs(lamp.want - lamp.on) > 0.004) {
        lamp.x = glide(lamp.x, lamp.tx);
        lamp.y = glide(lamp.y, lamp.ty);
        lamp.on = glide(lamp.on, lamp.want);
        dirty = true;
      }

      const first = pictures[0];
      if (first === empty) return;
      introFrom ||= now;
      const intro = (now - introFrom) / INTRO_MS;
      if (intro < 1 && p < HOLD) {
        // Opening: dust gathers from the whole room into the first drawing.
        const w = stage.offsetWidth;
        const h = stage.offsetHeight;
        gl.draw(empty, { x: -w * 0.1, y: -h * 0.3, w: w * 1.2, h: h * 1.1 }, first, rects[0], ease(0, 1, intro), now / 1000, lamp);
        dirty = true;
        return;
      }
      if (!dirty && (t <= 0 || t >= 1)) return;
      dirty = false;
      gl.draw(pictures[i], rects[i], pictures[i + 1], rects[i + 1], t, now / 1000, lamp);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const box = stage.getBoundingClientRect();
      lamp.tx = e.clientX - box.left;
      lamp.ty = e.clientY - box.top;
      if (lamp.on < 0.01) {
        lamp.x = lamp.tx;
        lamp.y = lamp.ty;
      }
      lamp.want = 1;
    };
    const onLeave = () => {
      lamp.want = 0;
    };
    // Tabbing to a work that isn't on stage brings it there.
    const onFocus = (e: FocusEvent) => {
      const k = panels.findIndex((q) => q.contains(e.target as Node));
      if (k < 0 || !(e.target as HTMLElement).matches(":focus-visible")) return;
      window.scrollTo({ top: window.scrollY + room.getBoundingClientRect().top + k * step(), behavior: "instant" });
    };

    const watch = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) raf = requestAnimationFrame(tick);
    });
    const sizes = new ResizeObserver(measure);
    const onLost = () => {
      // The browser took the GPU away: fall back to the plain sections.
      cancelAnimationFrame(raf);
      watch.disconnect();
      reset();
    };
    const reset = () => {
      room.classList.remove("live");
      texts.flat().forEach((el) => el.removeAttribute("style"));
      panels.forEach((q) => q.removeAttribute("style"));
    };

    measure();
    sizes.observe(stage);
    watch.observe(room);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);
    room.addEventListener("focusin", onFocus);
    canvas.addEventListener("webglcontextlost", onLost);
    void document.fonts.ready.then(() => alive && measure());

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      watch.disconnect();
      sizes.disconnect();
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      room.removeEventListener("focusin", onFocus);
      canvas.removeEventListener("webglcontextlost", onLost);
      reset();
    };
  }, []);

  return (
    <section ref={roomRef} id="works" className="room" aria-label="Works" style={{ "--count": works.length } as React.CSSProperties}>
      <div className="stage">
        <canvas ref={canvasRef} aria-hidden="true" />
        {works.map((w, i) => (
          <article
            key={w.slug}
            className={`panel ${i === 0 ? "opening" : i % 2 ? "left" : "right"}${w.width > w.height ? " wide" : ""}`}
            style={{ "--ratio": w.width / w.height } as React.CSSProperties}
          >
            <div className="frame">
              <Image
                src={`/works/${w.slug}.webp`}
                alt={w.alt}
                width={w.width}
                height={w.height}
                loading={i ? "lazy" : "eager"}
              />
            </div>
            {i === 0 ? (
              <>
                <h1 className="fade">
                  <span>Stanley</span> <span>Nwite</span>
                </h1>
                <p className="opening-line fade">Hyperrealist drawings in graphite and charcoal, from Nigeria.</p>
                <Link href={`/works/${w.slug}`} className="opening-work fade">
                  <strong>{w.title}</strong>
                  <span>
                    {w.size}, {priceOf(w)}
                  </span>
                </Link>
              </>
            ) : (
              <div className="panel-text fade">
                <h2>{w.title}</h2>
                <p className="panel-story">{w.story[0]}</p>
                <p className="panel-facts">
                  {w.medium.split(" on Strathmore")[0]}
                  {w.size && `, ${w.size}`}
                  <br />
                  {priceOf(w)}
                </p>
                <Link href={`/works/${w.slug}`} className="button">
                  See it up close <Arrow />
                </Link>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
