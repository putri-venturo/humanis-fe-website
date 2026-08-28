import { Quote } from "lucide-react";
import styles from "./SocialProofBeranda.module.css";

export default function SocialProofBeranda() {
  return (
    <section id="testimoni" className="section section--muted">
      <div className={`container ${styles.centered}`}>
        <span className="eyebrow">Testimoni</span>
        <h2 className="sectionTitle">Companies That Trust Our Work</h2>

        <div className={styles.testimonials}>
          <blockquote className={`${styles.quote} ${styles.quoteFilled}`}>
            <Quote size={26} aria-hidden="true" className={styles.quoteMark} />
            <p className={styles.quotePlaceholder}>Kutipan lengkap menyusul</p>
            <footer className={styles.quoteMeta}>
              <span className={styles.quoteName}>Tjhia Hasan</span>
              <span className={styles.quoteRole}>Director, PT. Keystone Indonesia</span>
            </footer>
          </blockquote>
          {[0, 1].map((i) => (
            <blockquote key={i} className={styles.quote} aria-hidden="true">
              <Quote size={26} className={styles.quoteMark} />
              <p className={styles.quotePlaceholder}>Testimoni klien menyusul</p>
              <footer className={styles.quoteMeta}>
                <span className={styles.quoteAvatar} />
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
