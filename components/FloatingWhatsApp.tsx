"use client";

import Image from "next/image";
import styles from "./FloatingWhatsApp.module.css";

const WA_HREF =
  "https://wa.me/6285177547758?text=Halo%20Humanis%2C%20saya%20mau%20tanya-tanya%20dulu";

export default function FloatingWhatsApp() {
  return (
    <a
      href={WA_HREF}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.pill}
      title="Tanya-tanya dulu lewat WhatsApp"
      aria-label="Tanya-tanya dulu lewat WhatsApp Humanis"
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
      <span className={styles.label}>Tanya-tanya dulu?</span>
    </a>
  );
}
