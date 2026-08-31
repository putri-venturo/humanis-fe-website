"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import styles from "./Faq.module.css";

export type QA = { q: string; a: string };

type Props = {
  id?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  items: QA[];
};

export default function Faq({ id, eyebrow, title, subtitle, centered, items }: Props) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id={id} className="section section--muted">
      <div className={`container ${styles.wrap}`}>
        <div className={`${styles.head} ${centered ? styles.headCentered : ""}`}>
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          <h2 className="sectionTitle">{title}</h2>
          {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
        </div>

        <div className={styles.list}>
          {items.map((it, i) => {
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
                  aria-controls={`faq-${id ?? "x"}-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  title={it.q}
                >
                  <span className={styles.qText}>{it.q}</span>
                  <ChevronDown className={styles.chev} size={20} aria-hidden />
                </button>
                <div
                  id={`faq-${id ?? "x"}-${i}`}
                  className={styles.a}
                  hidden={!isOpen}
                >
                  <p>{it.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
