"use client";

import Image from "next/image";
import styles from "./FloatingWhatsApp.module.css";

const WA_HREF =
  "https://wa.me/6285177547758?text=Halo%20Humanis%2C%20saya%20mau%20konsultasi%20dulu";

export default function FloatingWhatsApp() {
  return (
    <a
      href={WA_HREF}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.pill}
      title="Hubungi Kami lewat WhatsApp — konsultasi 100% gratis"
      aria-label="Hubungi Kami lewat WhatsApp Humanis — konsultasi 100% gratis"
    >
      <span className={styles.iconWrap}>
        <Image
          src="/assets/icon-whatsapp.png"
          alt="Chat WhatsApp Humanis"
          title="Chat WhatsApp Humanis"
          width={28}
          height={28}
          className={styles.icon}
        />
      </span>
      <span className={styles.label}>
        <strong className={styles.labelTitle}>Hubungi Kami</strong>
        <span className={styles.labelSub}>Konsultasi 100% Gratis!</span>
      </span>
    </a>
  );
}
