"use client";

import { useRef, useState } from "react";
import {
  Database,
  Activity,
  Building2,
  ShieldCheck,
  Settings,
  Folder,
  Megaphone,
  FileText,
  Smartphone,
  MapPin,
  CalendarClock,
  CalendarDays,
  Repeat,
  Plane,
  Clock,
  FileSpreadsheet,
  Calculator,
  Coins,
  Percent,
  HeartPulse,
  Banknote,
  Receipt,
  HandCoins,
  Send,
  CheckCheck,
  Wallet,
  LayoutGrid,
  Languages,
  Newspaper,
  ListChecks,
  Code,
  Kanban,
  Mail,
  UserPlus,
  Bookmark,
  SlidersHorizontal,
  Share2,
  EyeOff,
  LayoutTemplate,
  BarChart3,
  Download,
  type LucideIcon,
} from "lucide-react";
import navStyles from "./FiturSubNav.module.css";
import styles from "./ModulFitur.module.css";

type Feature = { title: string; desc: string; icon: LucideIcon };
type Module = {
  id: string;
  n: number;
  navLabel: string;
  title: string;
  valueProp: string;
  features: Feature[];
};

const MODULES: Module[] = [
  {
    id: "database-karyawan",
    n: 1,
    navLabel: "Database Karyawan",
    title: "Database Karyawan Terpusat",
    valueProp:
      "Semua data karyawan dan seluruh cabang dalam satu standar. Kontrol cabang terpusat, approval lintas perusahaan, dan hak akses sesuai peran menjaga data tetap rapi dan aman.",
    features: [
      { title: "Data Terpusat", desc: "Profil, KTP, KK, ijazah, sertifikat, riwayat karier, dan pelatihan dalam satu arsip.", icon: Database },
      { title: "Monitoring Real-Time", desc: "Pantau komponen gaji, kehadiran, lembur, dan cuti tanpa olah data manual.", icon: Activity },
      { title: "Multi-Cabang Tanpa Batas", desc: "Kontrol cabang terpusat dan approval lintas perusahaan meski beda entitas.", icon: Building2 },
      { title: "Hak Akses RBAC", desc: "Atur hak akses pengguna berdasarkan tugas dan tanggung jawab masing-masing.", icon: ShieldCheck },
      { title: "Pengaturan Perusahaan", desc: "Legalitas, hari libur, setting BPJS dan PPh 21, jabatan, aturan 1 device 1 karyawan.", icon: Settings },
      { title: "File & Inventaris", desc: "Dokumen dan inventaris karyawan lengkap dengan garis persetujuan.", icon: Folder },
      { title: "Memo, Saran & Masukan", desc: "Broadcast memo dengan tracking dibaca; kanal saran teridentifikasi atau anonim.", icon: Megaphone },
      { title: "Laporan & Multi Language", desc: "Laporan database, resign, mutasi, pelatihan. Sistem siap bahasa Indonesia dan Inggris.", icon: FileText },
    ],
  },
  {
    id: "absensi",
    n: 2,
    navLabel: "Absensi",
    title: "Absensi Anti Fake GPS",
    valueProp:
      "Absensi akurat, efisien, dan anti manipulasi: GPS location tracking, face detection, dan aturan 1 device 1 karyawan mengunci setiap presensi dari titip absen dan fake GPS. Kini presensi cukup dari HP masing-masing karyawan dan otomatis tercatat ke sistem payroll.",
    features: [
      { title: "Check Clock Mobile", desc: "Presensi dari HP untuk WFH dan multi-lokasi, dengan aturan absensi khusus per divisi.", icon: Smartphone },
      { title: "Anti Manipulasi Berlapis", desc: "GPS tracking, face detection, dan 1 device 1 karyawan mencegah titip absen dan fake GPS.", icon: MapPin },
      { title: "Cut-off Custom", desc: "Tanggal cut-off fleksibel dan persetujuan anulir absen sesuai alur perusahaan.", icon: CalendarClock },
      { title: "Jadwal Flat & Shift", desc: "Dari jadwal flat sampai shift kompleks, shift otomatis, dan manajemen libur.", icon: CalendarDays },
      { title: "Tukar Shift Online", desc: "Karyawan tukar shift mandiri dengan approval otomatis, tanpa kertas.", icon: Repeat },
      { title: "Izin & Cuti Otomatis", desc: "Saldo cuti terhitung otomatis, cuti bersama terintegrasi, approval berjenjang.", icon: Plane },
      { title: "Lembur Upah Otomatis", desc: "Upah lembur mengikuti aturan pemerintah atau perusahaan, jam dari pengajuan.", icon: Clock },
      { title: "Laporan Kehadiran", desc: "Laporan jadwal, kehadiran, lembur, dan saldo cuti, export Excel.", icon: FileSpreadsheet },
    ],
  },
  {
    id: "payroll",
    n: 3,
    navLabel: "Payroll",
    title: "Payroll Terintegrasi Presensi",
    valueProp:
      "Menghubungkan data presensi dan karyawan langsung ke penggajian — hemat waktu, akurat, dan bebas stress. Smart Payroll menghitung gaji dari satu sumber data yang sama sepanjang bulan, tanpa rumus manual.",
    features: [
      { title: "Smart Payroll", desc: "Perhitungan gaji akurat dan cepat karena terintegrasi database karyawan dan presensi.", icon: Calculator },
      { title: "Komponen Gaji Lengkap", desc: "Tunjangan, bonus, dan THR terhitung otomatis; fleksibel per jam, harian, atau bulanan.", icon: Coins },
      { title: "PPh 21 TER Otomatis", desc: "Pajak dihitung sesuai regulasi TER terbaru, tanpa repot manual.", icon: Percent },
      { title: "BPJS Tersinkronisasi", desc: "Iuran BPJS Kesehatan dan Ketenagakerjaan berjalan otomatis dan akurat.", icon: HeartPulse },
      { title: "Bank Disbursement", desc: "Export ke format bank untuk transfer gaji massal sekali proses.", icon: Banknote },
      { title: "Slip Gaji Digital", desc: "Karyawan mengakses slip gaji secara cepat dan aman, tanpa cetak.", icon: Receipt },
      { title: "Pinjaman & Reimbursement", desc: "Rekap pinjaman dan sisa; banyak nota reimbursement sekali ajukan.", icon: HandCoins },
      { title: "Laporan Penggajian", desc: "Rekap gaji, tunjangan, potongan, pajak per periode, plus laporan PPh dan BPJS.", icon: FileText },
    ],
  },
  {
    id: "ess",
    n: 4,
    navLabel: "ESS",
    title: "Employee Self Service Terkomplit",
    valueProp:
      "Semua pengajuan karyawan ter-update secara real-time dengan HR system yang terintegrasi. Izin, cuti, reimbursement, lembur, bahkan pinjaman diurus sendiri oleh karyawan dari HP.",
    features: [
      { title: "Pengajuan Mandiri Real-Time", desc: "Izin, cuti, reimbursement, lembur, dan pinjaman diajukan sendiri, langsung ter-update.", icon: Send },
      { title: "Approval Instan Bertingkat", desc: "Persetujuan instan, bisa berjenjang dan lintas perusahaan.", icon: CheckCheck },
      { title: "Akses Payroll dari HP", desc: "Slip gaji, rekap kehadiran, teammates, memo, dan pengumuman dalam genggaman.", icon: Wallet },
      { title: "Android, iOS & Web", desc: "Tersedia di tiga platform agar karyawan lapangan pun ikut memakai.", icon: LayoutGrid },
      { title: "Dua Bahasa", desc: "Sistem siap digunakan dalam bahasa Indonesia maupun Inggris.", icon: Languages },
      { title: "Memo Tracking Baca", desc: "Broadcast pengumuman dan lihat siapa yang sudah membaca.", icon: Megaphone },
    ],
  },
  {
    id: "recruitment",
    n: 5,
    navLabel: "Recruitment",
    title: "Rekrutmen Dalam Satu Aplikasi",
    valueProp:
      "Posting lowongan, terima lamaran, seleksi kandidat, dan jadwalkan wawancara langsung dari aplikasi. Hemat waktu, minim kesalahan, dan pastikan setiap posisi terisi oleh kandidat terbaik dengan proses yang transparan dan efisien.",
    features: [
      { title: "Posting Lowongan", desc: "Publikasikan lowongan dan kumpulkan pelamar dari satu dasbor.", icon: Newspaper },
      { title: "Custom Form Screening", desc: "Rancang form seleksi sesuai kebutuhan tiap posisi.", icon: ListChecks },
      { title: "Embed Form ke Website", desc: "Tanam form lamaran ke website perusahaan untuk kumpulkan CV langsung.", icon: Code },
      { title: "Tahapan Seleksi Jelas", desc: "Alur shortlisted, proses, interviewed, sampai hired dalam satu papan.", icon: Kanban },
      { title: "Email Otomatis Per Tahap", desc: "Kandidat menerima notifikasi otomatis di setiap perubahan tahap.", icon: Mail },
      { title: "Auto Masuk Sistem", desc: "Kandidat yang diterima otomatis menjadi data karyawan baru.", icon: UserPlus },
      { title: "Bookmark Candidate", desc: "Tandai kandidat potensial dan atur approval line rekrutmen.", icon: Bookmark },
    ],
  },
  {
    id: "employee-survey",
    n: 6,
    navLabel: "Employee Survey",
    title: "Employee Survey & Insight",
    valueProp:
      "Dapatkan insight yang akurat, real-time, dan siap dipakai untuk keputusan strategis. Meningkatkan engagement, mengurangi turnover.",
    features: [
      { title: "Desain Pertanyaan Skala", desc: "Susun pertanyaan berbagai tipe, termasuk skala, sesuai tujuan survei.", icon: SlidersHorizontal },
      { title: "Penjadwalan Otomatis", desc: "Atur jadwal kirim survei berkala tanpa pengingat manual.", icon: CalendarClock },
      { title: "Multi-Channel", desc: "Kirim lewat WhatsApp, email, atau tautan langsung.", icon: Share2 },
      { title: "Anonimitas Responden", desc: "Jamin kerahasiaan responden agar jawaban lebih jujur.", icon: EyeOff },
      { title: "Template Siap Pakai", desc: "Mulai cepat dengan template survei yang sudah tersedia.", icon: LayoutTemplate },
      { title: "Hasil Real-Time", desc: "Pantau hasil masuk secara langsung dengan analisis dan grafik.", icon: BarChart3 },
      { title: "Export & Riwayat", desc: "Export ke Excel, PDF, atau CSV; bandingkan hasil antar-periode.", icon: Download },
    ],
  },
];

