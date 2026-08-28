"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, MessageCircle } from "lucide-react";
import styles from "./PaketBerlangganan.module.css";

type ModuleKey = "presensi" | "payroll" | "presensi-payroll";

const MODULES: { key: ModuleKey; label: string; badge?: string }[] = [
  { key: "presensi", label: "Presensi" },
  { key: "payroll", label: "Payroll" },
  { key: "presensi-payroll", label: "Presensi & Payroll", badge: "Paling Lengkap" },
];

const TIERS = [
  { label: "< 50 karyawan", mid: 35 },
  { label: "< 200 karyawan", mid: 120 },
  { label: "< 400 karyawan", mid: 300 },
  { label: "> 400 karyawan", mid: 600 },
];

const RATES: Record<ModuleKey, (number | null)[]> = {
  presensi: [15000, 15000, 12500, 10000],
  payroll: [17500, null, null, null],
  "presensi-payroll": [30000, 25000, 20000, 15000],
};

const FEATURES: Record<ModuleKey, string[]> = {
  presensi: [
    "Check Clock mobile: GPS location tracking + face detection",
    "Aturan 1 device 1 karyawan — anti titip absen",
    "Jadwal kerja shift, tukar shift online + approval otomatis",
    "Izin & cuti: saldo otomatis, cuti bersama terintegrasi",
    "Lembur: upah otomatis sesuai aturan pemerintah/perusahaan",
    "Laporan kehadiran, lembur, saldo cuti — export Excel",
  ],
  payroll: [
    "Smart Payroll terintegrasi database karyawan & presensi",
    "PPh 21 otomatis, skema TER terbaru",
    "BPJS Kesehatan & Ketenagakerjaan tersinkronisasi",
    "Slip Gaji Digital — akses cepat & aman, tanpa cetak",
    "Disbursement: export ke format bank untuk transfer massal",
    "Reimbursement & pinjaman karyawan dengan approval berjenjang",
  ],
  "presensi-payroll": [
    "Semua fitur Presensi + Payroll dalam satu alur",
    "Presensi → jadwal → lembur → cuti → payroll tanpa ekspor-impor",
    "Employee Self Service: Android, iOS & web, dua bahasa",
    "Multi-perusahaan / multi-cabang tanpa batas — kontrol terpusat",
    "Hemat hingga 43% per karyawan di tier terbesar",
  ],
};

const rupiah = (n: number) => "Rp " + n.toLocaleString("id-ID");
const isModuleKey = (v: string | null): v is ModuleKey =>
  v === "presensi" || v === "payroll" || v === "presensi-payroll";

