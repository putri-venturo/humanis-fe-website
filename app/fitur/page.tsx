import type { Metadata } from "next";
import InnerHero from "@/components/InnerHero";
import ComplianceCard from "@/components/ComplianceCard";
import ModulFitur from "@/components/ModulFitur";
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
        headline={
          <>
            Satu Sistem,
            <br />
            Semua Modul HR
          </>
        }
        sub="Enam modul inti Humanis bekerja dalam satu data. Dari absensi anti fake GPS sampai payroll patuh regulasi Indonesia."
        primary={{
          label: "Daftar Sekarang",
          href: "/berlangganan",
          title: "Coba Humanis gratis 14 hari",
        }}
      >
        <ComplianceCard />
      </InnerHero>
      <ModulFitur />
      <CtaNavy
        id="mulai"
        tone="neutral"
        media={{ videoSrc: "/assets/humanis-ess-preview.mp4" }}
        headline="Coba Semua Modul Humanis"
        sub="Seperti 100+ perusahaan lain, jalankan absensi anti fake GPS dan payroll patuh regulasi dalam 14 hari gratis."
        primary={{
          label: "Coba Gratis",
          href: "/berlangganan",
          title: "Coba Humanis gratis 14 hari",
        }}
        guarantee="14 hari gratis, tanpa biaya implementasi."
      />
    </>
  );
}