export default function ModulFitur() {
  const [activeId, setActiveId] = useState<string>(MODULES[0].id);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const active = MODULES.find((m) => m.id === activeId) ?? MODULES[0];

  const onTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const dir = e.key === "ArrowRight" ? 1 : -1;
    const next = MODULES[(idx + dir + MODULES.length) % MODULES.length];
    setActiveId(next.id);
    tabRefs.current[next.id]?.focus();
  };

  return (
    <>
      <nav className={navStyles.nav} aria-label="Navigasi modul fitur">
        <div className={`container ${navStyles.inner}`} role="tablist" aria-label="Modul fitur">
          {MODULES.map((m, idx) => {
            const isActive = m.id === activeId;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                id={`tab-${m.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${m.id}`}
                tabIndex={isActive ? 0 : -1}
                ref={(el) => {
                  tabRefs.current[m.id] = el;
                }}
                className={`${navStyles.chip} ${isActive ? navStyles.chipActive : ""}`}
                onClick={() => setActiveId(m.id)}
                onKeyDown={(e) => onTabKeyDown(e, idx)}
                title={`Lihat fitur ${m.navLabel}`}
              >
                {m.navLabel}
              </button>
            );
          })}
        </div>
      </nav>

      <section
        className="section"
        id={`panel-${active.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${active.id}`}
      >
        <div className="container">
          <h2 className="sectionTitle">{active.title}</h2>
          <p className={styles.valueProp}>{active.valueProp}</p>

          <div className={styles.body}>
            <ul className={styles.features}>
              {active.features.map((f) => {
                const Icon = f.icon;
                return (
                  <li key={f.title} className={styles.feature}>
                    <span className={styles.featIcon}>
                      <Icon size={20} aria-hidden />
                    </span>
                    <div>
                      <h3 className={styles.featTitle}>{f.title}</h3>
                      <p className={styles.featDesc}>{f.desc}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