export default function PaketBerlangganan() {
  const params = useSearchParams();
  const initial = params.get("paket");
  const [mod, setMod] = useState<ModuleKey>(
    isModuleKey(initial) ? initial : "presensi-payroll",
  );
  const [tier, setTier] = useState(1);
  const [count, setCount] = useState(TIERS[1].mid);
  const [showPayment, setShowPayment] = useState(false);

  const rate = RATES[mod][tier];
  const est = useMemo(() => (rate == null ? null : rate * count), [rate, count]);

  return (
    <section id="pilih-paket" className="section">
      <div className={`container ${styles.wrap}`}>
        <span className="eyebrow">Pilih Paket Langganan</span>
        <h2 className="sectionTitle">Pilih Paket Langganan Anda</h2>
        <p className="sectionLead">
          Tidak perlu develop dari awal, langsung pakai. Harga fleksibel sesuai jumlah karyawan.
        </p>

        <div className={styles.layout}>
          <div className={styles.left}>
            <div className={styles.group} role="group" aria-label="Pilih modul">
              <span className={styles.groupLabel}>Modul</span>
              <div className={styles.toggle}>
                {MODULES.map((m) => (
                  <button
                    key={m.key}
                    type="button"
                    className={`${styles.toggleBtn} ${mod === m.key ? styles.on : ""}`}
                    aria-pressed={mod === m.key}
                    onClick={() => setMod(m.key)}
                  >
                    {m.label}
                    {m.badge ? <span className={styles.miniBadge}>{m.badge}</span> : null}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.group} role="group" aria-label="Pilih rentang karyawan">
              <span className={styles.groupLabel}>Rentang jumlah karyawan</span>
              <div className={styles.toggle}>
                {TIERS.map((t, i) => (
                  <button
                    key={t.label}
                    type="button"
                    className={`${styles.toggleBtn} ${tier === i ? styles.on : ""}`}
                    aria-pressed={tier === i}
                    onClick={() => {
                      setTier(i);
                      setCount(t.mid);
                    }}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <label className={styles.group}>
              <span className={styles.groupLabel}>Jumlah karyawan (opsional)</span>
              <input
                type="number"
                min={1}
                value={count}
                onChange={(e) => setCount(Math.max(1, Number(e.target.value) || 1))}
                className={styles.number}
                aria-label="Ketik jumlah karyawan"
              />
            </label>

            <ul className={styles.features}>
              {FEATURES[mod].map((f) => (
                <li key={f}>
                  <Check size={16} aria-hidden className={styles.check} />
                  <span>{f}</span>
                </li>
              ))}
              {mod === "presensi-payroll" ? (
                <li className={styles.pending}>
                  Bonus modul Recruitment — status sedang dikonfirmasi untuk model self-service.
                </li>
              ) : null}
            </ul>

            <p className={styles.notes}>
              Harga mengacu data company profile Humanis; price list resmi sedang dikonfirmasi
              sebelum tayang. Tanpa biaya implementasi. Setup mandiri dengan template import +
              panduan + bantuan WhatsApp. Penghematan per tier: 14% / 28% / 43% lebih hemat.
            </p>
            <a
              href="/harga"
              className={styles.compareLink}
              title="Lihat perbandingan lengkap dan kalkulator di halaman Harga"
            >
              Lihat perbandingan lengkap &amp; kalkulator
            </a>
          </div>

          <aside id="ringkasan-pesanan" className={styles.summary} aria-live="polite">
            <h3 className={styles.summaryTitle}>Ringkasan Pesanan</h3>
            <dl className={styles.rows}>
              <div>
                <dt>Paket</dt>
                <dd>{MODULES.find((m) => m.key === mod)?.label}</dd>
              </div>
              <div>
                <dt>Rentang karyawan</dt>
                <dd>{TIERS[tier].label}</dd>
              </div>
              <div>
                <dt>Jumlah karyawan</dt>
                <dd>{count.toLocaleString("id-ID")}</dd>
              </div>
              <div>
                <dt>Harga per karyawan/bulan</dt>
                <dd>{rate == null ? "Menunggu price list resmi" : rupiah(rate)}</dd>
              </div>
              <div>
                <dt>Estimasi biaya per bulan</dt>
                <dd className={styles.est}>
                  {est == null ? "—" : rupiah(est)}
                </dd>
              </div>
            </dl>
            <p className={styles.estNote}>
              Estimasi — tagihan final mengikuti price list resmi.
            </p>
            <p className={styles.includes}>
              Termasuk: uji coba gratis 14 hari &middot; tanpa biaya implementasi &middot;
              CS WhatsApp + WA Group
            </p>

            <button
              type="button"
              className={`btn btnPrimary ${styles.fullBtn}`}
              onClick={() => setShowPayment(true)}
              title="Mulai uji coba gratis 14 hari"
              aria-label="Mulai uji coba gratis 14 hari"
            >
              Coba Gratis
            </button>
            <p className={styles.microcopy}>14 hari · tanpa biaya implementasi</p>

            <button
              type="button"
              className={`btn btnSecondary ${styles.fullBtn}`}
              onClick={() => setShowPayment(true)}
              title="Lanjut ke langkah pembayaran"
              aria-label="Lanjut ke langkah pembayaran"
            >
              Lanjut ke Pembayaran
            </button>

            {showPayment ? (
              <p className={styles.paymentPlaceholder} id="pembayaran">
                Langkah pembayaran sedang disiapkan. Integrasi payment gateway / portal final
                masih dikonfirmasi. Untuk memulai sekarang, hubungi kami via WhatsApp.
              </p>
            ) : null}

            <p className={styles.paymentNote}>
              Langkah pembayaran adalah placeholder; integrasi payment gateway / portal final
              sedang dikonfirmasi.
            </p>

            <a
              href="https://wa.me/6285177547758?text=Halo%20Humanis%2C%20saya%20mau%20tanya%20soal%20berlangganan"
              className={styles.waLink}
              target="_blank"
              rel="noopener noreferrer"
              title="Tanya-tanya dulu via WhatsApp"
            >
              <MessageCircle size={16} aria-hidden /> Tanya-tanya dulu?
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
