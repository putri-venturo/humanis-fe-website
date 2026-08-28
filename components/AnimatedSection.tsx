"use client";

import { useEffect, useRef } from "react";
import { animate, stagger, utils } from "animejs";

type Props = {
  children: React.ReactNode;
  className?: string;
  id?: string;
};

/**
 * Anime.js scroll-reveal HOC.
 * - IntersectionObserver, reveal-once then stay visible (any scroll direction).
 * - Never resets on viewport-exit — scrolling back up must never leave a blank
 *   section (that was the old direction-gated bug).
 * - Staggers `.stagger-item` children with stagger(100).
 * - Safety timeout forces visibility if the observer never fires.
 * - Cleanup: utils.remove(targets) + observer.disconnect().
 */
export default function AnimatedSection({ children, className, id }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const items = Array.from(el.querySelectorAll<HTMLElement>(".stagger-item"));

    const reveal = (animated: boolean) => {
      if (!animated) {
        utils.set(el, { opacity: 1, translateY: 0 });
        el.style.transform = "";
        if (items.length) utils.set(items, { opacity: 1, translateY: 0 });
        return;
      }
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
    };

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      reveal(false);
      return;
    }

    utils.set(el, { opacity: 0, translateY: 30 });
    if (items.length) utils.set(items, { opacity: 0, translateY: 20 });

    let done = false;
    let safety = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !done) {
            done = true;
            observer.disconnect();
            window.clearTimeout(safety);
            reveal(true);
          }
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(el);

    // if the observer never fires (edge cases), don't leave the section blank
    safety = window.setTimeout(() => {
      if (done) return;
      done = true;
      observer.disconnect();
      reveal(false);
    }, 2500);

    return () => {
      observer.disconnect();
      window.clearTimeout(safety);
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
