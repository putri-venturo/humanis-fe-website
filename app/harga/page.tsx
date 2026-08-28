import type { Metadata } from "next";
import InnerHero from "@/components/InnerHero";
import PricingHarga from "@/components/PricingHarga";
import KalkulatorHarga from "@/components/KalkulatorHarga";
import Faq from "@/components/Faq";
import CtaNavy from "@/components/CtaNavy";

export const metadata: Metadata = {
  title: { absolute: "Harga Software HRIS per Karyawan Transparan | Humanis" },
  description:
    "Biaya aplikasi HR Indonesia terbuka. Paket Presensi & Payroll dari Rp 10.000, langganan HRIS bulanan, kalkulator biaya HRIS, tanpa biaya implementasi.",
  alternates: { canonical: "/harga" },
  openGraph: {
    type: "website",
    url: "https://humanis.id/harga",
    title: "Harga Software HRIS per Karyawan Transparan | Humanis",
    description:
      "Harga HRIS Humanis transparan per rentang karyawan. Kalkulator biaya, tanpa biaya implementasi, uji coba gratis 14 hari.",
  },
  robots: { index: true, follow: true },
};

const FAQ = [
  {
    q: "Berapa biaya software HRIS per karyawan untuk 100 atau 200 karyawan, dan apa saja yang termasuk?",
    a: "Untuk perusahaan di tier di bawah 200 karyawan: paket Presensi Rp 15.000 dan paket Presensi & Payroll Rp 25.000 per karyawan per bulan. Sudah termasuk seluruh fitur modul terkait — presensi anti-manipulasi, jadwal, izin dan cuti, lembur untuk Presensi; ditambah payroll PPh 21 TER, BPJS, slip gaji digital, dan disbursement untuk paket gabungan — plus aplikasi ESS Android/iOS dan web serta dukungan WhatsApp. Pakai kalkulator biaya HRIS di atas untuk angka pasti sesuai jumlah karyawan Anda. Harga acuan dari company profile; price list resmi sedang dikonfirmasi.",
  },
  {
    q: "Apakah ada biaya implementasi atau biaya setup?",
    a: "Tidak ada. Humanis memakai model self-service: Anda berlangganan sendiri, mengimpor data karyawan lewat template, lalu sistem aktif otomatis. Tidak ada biaya onboarding dan tidak ada paket jasa wajib. Panduan langkah demi langkah dan bantuan CS via WhatsApp tersedia gratis selama berlangganan. Inilah yang membuat Humanis menjadi HRIS tanpa biaya implementasi.",
  },
  {
    q: "Bagaimana uji coba gratis 14 hari bekerja?",
    a: "Anda mendapat akses ke modul yang dipilih selama 14 hari untuk mencoba presensi, payroll, dan ESS memakai data perusahaan Anda sendiri. Soal apakah perlu memasukkan kartu kredit di awal, ketentuan ini masih dikonfirmasi. Kondisi setelah masa uji coba berakhir juga sedang difinalkan dan akan tampil jelas di halaman Berlangganan. Selama uji coba, tim kami siap membantu 1x24 jam.",
  },
  {
    q: "Bisakah kami mulai dari modul Presensi lalu menambah Payroll nanti?",
    a: "Bisa. Paket Presensi berdiri sendiri, dan Anda dapat meningkatkan ke paket Presensi & Payroll kapan saja lewat halaman Berlangganan tanpa kehilangan data. Cocok bila Anda sudah memakai fingerprint tetapi payroll masih manual — kunci dulu presensinya, satukan ke payroll saat perusahaan siap.",
  },
  {
    q: "Bagaimana cara pembayaran langganan HRIS bulanan ini?",
    a: "Pemilihan paket, jumlah karyawan, dan ringkasan biaya dilakukan di halaman Berlangganan. Metode pembayaran final (payment gateway, transfer, atau invoice) sedang difinalkan dan akan tersedia di langkah pembayaran. Untuk pertanyaan tagihan, tim CS siap membantu via WhatsApp dalam 1x24 jam selama berlangganan.",
  },
  {
    q: "Apakah harga per karyawan turun kalau jumlah karyawan bertambah?",
    a: "Ya. Semakin besar tier, semakin hemat biaya per karyawan. Berdasarkan acuan company profile, tier lebih besar 14%, 28%, hingga 43% lebih hemat per karyawan dibanding tier terkecil. Contoh paket Presensi & Payroll: dari Rp 30.000 untuk di bawah 50 karyawan menjadi Rp 15.000 untuk di atas 400 karyawan per karyawan per bulan.",
  },
  {
    q: "Apakah PPh 21 skema TER dan BPJS sudah termasuk di modul Payroll?",
    a: "Ya, tanpa biaya tambahan. Modul Payroll menghitung PPh 21 otomatis sesuai regulasi TER terbaru yang berlaku sejak 1 Januari 2024, menyinkronkan iuran BPJS Kesehatan dan Ketenagakerjaan, serta menyediakan export ke format bank untuk transfer gaji massal. Sistem diperbarui mengikuti perubahan regulasi Indonesia.",
  },
  {
    q: "Data payroll kami aman? Apa bedanya dengan outsourcing payroll?",
    a: "Berbeda. Pada outsourcing, data gaji diserahkan ke pihak ketiga. Dengan Humanis, data tetap milik dan dikendalikan perusahaan Anda: hak akses berbasis peran (RBAC), aturan 1 device 1 karyawan, dan jalur approval khusus payroll. Humanis adalah software yang Anda kelola sendiri, bukan jasa outsourcing.",
  },
  {
    q: "Bisakah mengubah jumlah karyawan di tengah masa langganan?",
    a: "Bisa. Jumlah karyawan aktif dapat ditambah atau dikurangi dan tagihan menyesuaikan tier yang berlaku. Saat headcount naik melewati batas tier, harga per karyawan otomatis mengikuti tarif tier yang lebih hemat.",
  },
  {
    q: "Apakah ada kontrak minimum atau jumlah karyawan minimum?",
    a: "Langganan Humanis bersifat bulanan per karyawan tanpa mengunci kontrak tahunan. Ketentuan jumlah karyawan minimum untuk sebagian tier masih dikonfirmasi bersama price list resmi. Uji coba gratis 14 hari tidak memerlukan komitmen berlangganan.",
  },
];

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
        crumb="Harga"
        eyebrow="Harga Transparan, Tanpa “Hubungi Sales”"
        headline="Harga Transparan, Sesuai Jumlah Karyawan"
        sub="Tidak perlu develop dari awal, langsung pakai. Harga fleksibel sesuai jumlah karyawan, tanpa biaya implementasi, uji coba gratis 14 hari."
        primary={{
          label: "Coba Gratis",
          href: "/berlangganan",
          title: "Coba Humanis gratis 14 hari",
          microcopy: "14 hari gratis · tanpa biaya implementasi",
        }}
        secondary={{
          label: "Hitung Biaya",
          href: "#kalkulator-biaya",
          title: "Buka kalkulator biaya HRIS Humanis",
        }}
        trustLine="100+ perusahaan · 5.000++ karyawan sudah memakai Humanis"
      />
      <PricingHarga />
      <KalkulatorHarga />
      <Faq
        id="faq-harga"
        eyebrow="Pertanyaan Biaya"
        title="Pertanyaan Seputar Harga"
        items={FAQ}
      />
      <CtaNavy
        id="mulai"
        headline="Mulai Sebelum Gajian Berikutnya"
        sub="Seperti 100+ perusahaan lain, aktifkan Humanis hari ini dan tutup payroll berikutnya tanpa rekap manual."
        primary={{
          label: "Coba Gratis",
          href: "/berlangganan",
          title: "Coba Humanis gratis 14 hari",
        }}
        secondary={{
          label: "Tanya via WhatsApp",
          href: "https://wa.me/6285177547758?text=Halo%20Humanis%2C%20saya%20mau%20tanya%20soal%20harga",
          title: "Tanya soal harga via WhatsApp",
          external: true,
        }}
        guarantee="14 hari gratis, tanpa biaya implementasi."
      />
    </>
  );
}
