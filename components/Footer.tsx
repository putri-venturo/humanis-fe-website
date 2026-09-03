import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail, Camera, Briefcase, Play, Music2 } from "lucide-react";
import styles from "./Footer.module.css";

const SOCIALS = [
  {
    label: "Instagram Humanis",
    href: "https://www.instagram.com/id.humanis/",
    Icon: Camera,
  },
  {
    label: "TikTok Humanis",
    href: "https://www.tiktok.com/@humanis.id",
    Icon: Music2,
  },
  {
    label: "LinkedIn Humanis",
    href: "https://www.linkedin.com/company/humanis-hris/",
    Icon: Briefcase,
  },
  {
    label: "YouTube Humanis",
    href: "https://www.youtube.com/@humanis-hrsoftware",
    Icon: Play,
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brandCol}>
          <span className={styles.logoChip}>
            <Image
              src="/assets/logo-humanis-white.png"
              alt="Humanis HRIS"
              title="Humanis — Kelola HR Lebih Praktis"
              width={181}
              height={32}
              className={styles.logo}
            />
          </span>
          <p className={styles.blurb}>
            Humanis adalah software HRIS all-in-one buatan Indonesia: database karyawan, absensi
            anti-manipulasi, payroll patuh regulasi, ESS, rekrutmen, dan employee survey dalam satu
            sistem. Dipercaya 100+ perusahaan.
          </p>
          <div className={styles.socials}>
            {SOCIALS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                title={label}
                aria-label={label}
              >
                <Icon size={20} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className={styles.col}>
          <h2 className={styles.colTitle}>Kontak</h2>
          <ul className={styles.contactList}>
            <li>
              <MapPin size={18} aria-hidden="true" className={styles.contactIcon} />
              <span>
                Research &amp; Development Office — Jl. Rinjani No. 26, Oro Oro Dowo, Kec. Klojen, Kota
                Malang, Jawa Timur
              </span>
            </li>
            <li>
              <Phone size={18} aria-hidden="true" className={styles.contactIcon} />
              <a
                href="https://wa.me/6285177547758"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactLink}
                title="Hubungi Humanis via WhatsApp"
                aria-label="Hubungi Humanis via WhatsApp di +62 851-7754-7758"
              >
                +62 851-7754-7758
              </a>
            </li>
            <li>
              <Mail size={18} aria-hidden="true" className={styles.contactIcon} />
              <a
                href="mailto:hello@humanis.id"
                className={styles.contactLink}
                title="Email Humanis"
                aria-label="Kirim email ke hello@humanis.id"
              >
                hello@humanis.id
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.col}>
          <h2 className={styles.colTitle}>Perusahaan</h2>
          <ul className={styles.linkList}>
            <li>
              <Link
                href="/fitur"
                className={styles.footLink}
                title="Fitur software HRIS Humanis"
                aria-label="Buka halaman Fitur"
              >
                Fitur
              </Link>
            </li>
            <li>
              <Link
                href="/harga"
                className={styles.footLink}
                title="Harga software HRIS Humanis"
                aria-label="Buka halaman Harga"
              >
                Harga
              </Link>
            </li>
            <li>
              <Link
                href="/berlangganan"
                className={styles.footLink}
                title="Berlangganan Humanis"
                aria-label="Buka halaman Berlangganan"
              >
                Berlangganan
              </Link>
            </li>
            <li>
              <Link
                href="/syarat-ketentuan"
                className={styles.footLink}
                title="Syarat & Ketentuan layanan Humanis"
                aria-label="Buka halaman Syarat dan Ketentuan"
              >
                Syarat &amp; Ketentuan
              </Link>
            </li>
            <li>
              <Link
                href="/kebijakan-privasi"
                className={styles.footLink}
                title="Kebijakan Privasi Humanis"
                aria-label="Buka halaman Kebijakan Privasi"
              >
                Kebijakan Privasi
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className={`container ${styles.bottomBar}`}>
        <p>&copy; {new Date().getFullYear()} Humanis · PT. Powerman Indonesia.</p>
        <p>Semua hak dilindungi.</p>
        <p>Kelola HR Lebih Praktis, Tanpa Drama.</p>
      </div>
    </footer>
  );
}
