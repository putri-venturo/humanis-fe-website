import Link from "next/link";
import SectionNavy from "./SectionNavy";
import styles from "./CtaBeranda.module.css";

export default function CtaBeranda() {
  return (
    <SectionNavy id="mulai">
      <div className={`container ${styles.wrap}`}>
        <span className="eyebrow eyebrow--onDark">Transformasi HRD Anda Sekarang</span>
        <h2 className={styles.headline}>Transformasi HRD Anda Sekarang</h2>
        <p className={styles.fomo}>
          Mulai sebelum siklus gajian berikutnya &mdash; jangan ulang rekap manual bulan depan.
        </p>
        <p className={styles.sub}>
          Seperti 100+ perusahaan lainnya, siap membantu sistem HR Anda tanpa drama.
        </p>

        <div className={styles.ctaGroup}>
          <Link
            href="/berlangganan"
            className={`btn btnOnDark ${styles.primary}`}
            title="Coba Humanis gratis 14 hari"
            aria-label="Coba gratis — berlangganan Humanis"
          >
            Coba Gratis
          </Link>
          <Link
            href="/harga"
            className="btn btnSecondaryOnDark"
            title="Lihat harga software HRIS Humanis"
            aria-label="Lihat halaman Harga"
          >
            Lihat Harga
          </Link>
        </div>

        <p className={styles.guarantee}>14 hari gratis, tanpa biaya implementasi.</p>
      </div>
    </SectionNavy>
  );
}
