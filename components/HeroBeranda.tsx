"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { animate, stagger, utils } from "animejs";
import AuroraBackground from "./AuroraBackground";
import styles from "./HeroBeranda.module.css";

const STATS = [
  { value: "5.000++", label: "karyawan" },
  { value: "100+", label: "perusahaan" },
];

export default function HeroBeranda() {
  const particlesRef = useRef<HTMLDivElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const layer = particlesRef.current;
    let anim: ReturnType<typeof animate> | undefined;
    if (layer) {
      const dots = Array.from(layer.querySelectorAll<HTMLElement>("span"));
      if (dots.length) {
        anim = animate(dots, {
          translateY: [
            { to: -16, duration: 3000 },
            { to: 0, duration: 3000 },
          ],
          opacity: [
            { to: 0.5, duration: 1500 },
            { to: 0.12, duration: 2200 },
          ],
          delay: stagger(180),
          loop: true,
          ease: "inOutSine",
        });
      }
    }

    // gentle parallax on hero image tied to scroll position
    const wrap = imageWrapRef.current;
    let raf = 0;
    const onScroll = () => {
      if (raf || !wrap) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        const offset = Math.min(window.scrollY, 600) * 0.06;
        wrap.style.transform = `translate3d(0, ${offset}px, 0)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      anim?.pause();
      if (layer) utils.remove(Array.from(layer.querySelectorAll<HTMLElement>("span")));
    };
  }, []);

  return (
    <section className={styles.hero}>
      <AuroraBackground />

      <div ref={particlesRef} className={styles.particles} aria-hidden="true">
        {Array.from({ length: 10 }).map((_, i) => (
          <span
            key={i}
            style={{ left: `${(i * 41) % 92 + 4}%`, top: `${(i * 27) % 80 + 8}%` }}
          />
        ))}
      </div>

      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <span className="eyebrow">Empower Your People, Simplify Your HR</span>
          <h1 className={styles.headline}>Kelola HR Lebih Praktis, Tanpa Drama</h1>
          <p className={styles.sub}>
            HRIS all-in-one buatan Indonesia dengan Employee Self Service paling komplit. Absensi
            anti-manipulasi, payroll patuh regulasi.
          </p>

          <div className={`btnGroup ${styles.heroCtas}`}>
            <Link
              href="/berlangganan"
              className="btn btnPrimary"
              title="Daftar Humanis sekarang"
              aria-label="Daftar sekarang — berlangganan Humanis"
            >
              Daftar Sekarang Juga
            </Link>
          </div>

          <ul className={styles.stats}>
            {STATS.map(({ value, label }) => (
              <li key={label} className={styles.stat}>
                <span className={styles.statValue}>{value}</span>
                <span className={styles.statLabel}>{label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div ref={imageWrapRef} className={styles.imageWrap}>
          <Image
            src="/assets/hero-humanis-multidevice-dashboard.png"
            alt="Software HRIS Indonesia Humanis — dashboard HR all-in-one di laptop, tablet, dan ponsel"
            title="Software HRIS Indonesia Humanis — dashboard HR all-in-one di laptop, tablet, dan ponsel"
            width={1728}
            height={2048}
            className={styles.image}
            priority
            sizes="(max-width: 900px) 100vw, 46vw"
          />
        </div>
      </div>
    </section>
  );
}
