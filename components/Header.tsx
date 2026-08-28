"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import styles from "./Header.module.css";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Fitur", href: "/fitur" },
  { label: "Harga", href: "/harga" },
  { label: "Testimoni", href: "/#testimoni" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`container ${styles.bar}`}>
        <Link href="/" className={styles.logoLink} title="Humanis HRIS All-in-One" aria-label="Humanis — beranda">
          <Image
            src="/assets/logo-humanis-primary.png"
            alt="Humanis — software HRIS Indonesia"
            title="Humanis HRIS All-in-One"
            width={181}
            height={32}
            className={styles.logo}
            priority
          />
        </Link>

        <nav className={styles.navDesktop} aria-label="Navigasi utama">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={styles.navLink}
              title={`Buka halaman ${l.label}`}
              aria-label={`Buka halaman ${l.label}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link
            href="/berlangganan"
            className={`btn btnPrimary ${styles.ctaBtn}`}
            title="Coba Humanis gratis 14 hari"
            aria-label="Coba gratis — berlangganan Humanis"
          >
            Coba Gratis
          </Link>
          <button
            type="button"
            className={styles.burger}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            aria-controls="mobile-drawer"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-drawer"
        className={`${styles.drawer} ${open ? styles.drawerOpen : ""}`}
        hidden={!open}
      >
        <nav className={styles.drawerNav} aria-label="Navigasi seluler">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={styles.drawerLink}
              title={`Buka halaman ${l.label}`}
              aria-label={`Buka halaman ${l.label}`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/berlangganan"
            className={`btn btnPrimary ${styles.drawerCta}`}
            title="Coba Humanis gratis 14 hari"
            aria-label="Coba gratis — berlangganan Humanis"
          >
            Coba Gratis
          </Link>
        </nav>
      </div>
    </header>
  );
}
