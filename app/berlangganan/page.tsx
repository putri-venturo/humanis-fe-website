import { Suspense } from "react";
import type { Metadata } from "next";
import InnerHero from "@/components/InnerHero";
import PaketBerlangganan from "@/components/PaketBerlangganan";
import SetelahBerlangganan from "@/components/SetelahBerlangganan";
import Faq from "@/components/Faq";
import CtaNavy from "@/components/CtaNavy";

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

const FAQ = [
  {
    q: "Apakah benar-benar gratis 14 hari, dan apa yang saya dapat?",
    a: "Ya. Selama 14 hari Anda memakai paket pilihan Anda secara penuh — presensi, jadwal, cuti, lembur, dan payroll sesuai paket — tanpa biaya. Tidak ada biaya implementasi. Setelah masa uji coba, akses berlanjut sesuai paket yang Anda pilih.",
  },
  {
    q: "Apakah perlu kartu kredit untuk memulai uji coba?",
    a: "Ketentuan uji coba, termasuk apakah kartu kredit dibutuhkan, masih dikonfirmasi dan akan ditampilkan setelah final. Untuk memulai sekarang, cukup pilih paket lalu tekan Coba Gratis.",
  },
  {
    q: "Metode pembayaran apa saja yang tersedia?",
    a: "Mekanisme pembayaran sedang difinalkan; langkah pembayaran di halaman ini masih berupa placeholder. Untuk informasi terbaru, hubungi kami via WhatsApp di 0851-7754-7758.",
  },
  {
    q: "Bisakah saya upgrade atau downgrade paket nanti?",
    a: "Bisa. Anda dapat mulai dari paket Presensi lalu menambah Payroll saat siap, atau menyesuaikan rentang jumlah karyawan mengikuti pertumbuhan tim. Perubahan diatur mandiri; CS membantu bila perlu.",
  },
  {
    q: "Kapan akses aktif setelah saya membayar?",
    a: "Akses dibuka otomatis sesuai paket setelah pembayaran terkonfirmasi — tanpa menunggu penjadwalan atau tim sales. Anda langsung bisa membuat akun perusahaan dan mengundang karyawan.",
  },
];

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
      <InnerHero
        crumb="Berlangganan"
        eyebrow="Coba Gratis HRIS 14 Hari"
        headline="Mulai Kelola HR Lebih Praktis"
        sub="Pilih paket, tentukan jumlah karyawan, dan akses langsung aktif otomatis. Tanpa biaya implementasi."
        primary={{
          label: "Pilih Paket",
          href: "#pilih-paket",
          title: "Pilih paket langganan Humanis",
        }}
        secondary={{
          label: "Tanya-tanya dulu?",
          href: "https://wa.me/6285177547758?text=Halo%20Humanis%2C%20saya%20mau%20tanya%20soal%20berlangganan",
          title: "Tanya soal berlangganan via WhatsApp",
        }}
        trustLine="5.000++ karyawan · 100+ perusahaan · 25 fitur"
      />
      <Suspense fallback={null}>
        <PaketBerlangganan />
      </Suspense>
      <SetelahBerlangganan />
      <Faq id="faq" eyebrow="Pertanyaan Umum" title="Pertanyaan Umum" items={FAQ} />
      <CtaNavy
        id="mulai"
        eyebrow="Siap Membantu Sistem HR Anda Tanpa Drama"
        headline="Mulai Sebelum Siklus Gajian Berikutnya"
        sub="Seperti 100+ perusahaan lain, tutup payroll tepat waktu tanpa revisi. Coba gratis 14 hari, akses aktif otomatis."
        primary={{
          label: "Coba Gratis",
          href: "#pilih-paket",
          title: "Pilih paket dan coba gratis 14 hari",
        }}
        secondary={{
          label: "Tanya-tanya dulu?",
          href: "https://wa.me/6285177547758?text=Halo%20Humanis%2C%20saya%20mau%20tanya%20soal%20berlangganan",
          title: "Tanya soal berlangganan via WhatsApp",
          external: true,
        }}
        guarantee="14 hari gratis, tanpa biaya implementasi."
      />
    </>
  );
}
