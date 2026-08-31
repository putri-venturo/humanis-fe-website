import type { Metadata } from "next";
import InnerHero from "@/components/InnerHero";
import PricingHarga from "@/components/PricingHarga";
import CtaNavy from "@/components/CtaNavy";

export const metadata: Metadata = {
  title: { absolute: "Harga Software HRIS per Karyawan Transparan | Humanis" },
  description:
    "Biaya aplikasi HR Indonesia terbuka. Paket Presensi & Payroll dari Rp 10.000, langganan HRIS bulanan, tanpa biaya implementasi.",
  alternates: { canonical: "/harga" },
  openGraph: {
    type: "website",
    url: "https://humanis.id/harga",
    title: "Harga Software HRIS per Karyawan Transparan | Humanis",
    description:
      "Harga HRIS Humanis transparan per rentang karyawan. Tanpa biaya implementasi, uji coba gratis 14 hari.",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      name: "Humanis — HRIS All-in-One (Presensi & Payroll)",
      brand: { "@type": "Brand", name: "Humanis" },
      description:
        "Software HRIS lokal Indonesia: presensi anti-manipulasi, payroll PPh 21 TER & BPJS, ESS. Langganan per karyawan per bulan, tanpa biaya implementasi.",
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "IDR",
        lowPrice: "10000",
        highPrice: "30000",
        offerCount: "8",
        url: "https://humanis.id/berlangganan",
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Beranda", item: "https://humanis.id/" },
        { "@type": "ListItem", position: 2, name: "Harga", item: "https://humanis.id/harga" },
      ],
    },
  ],
};

export default function HargaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <InnerHero
        headline="Harga Transparan, Sesuai Jumlah Karyawan"
        sub="Tidak perlu develop dari awal, langsung pakai. Harga fleksibel sesuai jumlah karyawan, tanpa biaya implementasi, uji coba gratis 14 hari."
      />
      <PricingHarga />
      <CtaNavy
        id="mulai"
        tone="neutral"
        media={{
          videoSrc: "/assets/humanis-ess-preview.mp4",
          poster: "/assets/feature-stress-free-solution-mobile-mockup.jpg",
        }}
        headline="Mulai Sebelum Gajian Berikutnya"
        sub="Seperti 100+ perusahaan lain, aktifkan Humanis hari ini dan tutup payroll berikutnya tanpa rekap manual."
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
