import { Percent, HeartPulse, Banknote } from "lucide-react";
import styles from "./ComplianceCard.module.css";

const COMPLIANCE = [
  {
    Icon: Percent,
    title: "Hitung Pajak Otomatis",
    desc: "PPh 21 otomatis sesuai regulasi skema TER terbaru, tanpa repot manual.",
  },
  {
    Icon: HeartPulse,
    title: "BPJS Tersinkronisasi",
    desc: "Perhitungan iuran BPJS Kesehatan & Ketenagakerjaan berjalan otomatis dan akurat.",
  },
  {
    Icon: Banknote,
    title: "Siap Bank Disbursement",
    desc: "Export data gaji ke format bank untuk transfer massal. Ikut aturan ketenagakerjaan Indonesia.",
  },
];

export default function ComplianceCard() {
  return (
    <ul className={styles.grid}>
      {COMPLIANCE.map(({ Icon, title, desc }) => (
        <li key={title} className={styles.item}>
          <Icon size={22} aria-hidden="true" className={styles.icon} />
          <div className={styles.body}>
            <h3 className={styles.itemTitle}>{title}</h3>
            <p className={styles.itemDesc}>{desc}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
