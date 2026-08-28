"use client";

import { useEffect, useRef, useState } from "react";
import { animate, utils } from "animejs";

type Props = {
  /** e.g. "5.000++", "100+", "25" */
  value: string;
  className?: string;
};

/**
 * Count-up via Anime.js when entering viewport (searah scroll, no reverse).
 * Reduced-motion => renders final value instantly.
 * Parses leading number + keeps suffix (e.g. "++", "+"). Uses id-ID grouping.
 */
export default function StatCounter({ value, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const played = useRef(false);
  const match = value.match(/^([\d.,]+)(.*)$/);
  const target = match ? parseInt(match[1].replace(/[.,]/g, ""), 10) : 0;
  const suffix = match ? match[2] : "";
  const [display, setDisplay] = useState<string>(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || !match || Number.isNaN(target)) {
      setDisplay(value);
      return;
    }

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    setDisplay("0" + suffix);
    const state = { n: 0 };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !played.current) {
            played.current = true;
            animate(state, {
              n: target,
              duration: 1600,
              ease: "outExpo",
              onUpdate: () => {
                setDisplay(Math.round(state.n).toLocaleString("id-ID") + suffix);
              },
            });
          }
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      utils.remove(state);
    };
  }, [value, target, suffix, match]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
