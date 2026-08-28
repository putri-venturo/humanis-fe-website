"use client";

import { useEffect, useRef } from "react";
import { animate, stagger, utils } from "animejs";
import styles from "./SectionNavy.module.css";

type Props = {
  children: React.ReactNode;
  id?: string;
  className?: string;
  /** extra vertical breathing room for flagship sections */
  flagship?: boolean;
};

/**
 * Navy flagship wrapper (PLAN-DESIGN-SYSTEM §6.5): bg --color-dark, white text,
 * subtle teal particle accents animated with Anime.js (cleaned up on unmount).
 */
export default function SectionNavy({ children, id, className, flagship }: Props) {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const dots = Array.from(layer.querySelectorAll<HTMLElement>("." + styles.particle));
    if (!dots.length) return;

    const anim = animate(dots, {
      translateY: [
        { to: -18, duration: 3200 },
        { to: 0, duration: 3200 },
      ],
      translateX: () => utils.random(-10, 10),
      opacity: [
        { to: 0.55, duration: 1600 },
        { to: 0.15, duration: 2400 },
      ],
      scale: [{ to: 1.25, duration: 2600 }, { to: 1, duration: 2600 }],
      delay: stagger(220),
      loop: true,
      ease: "inOutSine",
    });

    return () => {
      anim.pause();
      utils.remove(dots);
    };
  }, []);

  return (
    <section
      id={id}
      className={[styles.navy, flagship ? styles.flagship : "", className || ""].join(" ").trim()}
    >
      <div ref={layerRef} className={styles.particles} aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className={styles.particle}
            style={{
              left: `${(i * 37) % 96 + 2}%`,
              top: `${(i * 53) % 90 + 4}%`,
            }}
          />
        ))}
      </div>
      <div className={styles.inner}>{children}</div>
    </section>
  );
}
