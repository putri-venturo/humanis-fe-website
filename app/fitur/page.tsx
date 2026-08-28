import type { Metadata } from "next";
import InnerHero from "@/components/InnerHero";
import FiturSubNav from "@/components/FiturSubNav";
import ModulFitur from "@/components/ModulFitur";
import Faq from "@/components/Faq";
import CtaNavy from "@/components/CtaNavy";

export const metadata: Metadata = {
  title: { absolute: "Fitur HRIS: Aplikasi Absensi Anti Fake GPS & Payroll" },
  description:
    "Jelajahi 6 modul Humanis: absensi face detection anti titip absen, payroll terintegrasi presensi, HRIS multi cabang, slip gaji digital, dan recruitment.",
  alternates: { canonical: "/fitur" },
  openGraph: {
    type: "website",
    url: "https://humanis.id/fitur",
    title: "Fitur HRIS: Aplikasi Absensi Anti Fake GPS & Payroll",
    description:
      "Enam modul Humanis dalam satu data: absensi anti fake GPS, payroll PPh 21 TER, ESS, multi-cabang, recruitment, employee survey.",
  },
  robots: { index: true, follow: true },
};

const FEATURE_LIST = [
  "Database karyawan terpusat",
  "Multi-perusahaan / multi-cabang tanpa batas",
  "Hak akses berbasis peran (RBAC)",
  "Memo dengan tracking sudah dibaca",
  "Absensi mobile GPS + face detection",
  "Aturan 1 device 1 karyawan (anti titip absen)",
  "Cut-off custom & approval anulir absen",
  "Jadwal kerja shift & tukar shift online",
  "Izin & cuti dengan saldo otomatis",
  "Lembur dengan upah otomatis",
  "Smart Payroll terintegrasi presensi",
  "PPh 21 skema TER otomatis",
  "BPJS Kesehatan & Ketenagakerjaan tersinkronisasi",
  "Bank Disbursement",
  "Slip gaji digital",
  "Pinjaman & reimbursement online",
  "Employee Self Service Android, iOS, web",
  "Dua bahasa (Indonesia & Inggris)",
  "Recruitment: posting lowongan sampai hired",
  "Employee Survey multi-channel dengan hasil real-time",
];

const FAQ = [
  {
    q: "Apakah Humanis termasuk aplikasi absensi anti fake GPS?",
    a: "Ya. Setiap presensi dikunci oleh GPS location tracking, face detection, dan aturan 1 device 1 karyawan, sehingga titip absen dan fake GPS tidak bisa dilakukan. Anulir absen dan lupa absen wajib lewat approval berjenjang yang tercatat.",
  },
  {
    q: "Apakah payroll sudah mengikuti PPh 21 skema TER dan BPJS otomatis?",
    a: "Ya. Modul Payroll terintegrasi presensi menghitung PPh 21 sesuai regulasi TER yang berlaku sejak 1 Januari 2024 dan menyinkronkan iuran BPJS Kesehatan serta Ketenagakerjaan secara otomatis, lengkap dengan export Bank Disbursement. Sistem diperbarui mengikuti perubahan regulasi.",
  },
  {
    q: "Kami punya beberapa cabang atau PT. Apakah Humanis HRIS multi cabang dalam satu akun?",
    a: "Bisa. Fitur Multi-Perusahaan atau Multi-Cabang tanpa batas memberi kontrol cabang terpusat, approval lintas perusahaan, standar data seragam, dan laporan gabungan untuk manajemen.",
  },
  {
    q: "Fitur apa saja yang tersedia di aplikasi mobile untuk karyawan?",
    a: "Lewat Employee Self Service di Android, iOS, dan web, karyawan bisa presensi, mengajukan cuti, izin, lembur, reimbursement, tukar shift, dan pinjaman, serta membuka slip gaji digital, rekap kehadiran, memo, dan pengumuman. Tersedia bahasa Indonesia dan Inggris.",
  },
  {
    q: "Bisakah kami mulai dari modul absensi dulu, baru menambah payroll nanti?",
    a: "Bisa. Paket Presensi tersedia terpisah dan dapat ditingkatkan ke paket Presensi & Payroll kapan saja secara mandiri, tanpa biaya implementasi.",
  },
  {
    q: "Seberapa aman data payroll dan siapa saja yang bisa mengaksesnya?",
    a: "Akses diatur berbasis peran (RBAC) dengan jalur approval khusus payroll, dan perusahaan tetap memegang kendali penuh atas datanya sendiri — berbeda dari outsourcing yang menyerahkan data gaji ke pihak ketiga.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "Humanis",
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Human Resource Information System",
      operatingSystem: "Android, iOS, Web",
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "IDR",
        lowPrice: "10000",
        highPrice: "30000",
        url: "https://humanis.id/harga",
      },
      featureList: FEATURE_LIST,
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Beranda", item: "https://humanis.id/" },
        { "@type": "ListItem", position: 2, name: "Fitur", item: "https://humanis.id/fitur" },
      ],
    },
  ],
};

export default function FiturPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <InnerHero
        crumb="Fitur"
        eyebrow="Key HRIS Software Feature — Solutions We Provide"
        headline="Satu Sistem, Semua Modul HR"
        sub="Enam modul inti Humanis bekerja dalam satu data. Dari absensi anti fake GPS sampai payroll patuh regulasi Indonesia."
        primary={{
          label: "Coba Gratis",
          href: "/berlangganan",
          title: "Coba Humanis gratis 14 hari",
          microcopy: "14 hari gratis · tanpa biaya implementasi",
        }}
        secondary={{
          label: "Lihat Harga",
          href: "/harga",
          title: "Lihat halaman Harga Humanis",
        }}
        trustLine="6 modul inti · 25 fitur siap pakai · 100+ perusahaan pengguna"
      />
      <FiturSubNav />
      <ModulFitur />
      <Faq
        id="faq-fitur"
        eyebrow="Pertanyaan Seputar Fitur"
        title="Pertanyaan Seputar Fitur"
        items={FAQ}
      />
      <CtaNavy
        id="mulai"
        headline="Coba Semua Modul Sebelum Gajian"
        sub="Seperti 100+ perusahaan lain, jalankan absensi anti fake GPS dan payroll patuh regulasi dalam 14 hari gratis."
        primary={{
          label: "Coba Gratis",
          href: "/berlangganan",
          title: "Coba Humanis gratis 14 hari",
        }}
        secondary={{
          label: "Lihat Harga",
          href: "/harga",
          title: "Lihat halaman Harga Humanis",
        }}
        guarantee="14 hari gratis, tanpa biaya implementasi."
      />
    </>
  );
}
