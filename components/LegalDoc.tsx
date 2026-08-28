"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, MessageCircle } from "lucide-react";
import styles from "./LegalDoc.module.css";

export type LegalClause = { heading: string; body: string[] };

export type LegalDocProps = {
  eyebrow: string;
  title: string;
  intro: string;
  updated: string;
  quickPoints: string[];
  clauses: LegalClause[];
  ctaHeadline: string;
  ctaSub: string;
  ctaGuarantee: string;
};

export default function LegalDoc({
  eyebrow,
  title,
  intro,
  updated,
  quickPoints,
  clauses,
  ctaHeadline,
  ctaSub,
  ctaGuarantee,
}: LegalDocProps) {
  const [open, setOpen] = useState<number | null>(0);
  const wa =
    "https://wa.me/6285177547758?text=Halo%20Humanis%2C%20saya%20mau%20tanya%20soal%20ketentuan%20layanan";

  return (
    <>
      <section className={`section ${styles.head}`}>
        <div className={`container ${styles.headInner}`}>
          <span className="eyebrow">{eyebrow}</span>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.updated}>Terakhir diperbarui: {updated}</p>
          <p className={styles.intro}>{intro}</p>
          <ul className={styles.quick}>
            {quickPoints.map((p, i) => (
              <li key={i} className={styles.quickItem}>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`section section--muted ${styles.body}`}>
        <div className={`container ${styles.bodyInner}`}>
          <h2 className={styles.bodyTitle}>Rincian Lengkap</h2>
          <div className={styles.accordion}>
            {clauses.map((c, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={i}
                  className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`}
                >
                  <button
                    type="button"
                    className={styles.q}
                    aria-expanded={isOpen}
                    aria-controls={`clause-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    title={c.heading}
                  >
                    <span className={styles.qNum}>{i + 1}</span>
                    <span className={styles.qText}>{c.heading}</span>
                    <ChevronDown className={styles.chev} size={20} aria-hidden />
                  </button>
                  <div
                    id={`clause-${i}`}
                    className={styles.a}
                    hidden={!isOpen}
                  >
                    {c.body.map((para, j) => (
                      <p key={j}>{para}</p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className={`section ${styles.cta}`}>
        <div className={`container ${styles.ctaInner}`}>
          <h2 className={styles.ctaHeadline}>{ctaHeadline}</h2>
          <p className={styles.ctaSub}>{ctaSub}</p>
          <div className={styles.ctaRow}>
            <a
              href={wa}
              className={`btn btnPrimary`}
              target="_blank"
              rel="noopener noreferrer"
              title="Chat tim Humanis via WhatsApp"
              aria-label="Chat tim Humanis via WhatsApp"
            >
              <MessageCircle size={18} aria-hidden /> Chat WhatsApp
            </a>
            <Link
              href="/berlangganan"
              className="btn btnSecondary"
              title="Mulai uji coba gratis Humanis"
              aria-label="Ke halaman Berlangganan"
            >
              Coba Gratis
            </Link>
          </div>
          <p className={styles.ctaGuarantee}>{ctaGuarantee}</p>
        </div>
      </section>
    </>
  );
}
