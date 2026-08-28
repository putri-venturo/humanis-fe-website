import {
  Building2,
  FileSpreadsheet,
  SlidersHorizontal,
  Smartphone,
  MessageCircle,
} from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import styles from "./SetelahBerlangganan.module.css";

const STEPS = [
  {
    icon: Building2,
    title: "Buat Akun Perusahaan",
    desc: "Daftar dengan email perusahaan. Lengkapi data legalitas, jabatan, dan departemen.",
  },
  {
    icon: FileSpreadsheet,
    title: "Import Data Karyawan",
    desc: "Unggah data karyawan massal memakai template master file. Panduan langkah demi langkah tersedia.",
  },
  {
    icon: SlidersHorizontal,
    title: "Atur Jadwal & Komponen Gaji",
    desc: "Susun shift, aturan lembur, dan saldo cuti. Atur tunjangan serta potongan sesuai kebijakan Anda.",
  },
  {
    icon: Smartphone,
    title: "Karyawan Mulai Presensi",
    desc: "Karyawan unduh aplikasi Android atau iOS, aktifkan 1 device, lalu presensi dari HP.",
  },
];

export default function SetelahBerlangganan() {
  return (
    <AnimatedSection id="setelah-berlangganan" className="section section--muted">
      <div className="container">
        <span className="eyebrow">Aktif Langsung</span>
        <h2 className="sectionTitle">Setelah Berlangganan</h2>
        <p className="sectionLead">
          Akses dibuka otomatis sesuai paket. Anda siapkan sistem secara mandiri dengan
          panduan; kami dampingi lewat WhatsApp.
        </p>

        <ol className={styles.steps}>
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <li key={s.title} className={`stagger-item ${styles.step}`}>
                <span className={styles.num}>{i + 1}</span>
                <span className={styles.icon}>
                  <Icon size={22} aria-hidden />
                </span>
                <h3 className={styles.title}>{s.title}</h3>
                <p className={styles.desc}>{s.desc}</p>
              </li>
            );
          })}
        </ol>

        <div className={styles.support}>
          <MessageCircle size={20} aria-hidden className={styles.supportIcon} />
          <p>
            Butuh bantuan? CS Humanis siap di WhatsApp + WA Group support selama berlangganan —
            target respons 1x24 jam.
          </p>
          <a
            href="https://wa.me/6285177547758?text=Halo%20Humanis%2C%20saya%20mau%20tanya%20soal%20berlangganan"
            className="btn btnSecondary"
            target="_blank"
            rel="noopener noreferrer"
            title="Tanya-tanya dulu via WhatsApp"
            aria-label="Tanya-tanya dulu via WhatsApp"
          >
            Tanya-tanya dulu?
          </a>
        </div>
      </div>
    </AnimatedSection>
  );
}
