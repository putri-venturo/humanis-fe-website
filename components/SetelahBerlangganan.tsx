import AnimatedSection from "./AnimatedSection";
import styles from "./SetelahBerlangganan.module.css";

const STEPS = [
  {
    title: "Buat Akun Perusahaan",
    desc: "Daftar dengan email perusahaan. Lengkapi data legalitas, jabatan, dan departemen.",
  },
  {
    title: "Import Data Karyawan",
    desc: "Unggah data karyawan massal memakai template master file. Panduan langkah demi langkah tersedia.",
  },
  {
    title: "Atur Jadwal & Komponen Gaji",
    desc: "Susun shift, aturan lembur, dan saldo cuti. Atur tunjangan serta potongan sesuai kebijakan Anda.",
  },
  {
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
          {STEPS.map((s, i) => (
            <li key={s.title} className={`stagger-item ${styles.step}`}>
              <span className={styles.num}>{i + 1}</span>
              <h3 className={styles.title}>{s.title}</h3>
              <p className={styles.desc}>{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </AnimatedSection>
  );
}
