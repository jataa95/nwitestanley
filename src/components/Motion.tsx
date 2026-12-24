"use client";

import { useEffect } from "react";

/**
 * Runs the scroll motion for the page it is placed on.
 * [data-scrub] gets --p, from 0 as it enters the screen to 1 once it is comfortably in view.
 * [data-in] gets the class "in" the first time it is seen.
 * All hidden starting states live under html.motion, so nothing is hidden unless this is running.
 */
export function Motion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    const scrubs = [...document.querySelectorAll<HTMLElement>("[data-scrub]")];
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      // Read everything, then write, to keep layout work to one pass.
      const all = scrubs.map((el) => {
        const r = el.getBoundingClientRect();
        return (vh * 0.92 - r.top) / (vh * 0.42 + Math.min(r.height, vh) * 0.5);
      });
      all.forEach((p, i) => scrubs[i].style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4)));
    };
    const queue = () => {
      frame ||= requestAnimationFrame(update);
    };

    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) {
            e.target.classList.add("in");
            seen.unobserve(e.target);
          }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );

    update();
    root.classList.add("motion");
    document.querySelectorAll("[data-in]").forEach((el) => seen.observe(el));
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    // Anything reached by keyboard must be visible at once.
    const onFocus = (e: FocusEvent) => (e.target as HTMLElement).closest?.("[data-in]")?.classList.add("in");
    document.addEventListener("focusin", onFocus);

    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      document.removeEventListener("focusin", onFocus);
      root.classList.remove("motion");
    };
  }, []);
  return null;
}
