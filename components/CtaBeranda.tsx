import Link from "next/link";
import styles from "./CtaBeranda.module.css";

export default function CtaBeranda() {
  return (
    <section id="mulai" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.card}>
          <div className={styles.wrap}>
            <div className={styles.media}>
              <video
                className={styles.video}
                src="/assets/humanis-ess-preview.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-label="Cuplikan produk Humanis"
              />
            </div>

            <div className={styles.content}>
              <h2 className={styles.headline}>Transformasi HRD Anda Sekarang</h2>
              <p className={styles.subtitle}>
                Employee Self Service paling komplit &mdash; satu aplikasi untuk semua kebutuhan
                karyawan.
              </p>

              <div className={styles.ctaGroup}>
                <Link
                  href="/berlangganan"
                  className={`btn btnPrimary ${styles.primary}`}
                  title="Coba Humanis gratis 14 hari"
                  aria-label="Coba gratis — berlangganan Humanis"
                >
                  Coba Gratis
                </Link>
              </div>

              <p className={styles.guarantee}>14 hari gratis, tanpa biaya implementasi.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
