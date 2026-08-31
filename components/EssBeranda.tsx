"use client";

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
  const cards = BENEFITS.map(({ Icon, title, desc }, i) => (
    <div key={title} className={`stagger-item ${styles.card}`} tabIndex={0} aria-label={`${title}: ${desc}`}>
      <span className={styles.iconWrap}>
        <AmbientIcon delay={i * 0.2}>
          <Icon size={18} aria-hidden="true" className={styles.icon} />
        </AmbientIcon>
      </span>
      <div className={styles.cardText}>
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardDesc}>{desc}</p>
      </div>
    </div>
  ));

  return (
    <SectionNavy flagship>
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.main}>
            <span className="eyebrow eyebrow--onDark">Stress-Free Solutions</span>
            <h2 className="sectionTitle">
              Employee Self Service
              <br />
              Paling Komplit
            </h2>
            <p className={styles.valueProp}>
              Semua pengajuan karyawan ter-update real-time dengan HR system yang terintegrasi.
            </p>

            <div className={styles.cardsCol}>
              <SwipeableCards
                items={cards}
                ariaLabel="Manfaat Employee Self Service Humanis"
                desktopCols={2}
                desktopMin="200px"
              />
            </div>
          </div>

          <div className={styles.videoWrap}>
            <video
              className={styles.video}
              src="/assets/humanis-ess-preview.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label="Pratinjau aplikasi mobile Humanis: presensi, izin, reimbursement, lembur, dan rekap kehadiran dari HP karyawan"
            />
          </div>
        </div>
      </div>
    </SectionNavy>
  );
}
