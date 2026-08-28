"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import styles from "./KalkulatorHarga.module.css";

type ModuleKey = "presensi" | "payroll" | "presensi-payroll";

const MODULES: { key: ModuleKey; label: string }[] = [
  { key: "presensi", label: "Presensi" },
  { key: "payroll", label: "Payroll" },
  { key: "presensi-payroll", label: "Presensi & Payroll" },
];

// per-karyawan/bulan by tier ceiling. null = "hubungi untuk konfirmasi"
const RATES: Record<ModuleKey, (number | null)[]> = {
  presensi: [15000, 15000, 12500, 10000],
  payroll: [17500, null, null, null],
  "presensi-payroll": [30000, 25000, 20000, 15000],
};

function tierIndex(count: number): number {
  if (count < 50) return 0;
  if (count < 200) return 1;
  if (count < 400) return 2;
  return 3;
}

const rupiah = (n: number) => "Rp " + n.toLocaleString("id-ID");

export default function KalkulatorHarga() {
  const [count, setCount] = useState(120);
  const [mod, setMod] = useState<ModuleKey>("presensi-payroll");

  const { rate, total, contact } = useMemo(() => {
    const r = RATES[mod][tierIndex(count)];
    if (r == null) return { rate: null, total: null, contact: true };
    return { rate: r, total: r * count, contact: false };
  }, [count, mod]);

  const savedOvertime = Math.round(count * 0.12) * 6; // ilustratif: ~0.12 jam/kary * asumsi
  const bpjsRisk = Math.round((total ?? count * 20000) * 0.02);

  return (
    <section id="kalkulator-biaya" className="section section--muted">
      <div className={`container ${styles.wrap}`}>
        <span className="eyebrow">Estimasi Cepat</span>
        <h2 className="sectionTitle">Kalkulator Biaya HRIS</h2>
        <p className="sectionLead">
          Geser jumlah karyawan, pilih modul, lihat estimasi biaya bulanan dan potensi
          penghematan Anda.
        </p>

        <div className={styles.panel}>
          <div className={styles.controls}>
            <label className={styles.field}>
              <span className={styles.label}>Jumlah karyawan</span>
              <input
                type="range"
                min={25}
                max={1000}
                step={5}
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                className={styles.slider}
                aria-label="Jumlah karyawan"
              />
              <input
                type="number"
                min={1}
                value={count}
                onChange={(e) =>
                  setCount(Math.max(1, Math.min(5000, Number(e.target.value) || 1)))
                }
                className={styles.number}
                aria-label="Ketik jumlah karyawan"
              />
            </label>

            <div className={styles.field} role="group" aria-label="Pilih modul">
              <span className={styles.label}>Modul</span>
              <div className={styles.toggle}>
                {MODULES.map((m) => (
                  <button
                    key={m.key}
                    type="button"
                    className={`${styles.toggleBtn} ${mod === m.key ? styles.toggleOn : ""}`}
                    aria-pressed={mod === m.key}
                    onClick={() => setMod(m.key)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.output} aria-live="polite">
            {contact ? (
              <>
                <p className={styles.big}>Hubungi untuk konfirmasi</p>
                <p className={styles.outSub}>
                  Harga modul Payroll terpisah untuk tier ini sedang dikonfirmasi.
                </p>
                <a
                  href="https://wa.me/6285177547758?text=Halo%20Humanis%2C%20saya%20mau%20tanya%20harga%20modul%20Payroll"
                  className="btn btnSecondary"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Tanya harga modul Payroll via WhatsApp"
                  aria-label="Tanya harga modul Payroll via WhatsApp"
                >
                  <MessageCircle size={18} aria-hidden /> Tanya via WhatsApp
                </a>
              </>
            ) : (
              <>
                <p className={styles.big}>
                  {rupiah(rate as number)}
                  <span className={styles.perUnit}> / karyawan / bulan</span>
                </p>
                <p className={styles.total}>
                  Total per bulan: <strong>{rupiah(total as number)}</strong>
                </p>
              </>
            )}
          </div>

          <div className={styles.savings}>
            <p className={styles.savingsTitle}>Estimasi Penghematan</p>
            <ul>
              <li>
                Rekap manual akhir bulan: sekitar <strong>{savedOvertime} jam</strong> kerja
                HR bisa dipangkas.
              </li>
              <li>
                Biaya revisi payroll akibat salah hitung (cetak ulang slip, koreksi transfer)
                bisa dihilangkan.
              </li>
              <li>
                Risiko denda BPJS <strong>2% per bulan</strong> dari iuran (± {rupiah(bpjsRisk)})
                bila telat bayar.
              </li>
            </ul>
            <p className={styles.savingsNote}>
              Estimasi ilustratif berdasarkan pola beban kerja HR manual; bukan penawaran resmi.
            </p>
          </div>

          <div className={styles.foot}>
            <Link
              href="/berlangganan"
              className="btn btnPrimary"
              title="Coba Humanis gratis 14 hari"
              aria-label="Coba gratis — berlangganan Humanis"
            >
              Coba Gratis
            </Link>
            <p className={styles.footNote}>
              Harga acuan dari company profile; price list resmi sedang dikonfirmasi.
              Per karyawan / bulan. Tanpa biaya implementasi. Uji coba gratis 14 hari.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
