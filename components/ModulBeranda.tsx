"use client";

import Link from "next/link";
import { Database, Fingerprint, Wallet, Smartphone, UserPlus, BarChart3, ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SwipeableCards from "./SwipeableCards";
import AmbientIcon from "./AmbientIcon";
import styles from "./ModulBeranda.module.css";

type Module = {
  Icon: LucideIcon;
  title: string;
  desc: string;
  anchor: string;
};

const MODULES: Module[] = [
  {
    Icon: Database,
    title: "Database Karyawan",
    desc: "Data karyawan terpusat: profil, dokumen, riwayat karier. Multi-perusahaan dan multi-cabang tanpa batas.",
    anchor: "database-karyawan",
  },
  {
    Icon: Fingerprint,
    title: "Absensi & Jadwal Kerja",
    desc: "Check clock mobile anti-manipulasi. Shift kompleks, tukar shift, dan lembur otomatis.",
    anchor: "absensi",
  },
  {
    Icon: Wallet,
    title: "Payroll Management",
    desc: "Smart payroll terintegrasi presensi. PPh 21 TER dan BPJS otomatis, slip gaji digital.",
    anchor: "payroll",
  },
  {
    Icon: Smartphone,
    title: "Employee Self Service",
    desc: "Karyawan urus izin, cuti, lembur, reimbursement sendiri. Real-time di Android, iOS, dan web.",
    anchor: "ess",
  },
  {
    Icon: UserPlus,
    title: "Recruitment",
    desc: "Posting lowongan, seleksi kandidat, jadwalkan wawancara dari aplikasi. Email otomatis tiap tahap seleksi.",
    anchor: "recruitment",
  },
  {
    Icon: BarChart3,
    title: "Employee Survey",
    desc: "Survei anonim multi-channel, hasil real-time. Tingkatkan engagement, kurangi turnover.",
    anchor: "employee-survey",
  },
];

export default function ModulBeranda() {
  const cards = MODULES.map(({ Icon, title, desc, anchor }) => (
    <article key={title} className={`stagger-item card ${styles.card}`}>
      <span className={styles.iconWrap}>
        <AmbientIcon>
          <Icon size={20} aria-hidden="true" className={styles.icon} />
        </AmbientIcon>
      </span>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDesc}>{desc}</p>
      <Link
        href={`/fitur#${anchor}`}
        className={styles.learnLink}
        title={`Pelajari modul ${title}`}
        aria-label={`Pelajari modul ${title}`}
      >
        Pelajari <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </article>
  ));

  return (
    <section className="section">
      <div className="container">
        <div className={styles.header}>
          <span className="eyebrow">Key HRIS Software Feature</span>
          <h2 className="sectionTitle">Fitur Utama Software HRIS</h2>
          <p className="sectionLead">
            Enam modul dalam satu sistem all-in-one. Mulai dari modul yang Anda butuhkan, tambah kapan
            saja.
          </p>
        </div>

        <div className={styles.gridWrap}>
          <SwipeableCards
            items={cards}
            ariaLabel="Enam modul inti software HRIS Humanis"
            desktopCols={3}
            desktopMin="300px"
          />
        </div>
      </div>
    </section>
  );
}
