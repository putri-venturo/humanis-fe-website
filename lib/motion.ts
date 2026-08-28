"use client";

import { useEffect, useRef, useState } from "react";
import type { Variants } from "framer-motion";

/**
 * Unidirectional scroll-reveal variants (PLAN-DESIGN-SYSTEM §6.6).
 * hidden -> show, no reverse. `as const` on ease keeps strict TS happy.
 */
export const revealParent: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
};

export const revealChild: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export const revealItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
  },
};

/**
 * Ambient infinite float for card icons. Disabled when reduced motion.
 */
export const ambientFloat = (reduced: boolean) =>
  reduced
    ? {}
    : {
        y: [0, -4, 0],
        transition: {
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut" as const,
        },
      };

/**
 * Track scroll direction. Reveal animations only fire while going down.
 */
export function useScrollDirection(): "up" | "down" {
  const [dir, setDir] = useState<"up" | "down">("down");
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        if (Math.abs(y - lastY.current) > 4) {
          setDir(y > lastY.current ? "down" : "up");
          lastY.current = y;
        }
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return dir;
}

/**
 * SSR-safe prefers-reduced-motion.
 */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = () => setReduced(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return reduced;
}

/**
 * Shared viewport config: never `once:true`.
 */
export const viewportConfig = { once: false, amount: 0.2 } as const;
