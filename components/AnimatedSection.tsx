"use client";

import { useEffect, useRef } from "react";
import { animate, stagger, utils } from "animejs";

type Props = {
  children: React.ReactNode;
  className?: string;
  id?: string;
};

/**
 * Anime.js scroll-reveal HOC (SKILL.md GATE 3.4 / AGENTS.md PASAL III.2).
 * - IntersectionObserver + window.scrollY direction tracking.
 * - Animates ONLY on viewport-enter AND scroll direction === down.
 * - Resets to { opacity: 0, translateY: 30 } on viewport-exit so it can replay.
 * - Also staggers `.stagger-item` children with stagger(100).
 * - Cleanup: utils.remove(targets) + observer.disconnect().
 * - No `once: true`, no reverse/bidirectional.
 */
export default function AnimatedSection({ children, className, id }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = Array.from(el.querySelectorAll<HTMLElement>(".stagger-item"));

    if (prefersReduced) {
      el.style.opacity = "1";
      el.style.transform = "none";
      items.forEach((i) => {
        i.style.opacity = "1";
        i.style.transform = "none";
      });
      return;
    }

    let lastY = window.scrollY;

    utils.set(el, { opacity: 0, translateY: 30 });
    if (items.length) utils.set(items, { opacity: 0, translateY: 20 });

    const observer = new IntersectionObserver(
      (entries) => {
        const currentY = window.scrollY;
        const scrollingDown = currentY >= lastY;
        lastY = currentY;

        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (scrollingDown) {
              animate(el, {
                opacity: [0, 1],
                translateY: [30, 0],
                duration: 800,
                ease: "outCubic",
                onComplete: () => {
                  // clear inline transform so descendant position:sticky keeps working
                  el.style.transform = "";
                },
              });
              if (items.length) {
                animate(items, {
                  opacity: [0, 1],
                  translateY: [20, 0],
                  duration: 620,
                  delay: stagger(100),
                  ease: "outCubic",
                });
              }
            }
          } else {
            utils.remove(el);
            utils.set(el, { opacity: 0, translateY: 30 });
            if (items.length) {
              utils.remove(items);
              utils.set(items, { opacity: 0, translateY: 20 });
            }
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      utils.remove(el);
      if (items.length) utils.remove(items);
    };
  }, []);

  return (
    <div ref={ref} className={className} id={id}>
      {children}
    </div>
  );
}
