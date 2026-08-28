"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Percent, HeartPulse, Banknote, Quote } from "lucide-react";
import { animate, utils } from "animejs";
import StatCounter from "./StatCounter";
import styles from "./SocialProofBeranda.module.css";

const STATS = [
  { value: "5.000++", label: "karyawan aktif" },
  { value: "100+", label: "perusahaan" },
  { value: "25", label: "fitur dalam 1 sistem" },
];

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

export default function SocialProofBeranda() {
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
    <section id="testimoni" className="section section--muted">
      <div className="container">
        <span className="eyebrow">Companies That Trust Our Work</span>
        <h2 className="sectionTitle">Companies That Trust Our Work</h2>
        <p className={styles.idSubtitle}>Dipercaya 100+ Perusahaan</p>
        <p className="sectionLead">
          Save your time, money, and effort. Let us solve your company&apos;s HRIS challenges like
          we&apos;ve been doing for our happy clients.
        </p>

        <ul className={styles.stats}>
          {STATS.map(({ value, label }) => (
            <li key={label} className={`stagger-item ${styles.stat}`}>
              <StatCounter value={value} className={styles.statValue} />
              <span className={styles.statLabel}>{label}</span>
            </li>
          ))}
        </ul>

        <div className={styles.logoWall}>
          <Image
            src="/assets/clients-wall-humanis.png"
            width={1895}
            height={880}
            alt="16 perusahaan pengguna software HRIS Humanis: Keystone Indonesia, Otsuka, Roxmon, Piping System, MecoArta, dan lainnya"
            title="Companies That Trust Our Work"
            className={styles.wallImg}
            sizes="(max-width: 900px) 90vw, 980px"
          />
        </div>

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

        <div className={styles.testimonials}>
          <blockquote className={`${styles.quote} ${styles.quoteFilled}`}>
            <Quote size={26} aria-hidden="true" className={styles.quoteMark} />
            <p className={styles.quotePlaceholder}>Kutipan lengkap menyusul</p>
            <footer className={styles.quoteMeta}>
              <span className={styles.quoteName}>Tjhia Hasan</span>
              <span className={styles.quoteRole}>Director, PT. Keystone Indonesia</span>
            </footer>
          </blockquote>
          {[0, 1].map((i) => (
            <blockquote key={i} className={styles.quote} aria-hidden="true">
              <Quote size={26} className={styles.quoteMark} />
              <p className={styles.quotePlaceholder}>Testimoni klien menyusul</p>
              <footer className={styles.quoteMeta}>
                <span className={styles.quoteAvatar} />
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
