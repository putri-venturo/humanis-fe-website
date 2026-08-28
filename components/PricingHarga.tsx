import Link from "next/link";
import { Check } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import styles from "./PricingHarga.module.css";

type Pkg = {
  slug: string;
  name: string;
  positioning: string;
  tiers: string[]; // 4 entries, or ["__contact__"] for Payroll
  contactNote?: string;
  features: string[];
  popular?: boolean;
};

const TIER_LABELS = ["< 50", "< 200", "< 400", "> 400"];

const PACKAGES: Pkg[] = [
  {
    slug: "presensi",
    name: "Presensi",
    positioning: "Kunci kehadiran dulu, untuk yang payroll-nya masih manual.",
    tiers: ["Rp 15.000", "Rp 15.000", "Rp 12.500", "Rp 10.000"],
    features: [
      "Check clock mobile GPS + face detection",
      "Aturan 1 device 1 karyawan (anti titip absen)",
      "Jadwal kerja & manajemen shift, tukar shift online",
      "Izin, cuti, lembur online dengan approval berjenjang",
      "Cut-off custom & anulir absen tercatat",
      "Laporan kehadiran, lembur, saldo cuti (export Excel)",
      "Aplikasi ESS Android, iOS & web (dua bahasa)",
      "Multi-perusahaan / multi-cabang tanpa batas",
    ],
  },
  {
    slug: "presensi-payroll",
    name: "Presensi & Payroll",
    positioning: "Presensi sampai payroll dalam satu alur, tanpa ekspor-impor.",
    tiers: ["Rp 30.000", "Rp 25.000", "Rp 20.000", "Rp 15.000"],
    popular: true,
    features: [
      "Semua fitur paket Presensi",
      "Smart Payroll terintegrasi presensi",
      "PPh 21 otomatis skema TER terbaru",
      "BPJS Kesehatan & Ketenagakerjaan tersinkronisasi",
      "Slip gaji digital & export bank disbursement",
      "Pinjaman & reimbursement online",
      "Approval jalur khusus payroll",
      "Laporan penggajian: gaji, potongan, PPh, BPJS",
    ],
  },
  {
    slug: "payroll",
    name: "Payroll",
    positioning: "Untuk yang presensinya sudah tertata dan hanya butuh mesin gaji.",
    tiers: ["__contact__"],
    contactNote:
      "Harga modul Payroll terpisah dikonfirmasi via WhatsApp sebelum pembayaran.",
    features: [
      "Smart Payroll terintegrasi data karyawan",
      "Komponen gaji lengkap; tunjangan, bonus, THR otomatis",
      "PPh 21 otomatis skema TER terbaru",
      "BPJS Kesehatan & Ketenagakerjaan tersinkronisasi",
      "Slip gaji digital & export format bank",
      "Pinjaman & reimbursement dengan custom approval line",
      "Laporan penggajian, PPh, dan BPJS per periode",
    ],
  },
];

export default function PricingHarga() {
  return (
    <AnimatedSection id="paket" className="section">
      <div className="container">
        <span className="eyebrow">Pilih Paket Modul</span>
        <h2 className="sectionTitle">Harga Fleksibel Sesuai Jumlah Karyawan</h2>
        <p className="sectionLead">
          Bayar per karyawan per bulan. Makin banyak karyawan, makin hemat per orang.
          Satu produk all-in-one, bukan modul terpisah berbayar.
        </p>
        <p className={styles.ribbon}>
          Tier lebih besar <strong>14% / 28% / 43% lebih hemat</strong> per karyawan.
        </p>

        <div className={styles.grid}>
          {PACKAGES.map((p) => (
            <div
              key={p.slug}
              className={`stagger-item ${styles.card} ${p.popular ? styles.cardPopular : ""}`}
            >
              {p.popular ? <span className={styles.badge}>Paling Populer</span> : null}
              <h3 className={styles.name}>{p.name}</h3>
              <p className={styles.positioning}>{p.positioning}</p>

              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      {TIER_LABELS.map((t) => (
                        <th key={t} scope="col">
                          {t}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {p.tiers[0] === "__contact__" ? (
                      <tr>
                        <td colSpan={4} className={styles.contactCell}>
                          Hubungi untuk konfirmasi
                        </td>
                      </tr>
                    ) : (
                      <tr>
                        {p.tiers.map((price, i) => (
                          <td key={i}>{price}</td>
                        ))}
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <p className={styles.unit}>karyawan / bulan &middot; per tier jumlah karyawan</p>
              {p.contactNote ? (
                <p className={styles.contactNote}>{p.contactNote}</p>
              ) : null}

              <ul className={styles.features}>
                {p.features.map((f) => (
                  <li key={f}>
                    <Check size={16} aria-hidden className={styles.check} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className={styles.cardCtas}>
                <Link
                  href={`/berlangganan?paket=${p.slug}`}
                  className="btn btnPrimary"
                  title={`Coba gratis paket ${p.name}`}
                  aria-label={`Coba gratis paket ${p.name}`}
                >
                  Coba Gratis
                </Link>
                <Link
                  href={`/berlangganan?paket=${p.slug}`}
                  className="btn btnSecondary"
                  title={`Berlangganan paket ${p.name}`}
                  aria-label={`Berlangganan paket ${p.name}`}
                >
                  Berlangganan
                </Link>
              </div>
            </div>
          ))}
        </div>

        <p className={styles.disclaimer}>
          Harga acuan dari company profile; price list resmi sedang dikonfirmasi.
          Per karyawan / bulan. Tanpa biaya implementasi. Uji coba gratis 14 hari.
        </p>
      </div>
    </AnimatedSection>
  );
}
