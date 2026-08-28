"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import SwipeableCards from "./SwipeableCards";
import styles from "./PricingBeranda.module.css";

const TIERS = ["< 50", "< 200", "< 400", "> 400"];

type Pkg = {
  name: string;
  prices: string[];
  features: string[];
  popular?: boolean;
};

const PACKAGES: Pkg[] = [
  {
    name: "Presensi",
    prices: ["Rp 15.000", "Rp 15.000", "Rp 12.500", "Rp 10.000"],
    features: [
      "Check clock mobile GPS + face detection",
      "Jadwal kerja & manajemen shift",
      "Izin, cuti, lembur online",
      "Aturan 1 device 1 karyawan",
      "Laporan kehadiran export Excel",
    ],
  },
  {
    name: "Payroll",
    prices: ["Hubungi untuk konfirmasi", "Hubungi untuk konfirmasi", "Hubungi untuk konfirmasi", "Hubungi untuk konfirmasi"],
    features: [
      "Smart payroll terintegrasi presensi",
      "PPh 21 otomatis skema TER",
      "BPJS tersinkronisasi",
      "Slip gaji digital",
      "Export bank disbursement",
      "Reimbursement & pinjaman",
    ],
  },
  {
    name: "Presensi & Payroll",
    prices: ["Rp 30.000", "Rp 25.000", "Rp 20.000", "Rp 15.000"],
    popular: true,
    features: [
      "Semua fitur Presensi",
      "Semua fitur Payroll",
      "Employee Self Service penuh",
      "Multi-perusahaan & multi-cabang",
      "Approval berjenjang lintas entitas",
    ],
  },
];

export default function PricingBeranda() {
  const cards = PACKAGES.map((pkg) => {
    const singlePrice = pkg.prices.every((p) => p === pkg.prices[0]);
    const contactOnly = singlePrice && pkg.prices[0].startsWith("Hubungi");
    return (
      <div
        key={pkg.name}
        className={`card ${styles.card} ${pkg.popular ? styles.popular : ""}`}
      >
        {pkg.popular && <span className={styles.popularBadge}>Paling Lengkap</span>}
        <h3 className={styles.name}>{pkg.name}</h3>

        <div className={styles.priceTableWrap}>
          <table className={styles.priceTable}>
            <caption className="srOnly">Harga {pkg.name} per karyawan per bulan menurut jumlah karyawan</caption>
            <thead>
              <tr>
                {TIERS.map((t) => (
                  <th key={t} scope="col">
                    {t}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {contactOnly ? (
                <tr>
                  <td colSpan={TIERS.length} className={styles.contactCell}>
                    {pkg.prices[0]}
                  </td>
                </tr>
              ) : (
                <tr>
                  {pkg.prices.map((p, i) => (
                    <td key={i}>{p}</td>
                  ))}
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <p className={styles.perLabel}>karyawan / bulan &middot; per tier jumlah karyawan</p>

        <ul className={styles.features}>
          {pkg.features.map((f) => (
            <li key={f}>
              <Check size={16} aria-hidden="true" className={styles.checkIcon} />
              <span>{f}</span>
            </li>
          ))}
        </ul>

        <div className={styles.cardCtas}>
          <Link
            href="/berlangganan"
            className={`btn btnPrimary ${styles.cardBtn}`}
            title={`Coba gratis paket ${pkg.name}`}
            aria-label={`Coba gratis paket ${pkg.name}`}
          >
            Coba Gratis
          </Link>
          <Link
            href="/berlangganan"
            className={`btn btnSecondary ${styles.cardBtn}`}
            title={`Berlangganan paket ${pkg.name}`}
            aria-label={`Berlangganan paket ${pkg.name}`}
          >
            Berlangganan
          </Link>
        </div>
      </div>
    );
  });

  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Harga transparan, tanpa &ldquo;hubungi sales&rdquo;</span>
        <h2 className="sectionTitle">Harga Fleksibel Sesuai Jumlah Karyawan</h2>
        <p className="sectionLead">
          Tidak perlu develop dari awal, langsung pakai. Harga fleksibel sesuai jumlah karyawan.
        </p>
        <p className={styles.label}>Gratis 14 hari &middot; tanpa biaya implementasi</p>
        <p className={styles.tierNote}>
          Tarif per karyawan/bulan, turun otomatis di tier lebih besar: &lt; 50 &middot; &lt; 200
          &middot; &lt; 400 &middot; &gt; 400 karyawan. Penghematan compro: 14% / 28% / 43%.
        </p>

        <div className={styles.gridWrap}>
          <SwipeableCards
            items={cards}
            ariaLabel="Paket harga software HRIS Humanis"
            desktopCols={3}
            desktopMin="300px"
          />
        </div>

        <p className={styles.disclaimer}>
          Angka dari company profile &mdash; price list resmi sedang dikonfirmasi.
        </p>
        <Link
          href="/harga"
          className={styles.footerLink}
          title="Lihat detail harga software HRIS Humanis"
          aria-label="Lihat halaman detail Harga"
        >
          Lihat Detail Harga
        </Link>
      </div>
    </section>
  );
}
