"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./SwipeableCards.module.css";

type Props = {
  items: React.ReactNode[];
  ariaLabel: string;
  /** Force auto-slide carousel regardless of count (used for >= 10 logo wall). */
  forceCarousel?: boolean;
  /** min card width on the desktop grid (adaptive mode only). */
  desktopMin?: string;
  /** desktop grid columns count hint */
  desktopCols?: number;
  autoSlideMs?: number;
};

export default function SwipeableCards({
  items,
  ariaLabel,
  forceCarousel = false,
  desktopMin = "280px",
  desktopCols,
  autoSlideMs = 5000,
}: Props) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const isCarousel = forceCarousel || items.length >= 10;

  const scrollToIndex = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const child = track.children[index] as HTMLElement | undefined;
    if (child) {
      track.scrollTo({ left: child.offsetLeft - track.offsetLeft, behavior: "smooth" });
    }
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => {
      const next = (active + dir + items.length) % items.length;
      setActive(next);
      scrollToIndex(next);
    },
    [active, items.length, scrollToIndex]
  );

  // track active dot from scroll position
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        const children = Array.from(track.children) as HTMLElement[];
        const mid = track.scrollLeft + track.clientWidth / 2;
        let idx = 0;
        let best = Infinity;
        children.forEach((c, i) => {
          const center = c.offsetLeft - track.offsetLeft + c.clientWidth / 2;
          const d = Math.abs(center - mid);
          if (d < best) {
            best = d;
            idx = i;
          }
        });
        setActive(idx);
      });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  // auto-slide for carousel mode
  useEffect(() => {
    if (!isCarousel) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || paused) return;

    const id = window.setInterval(() => {
      setActive((prev) => {
        const next = (prev + 1) % items.length;
        scrollToIndex(next);
        return next;
      });
    }, autoSlideMs);
    return () => window.clearInterval(id);
  }, [isCarousel, paused, items.length, autoSlideMs, scrollToIndex]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    }
  };

  const trackClass = useMemo(
    () => [styles.track, isCarousel ? styles.trackCarousel : styles.trackAdaptive].join(" "),
    [isCarousel]
  );

  const gridStyle = desktopCols
    ? ({ "--desktop-cols": String(desktopCols) } as React.CSSProperties)
    : ({ "--desktop-min": desktopMin } as React.CSSProperties);

  return (
    <div
      className={styles.wrap}
      role="group"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <ul
        ref={trackRef}
        className={trackClass}
        style={gridStyle}
        tabIndex={0}
        aria-label={`${ariaLabel} — gunakan panah kiri dan kanan untuk menelusuri`}
        onKeyDown={onKeyDown}
      >
        {items.map((item, i) => (
          <li
            key={i}
            className={styles.slide}
            aria-roledescription="slide"
            aria-label={`${i + 1} dari ${items.length}`}
          >
            {item}
          </li>
        ))}
      </ul>

      {isCarousel && (
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.arrow}
            aria-label="Kartu sebelumnya"
            onClick={() => step(-1)}
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={styles.arrow}
            aria-label="Kartu berikutnya"
            onClick={() => step(1)}
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </div>
      )}

      <div className={`${styles.dots} ${isCarousel ? styles.dotsAlways : styles.dotsMobile}`}>
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`${styles.dot} ${active === i ? styles.dotActive : ""}`}
            aria-label={`Ke kartu ${i + 1}`}
            aria-current={active === i}
            onClick={() => {
              setActive(i);
              scrollToIndex(i);
            }}
          />
        ))}
      </div>
    </div>
  );
}
