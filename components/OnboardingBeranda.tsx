import Link from "next/link";
import { Building2, FileSpreadsheet, SlidersHorizontal, Smartphone, MessageCircle, Headset } from "lucide-react";
import styles from "./OnboardingBeranda.module.css";

const STEPS = [
  {
    Icon: Building2,
    title: "Buat akun perusahaan",
    desc: "Daftar dan atur profil serta legalitas perusahaan Anda.",
  },
  {
    Icon: FileSpreadsheet,
    title: "Import data karyawan",
    desc: "Unggah master file pakai template Excel bawaan. Tidak perlu susun ulang.",
  },
  {
    Icon: SlidersHorizontal,
    title: "Atur jadwal & komponen gaji",
    desc: "Set shift, cut-off, komponen gaji, BPJS, dan PPh 21.",
  },
  {
    Icon: Smartphone,
    title: "Karyawan download app",
    desc: "Karyawan pasang aplikasi Android/iOS dan mulai presensi mandiri.",
  },
];

const SUPPORT = [
  {
    Icon: MessageCircle,
    title: "Fast Response & WA Group Support",
    desc: "Dipandu pemakaian hingga bisa, dengan full support lewat WhatsApp Group.",
  },
  {
    Icon: Headset,
    title: "Free Unlimited Support",
    desc: "Selama berlangganan, tim kami siap membantu dalam 1×24 jam.",
  },
];

export default function OnboardingBeranda() {
  return (
    <section className="section section--muted">
      <div className="container">
        <span className="eyebrow">Aktif langsung, tanpa proyek implementasi</span>
        <h2 className="sectionTitle">Aktif Langsung Setelah Bayar</h2>
        <p className="sectionLead">
          Akses terbuka otomatis begitu pembayaran selesai. Setup mandiri dengan template, panduan
          langkah-demi-langkah, dan pendampingan WhatsApp.
        </p>

        <ol className={styles.timeline}>
          {STEPS.map(({ Icon, title, desc }, i) => (
            <li key={title} className={`stagger-item ${styles.step}`}>
              <span className={styles.stepNum}>{i + 1}</span>
              <Icon size={26} aria-hidden="true" className={styles.stepIcon} />
              <h3 className={styles.stepTitle}>{title}</h3>
              <p className={styles.stepDesc}>{desc}</p>
            </li>
          ))}
        </ol>

        <div className={styles.support}>
          {SUPPORT.map(({ Icon, title, desc }) => (
            <div key={title} className={`stagger-item ${styles.supportCard}`}>
              <span className={styles.supportIconWrap}>
                <Icon size={22} aria-hidden="true" className={styles.supportIcon} />
              </span>
              <div>
                <h3 className={styles.supportTitle}>{title}</h3>
                <p className={styles.supportDesc}>{desc}</p>
              </div>
            </div>
          ))}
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
          <span className="microcopy">14 hari, tanpa biaya implementasi</span>
        </div>
      </div>
    </section>
  );
}
