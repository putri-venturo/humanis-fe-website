"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarOff,
  Palmtree,
  Receipt,
  Timer,
  HandCoins,
  RefreshCw,
  CheckCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SectionNavy from "./SectionNavy";
import SwipeableCards from "./SwipeableCards";
import AmbientIcon from "./AmbientIcon";
import styles from "./EssBeranda.module.css";

const BENEFITS: { Icon: LucideIcon; title: string; desc: string }[] = [
  { Icon: CalendarOff, title: "Izin", desc: "Ajukan izin dari HP, saldo langsung ter-update ke sistem." },
  { Icon: Palmtree, title: "Cuti", desc: "Saldo cuti otomatis. Cuti bersama sudah terintegrasi." },
  {
    Icon: Receipt,
    title: "Reimbursement",
    desc: "Banyak nota sekali ajukan. Status pencairan terpantau real-time.",
  },
  {
    Icon: Timer,
    title: "Lembur",
    desc: "Jam lembur diambil dari pengajuan. Upah dihitung otomatis sesuai aturan.",
  },
  { Icon: HandCoins, title: "Pinjaman", desc: "Ajukan pinjaman online. Rekap sisa dan cicilan otomatis." },
  {
    Icon: RefreshCw,
    title: "Real-time",
    desc: "Setiap pengajuan langsung tercatat ke HR system. Tidak ada input ulang.",
  },
  {
    Icon: CheckCheck,
    title: "Approval instan",
    desc: "Persetujuan bertingkat, bisa lintas perusahaan. Status terlihat oleh karyawan.",
  },
];

export default function EssBeranda() {
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    const el = imgRef.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        const rect = el.getBoundingClientRect();
        const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        const clamped = Math.max(0, Math.min(1, progress));
        el.style.transform = `translate3d(0, ${(clamped - 0.5) * 36}px, 0)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cards = BENEFITS.map(({ Icon, title, desc }, i) => (
    <div key={title} className={`stagger-item ${styles.card}`} tabIndex={0} aria-label={`${title}: ${desc}`}>
      <span className={styles.iconWrap}>
        <AmbientIcon delay={i * 0.2}>
          <Icon size={22} aria-hidden="true" className={styles.icon} />
        </AmbientIcon>
      </span>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDesc}>{desc}</p>
    </div>
  ));

  return (
    <SectionNavy flagship>
      <div className="container">
        <span className="eyebrow eyebrow--onDark">Stress-Free Solutions</span>
        <h2 className="sectionTitle">Employee Self Service Paling Komplit</h2>
        <p className={styles.valueProp}>
          Semua pengajuan karyawan ter-update real-time dengan HR system yang terintegrasi.
        </p>
        <p className={styles.supporting}>
          Karyawan urus izin, cuti, reimbursement, lembur, bahkan pinjaman sendiri dari HP. HR tinggal
          pantau. Lebih praktis pakai Humanis.
        </p>

        <div className={styles.layout}>
          <div ref={imgRef} className={styles.imageWrap}>
            <Image
              src="/assets/feature-stress-free-solution-mobile-mockup.jpg"
              alt="Aplikasi mobile Humanis: presensi, izin, reimbursement, lembur, dan rekap kehadiran dari HP karyawan"
              title="Employee Self Service Humanis — semua pengajuan real-time dari ponsel"
              width={1699}
              height={1932}
              className={styles.image}
              sizes="(max-width: 900px) 100vw, 44vw"
            />
          </div>

          <div className={styles.cardsCol}>
            <SwipeableCards
              items={cards}
              ariaLabel="Manfaat Employee Self Service Humanis"
              desktopCols={2}
              desktopMin="200px"
            />
          </div>
        </div>

        <div className={styles.ctaRow}>
          <Link
            href="/berlangganan"
            className="btn btnPrimary"
            title="Coba Humanis gratis 14 hari"
            aria-label="Coba gratis — berlangganan Humanis"
          >
            Coba Gratis
          </Link>
          <span className="microcopy microcopy--onDark">14 hari, tanpa biaya implementasi</span>
        </div>
      </div>
    </SectionNavy>
  );
}
