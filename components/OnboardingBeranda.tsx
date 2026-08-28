import Link from "next/link";
import styles from "./OnboardingBeranda.module.css";

const STEPS = [
  {
    title: "Buat akun perusahaan",
    desc: "Daftar dan atur profil serta legalitas perusahaan Anda.",
  },
  {
    title: "Import data karyawan",
    desc: "Unggah master file pakai template Excel bawaan. Tidak perlu susun ulang.",
  },
  {
    title: "Atur jadwal & komponen gaji",
    desc: "Set shift, cut-off, komponen gaji, BPJS, dan PPh 21.",
  },
  {
    title: "Karyawan download app",
    desc: "Karyawan pasang aplikasi Android/iOS dan mulai presensi mandiri.",
  },
];

export default function OnboardingBeranda() {
  return (
    <section className="section">
      <div className={`container ${styles.wrap}`}>
        <span className="eyebrow">Aktif langsung, tanpa proyek implementasi</span>
        <h2 className="sectionTitle">Aktif Langsung Setelah Bayar</h2>
        <p className="sectionLead">
          Akses terbuka otomatis begitu pembayaran selesai. Setup mandiri dengan template, panduan
          langkah-demi-langkah, dan pendampingan WhatsApp.
        </p>

        <ol className={styles.timeline}>
          {STEPS.map(({ title, desc }, i) => (
            <li key={title} className={`stagger-item ${styles.step}`}>
              <span className={styles.stepNum}>{i + 1}</span>
              <h3 className={styles.stepTitle}>{title}</h3>
              <p className={styles.stepDesc}>{desc}</p>
            </li>
          ))}
        </ol>

        <div className={styles.ctaRow}>
          <Link
            href="/berlangganan"
            className="btn btnPrimary"
            title="Daftar Humanis sekarang"
            aria-label="Daftar sekarang — berlangganan Humanis"
          >
            Daftar Sekarang
          </Link>
        </div>
      </div>
    </section>
  );
}
