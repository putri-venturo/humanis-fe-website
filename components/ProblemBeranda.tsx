import { FileWarning, MapPinOff, Repeat, TimerOff, Calculator } from "lucide-react";
import AmbientIcon from "./AmbientIcon";
import styles from "./ProblemBeranda.module.css";

const ITEMS = [
  {
    Icon: FileWarning,
    title: "Data tercecer di banyak Excel",
    desc: "Rekap akhir bulan jadi chaos. Lembur terlewat, potongan absen tak masuk payroll.",
  },
  {
    Icon: MapPinOff,
    title: "Absensi antri & rawan manipulasi",
    desc: "Titip absen dan fake GPS bikin data jam kerja tak bisa dipertanggungjawabkan saat audit. Gaji dan lembur dihitung dari angka yang diragukan.",
  },
  {
    Icon: Repeat,
    title: "HR sibuk urusan administratif",
    desc: "Waktu habis untuk rekap dan approval kertas. Retensi dan pengembangan SDM terbengkalai.",
  },
  {
    Icon: TimerOff,
    title: "Laporan HR tidak real-time",
    desc: "Direksi minta angka headcount dan biaya lembur mendadak. HR harus olah Excel semalaman dulu.",
  },
  {
    Icon: Calculator,
    title: "Payroll telat & salah hitung",
    desc: "Satu error rumus merusak gaji sebulan. Revisi slip menghancurkan kepercayaan karyawan pada HR.",
  },
];

export default function ProblemBeranda() {
  return (
    <section className="section section--muted">
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.intro}>
            <span className="eyebrow">Sebelum Pakai Humanis</span>
            <h2 className="sectionTitle">Administrasi Karyawan Masih Jadi Masalah?</h2>
            <p className="sectionLead">
              Lima hambatan yang bikin HR lembur tiap akhir bulan &mdash; dan apa ruginya bila
              dibiarkan.
            </p>
          </div>

          <ul className={styles.list}>
            {ITEMS.map(({ Icon, title, desc }) => (
              <li key={title} className={`stagger-item ${styles.item}`}>
                <span className={styles.iconWrap}>
                  <AmbientIcon>
                    <Icon size={24} aria-hidden="true" className={styles.icon} />
                  </AmbientIcon>
                </span>
                <div className={styles.text}>
                  <h3 className={styles.cardTitle}>{title}</h3>
                  <p className={styles.cardDesc}>{desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className={styles.closing}>Semua ini selesai dalam satu sistem. Lihat caranya di bawah.</p>
      </div>
    </section>
  );
}
