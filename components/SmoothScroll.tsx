"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";

/**
 * Momentum smooth-scroll (the "buttery" feel of high-end sites).
 * Exposes the instance on window so nav links can scrollTo() targets.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    });

    (window as unknown as { lenis?: Lenis }).lenis = lenis;

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      (window as unknown as { lenis?: Lenis }).lenis = undefined;
    };
  }, []);

  return <>{children}</>;
}

/** Smoothly scroll to a #hash target, used by nav links. */
export function scrollToHash(hash: string) {
  // "#top" (or missing target) → go to the very top of the page.
  if (hash === "#top") return scrollToTop();
  const el = document.querySelector(hash);
  if (!el) return;
  const lenis = (window as unknown as { lenis?: Lenis }).lenis;
  if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -72 });
  else el.scrollIntoView({ behavior: "smooth" });
}

/** Smoothly scroll back to the top (used by the logo). */
export function scrollToTop() {
  const lenis = (window as unknown as { lenis?: Lenis }).lenis;
  if (lenis) lenis.scrollTo(0);
  else window.scrollTo({ top: 0, behavior: "smooth" });
}
