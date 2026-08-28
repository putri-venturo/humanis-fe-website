"use client";

import styles from "./FiturSubNav.module.css";

const LINKS = [
  { href: "#database-karyawan", label: "Database Karyawan" },
  { href: "#absensi", label: "Absensi" },
  { href: "#payroll", label: "Payroll" },
  { href: "#ess", label: "ESS" },
  { href: "#recruitment", label: "Recruitment" },
  { href: "#employee-survey", label: "Employee Survey" },
];

export default function FiturSubNav() {
  return (
    <nav className={styles.nav} aria-label="Navigasi modul fitur">
      <div className={`container ${styles.inner}`}>
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} className={styles.chip} title={`Ke bagian ${l.label}`}>
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
