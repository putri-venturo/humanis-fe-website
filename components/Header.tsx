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
  { label: "Panduan", href: "/panduan" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [testimoniInView, setTestimoniInView] = useState(false);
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

  // Scrollspy: highlight "Testimoni" when the #testimoni section is on screen (beranda only)
  useEffect(() => {
    if (pathname !== "/") {
      setTestimoniInView(false);
      return;
    }
    const el = document.getElementById("testimoni");
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setTestimoniInView(entry.isIntersecting),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/#testimoni") return pathname === "/" && testimoniInView;
    if (href === "/") return pathname === "/" && !testimoniInView;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={`${styles.header} ${scrolled ? styles.scrolled : ""} ${open ? styles.headerOpen : ""}`}
      >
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
          {NAV_LINKS.map((l) => {
            const active = isActive(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
                title={`Buka halaman ${l.label}`}
                aria-label={`Buka halaman ${l.label}`}
                aria-current={active ? "page" : undefined}
              >
                {l.label}
              </Link>
            );
          })}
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
      </header>

      <div
        id="mobile-drawer"
        className={`${styles.drawer} ${open ? styles.drawerOpen : ""}`}
        hidden={!open}
      >
        <nav className={styles.drawerNav} aria-label="Navigasi seluler">
          {NAV_LINKS.map((l) => {
            const active = isActive(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`${styles.drawerLink} ${active ? styles.drawerLinkActive : ""}`}
                title={`Buka halaman ${l.label}`}
                aria-label={`Buka halaman ${l.label}`}
                aria-current={active ? "page" : undefined}
              >
                {l.label}
              </Link>
            );
          })}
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
    </>
  );
}
