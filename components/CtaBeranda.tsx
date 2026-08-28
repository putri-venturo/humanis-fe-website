"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Percent, HeartPulse, Banknote } from "lucide-react";
import { animate, utils } from "animejs";
import SectionNavy from "./SectionNavy";
import styles from "./CtaBeranda.module.css";

const COMPLIANCE = [
  {
    Icon: Percent,
    title: "Hitung Pajak Otomatis",
    desc: "PPh 21 otomatis sesuai regulasi skema TER terbaru, tanpa repot manual.",
  },
  {
    Icon: HeartPulse,
    title: "BPJS Tersinkronisasi",
    desc: "Perhitungan iuran BPJS Kesehatan & Ketenagakerjaan berjalan otomatis dan akurat.",
  },
  {
    Icon: Banknote,
    title: "Siap Bank Disbursement",
    desc: "Export data gaji ke format bank untuk transfer massal. Ikut aturan ketenagakerjaan Indonesia.",
  },
];

export default function CtaBeranda() {
  const dotRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    if (!dot) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const anim = animate(dot, {
      scale: [1, 1.9, 1],
      opacity: [1, 0.35, 1],
      duration: 1800,
      loop: true,
      ease: "inOutSine",
    });
    return () => {
      anim.pause();
      utils.remove(dot);
    };
  }, []);

  return (
    <SectionNavy id="mulai">
      <div className={`container ${styles.wrap}`}>
        <span className="eyebrow eyebrow--onDark">Transformasi HRD Anda Sekarang</span>
        <h2 className={styles.headline}>Transformasi HRD Anda Sekarang</h2>
        <p className={styles.fomo}>
          Mulai sebelum siklus gajian berikutnya &mdash; jangan ulang rekap manual bulan depan.
        </p>
        <p className={styles.sub}>
          Seperti 100+ perusahaan lainnya, siap membantu sistem HR Anda tanpa drama.
        </p>

        <div className={styles.ctaGroup}>
          <Link
            href="/berlangganan"
            className={`btn btnOnDark ${styles.primary}`}
            title="Coba Humanis gratis 14 hari"
            aria-label="Coba gratis — berlangganan Humanis"
          >
            Coba Gratis
          </Link>
          <Link
            href="/harga"
            className="btn btnSecondaryOnDark"
            title="Lihat harga software HRIS Humanis"
            aria-label="Lihat halaman Harga"
          >
            Lihat Harga
          </Link>
        </div>

        <p className={styles.guarantee}>14 hari gratis, tanpa biaya implementasi.</p>

        <div className={styles.compliance}>
          <div className={styles.complianceHead}>
            <h3 className={styles.complianceTitle}>Patuh Regulasi Indonesia</h3>
            <span className={styles.badge}>
              <span ref={dotRef} className={styles.badgeDot} aria-hidden="true" />
              Terakhir diperbarui: &mdash;
            </span>
          </div>
          <ul className={styles.complianceGrid}>
            {COMPLIANCE.map(({ Icon, title, desc }) => (
              <li key={title} className={`stagger-item ${styles.complianceItem}`}>
                <Icon size={22} aria-hidden="true" className={styles.complianceIcon} />
                <h4 className={styles.complianceItemTitle}>{title}</h4>
                <p className={styles.complianceItemDesc}>{desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionNavy>
  );
}
