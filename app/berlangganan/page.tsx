import { Suspense } from "react";
import type { Metadata } from "next";
import PaketBerlangganan from "@/components/PaketBerlangganan";
import SetelahBerlangganan from "@/components/SetelahBerlangganan";

export const metadata: Metadata = {
  title: { absolute: "Coba Gratis HRIS 14 Hari | Berlangganan Humanis" },
  description:
    "Daftar HRIS online dan pilih paket Anda. Mulai langganan aplikasi absensi atau trial software payroll Humanis, gratis 14 hari, akses aktif otomatis.",
  alternates: { canonical: "/berlangganan" },
  openGraph: {
    type: "website",
    url: "https://humanis.id/berlangganan",
    title: "Coba Gratis HRIS 14 Hari | Berlangganan Humanis",
    description:
      "Pilih paket Humanis, mulai uji coba gratis 14 hari, akses aktif otomatis. Tanpa biaya implementasi.",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      name: "Langganan Humanis — HRIS All-in-One",
      description:
        "Langganan software HRIS Humanis: modul Presensi, Payroll, atau Presensi & Payroll. Berlangganan per karyawan per bulan, tanpa biaya implementasi.",
      brand: { "@type": "Brand", name: "Humanis" },
      category: "BusinessApplication > HRIS",
      offers: {
        "@type": "Offer",
        priceCurrency: "IDR",
        price: "10000",
        availability: "https://schema.org/InStock",
        url: "https://humanis.id/berlangganan",
        description:
          "Uji coba gratis 14 hari. Tanpa biaya implementasi. Akses dibuka otomatis sesuai paket. Harga terendah tier di atas 400 karyawan (paket Presensi); price list resmi sedang dikonfirmasi.",
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Beranda", item: "https://humanis.id/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Berlangganan",
          item: "https://humanis.id/berlangganan",
        },
      ],
    },
  ],
};

export default function BerlanggananPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Suspense fallback={null}>
        <PaketBerlangganan />
      </Suspense>
      <SetelahBerlangganan />
    </>
  );
}
