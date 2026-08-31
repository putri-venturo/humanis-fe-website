import type { Metadata } from "next";
import dynamic from "next/dynamic";
import AnimatedSection from "@/components/AnimatedSection";
import HeroBeranda from "@/components/HeroBeranda";
import ProblemBeranda from "@/components/ProblemBeranda";
import EssBeranda from "@/components/EssBeranda";
import ModulBeranda from "@/components/ModulBeranda";
import OnboardingBeranda from "@/components/OnboardingBeranda";
import Faq from "@/components/Faq";
import CtaBeranda from "@/components/CtaBeranda";

const SocialProofBeranda = dynamic(() => import("@/components/SocialProofBeranda"));

const FAQ_ITEMS = [
  {
    q: "Apa itu Humanis?",
    a: "Humanis adalah software HRIS all-in-one buatan Indonesia: database karyawan, absensi anti-manipulasi, payroll patuh regulasi, employee self service, rekrutmen, dan employee survey dalam satu sistem yang terintegrasi.",
  },
  {
    q: "Modul apa saja yang tersedia?",
    a: "Enam modul inti: Database Karyawan, Absensi & Jadwal Kerja, Payroll Management, Employee Self Service, Recruitment, dan Employee Survey. Semua saling terhubung dalam satu HR system.",
  },
  {
    q: "Apakah bisa mulai dari satu modul saja?",
    a: "Bisa. Mulai dari modul yang paling Anda butuhkan — misalnya Presensi saja — lalu tambah modul lain seperti Payroll kapan pun tim Anda siap.",
  },
  {
    q: "Apakah payroll-nya patuh regulasi Indonesia?",
    a: "Ya. Perhitungan PPh 21 skema TER terbaru dan iuran BPJS Kesehatan & Ketenagakerjaan berjalan otomatis, lengkap dengan slip gaji digital dan export data gaji ke format bank untuk transfer massal.",
  },
  {
    q: "Bagaimana absensi mencegah kecurangan?",
    a: "Check clock lewat aplikasi mobile dengan penguncian lokasi GPS (fake GPS / mock location ditolak), pencocokan wajah setiap presensi, dan aturan satu akun terikat satu perangkat.",
  },
  {
    q: "Berapa lama sampai Humanis bisa dipakai?",
    a: "Akses terbuka otomatis begitu pembayaran selesai — tanpa proyek implementasi. Setup mandiri memakai template Excel bawaan dan panduan langkah-demi-langkah, didampingi tim kami lewat WhatsApp.",
  },
  {
    q: "Apakah ada uji coba gratis?",
    a: "Ada. Uji coba 14 hari gratis, tanpa biaya implementasi. Anda memakai modul pilihan dengan data perusahaan sendiri selama masa uji coba.",
  },
];

export const metadata: Metadata = {
  title: "Software HRIS Indonesia All-in-One — Coba Gratis",
  description:
    "HRIS lokal buatan Indonesia dengan employee self service terkomplit. Absensi anti-manipulasi, payroll patuh PPh 21 TER & BPJS. Kelola HR lebih praktis.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://humanis.id/",
    title: "Software HRIS Indonesia All-in-One — Coba Gratis",
    description:
      "HRIS lokal buatan Indonesia dengan employee self service terkomplit. Absensi anti-manipulasi, payroll patuh PPh 21 TER & BPJS. Kelola HR lebih praktis.",
    images: [
      {
        url: "/assets/hero-humanis-multidevice-dashboard.jpg",
        width: 1200,
        height: 630,
        alt: "Software HRIS Indonesia Humanis — dashboard HR all-in-one di laptop, tablet, dan ponsel",
      },
    ],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://humanis.id/#organization",
      name: "Humanis",
      legalName: "PT. Powerman Indonesia",
      url: "https://humanis.id",
      logo: "https://humanis.id/assets/logo-humanis-primary.png",
      email: "hello@humanis.id",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Jl. Rinjani No. 26, Oro Oro Dowo, Kec. Klojen",
        addressLocality: "Kota Malang",
        addressRegion: "Jawa Timur",
        addressCountry: "ID",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: "+62-851-7754-7758",
        availableLanguage: ["id", "en"],
      },
      sameAs: [
        "https://www.instagram.com/id.humanis/",
        "https://www.tiktok.com/@humanis.id",
        "https://www.linkedin.com/company/humanis-hris/",
        "https://www.youtube.com/@humanis-hrsoftware",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://humanis.id/#website",
      name: "Humanis",
      url: "https://humanis.id",
      inLanguage: "id-ID",
      publisher: { "@id": "https://humanis.id/#organization" },
    },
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
        offerCount: "3",
        url: "https://humanis.id/harga",
      },
      featureList: [
        "Database Karyawan",
        "Absensi & Jadwal Kerja",
        "Payroll Management",
        "Employee Self Service",
        "Recruitment",
        "Employee Survey",
      ],
      publisher: { "@id": "https://humanis.id/#organization" },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((it) => ({
        "@type": "Question",
        name: it.q,
        acceptedAnswer: { "@type": "Answer", text: it.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Beranda", item: "https://humanis.id/" },
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <HeroBeranda />

      <AnimatedSection>
        <ProblemBeranda />
      </AnimatedSection>

      <AnimatedSection>
        <EssBeranda />
      </AnimatedSection>

      <AnimatedSection>
        <ModulBeranda />
      </AnimatedSection>

      <AnimatedSection>
        <SocialProofBeranda />
      </AnimatedSection>

      <AnimatedSection>
        <OnboardingBeranda />
      </AnimatedSection>

      <AnimatedSection>
        <Faq
          id="faq"
          eyebrow="FAQ"
          title="Pertanyaan yang Sering Ditanyakan"
          subtitle="Belum ketemu jawabannya? Tim kami siap bantu di chat live atau email hello@humanis.id."
          centered
          items={FAQ_ITEMS}
        />
      </AnimatedSection>

      <AnimatedSection>
        <CtaBeranda />
      </AnimatedSection>
    </>
  );
}
