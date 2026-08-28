import type { Metadata } from "next";
import LegalDoc, { type LegalClause } from "@/components/LegalDoc";

export const metadata: Metadata = {
  title: { absolute: "Syarat & Ketentuan Layanan Humanis" },
  description:
    "Ketentuan penggunaan layanan HRIS Humanis: langganan, uji coba 14 hari, pembayaran, hak & kewajiban pengguna, dan data karyawan.",
  alternates: { canonical: "/syarat-ketentuan" },
  robots: { index: false, follow: true },
};

const UPDATED = "27 Agustus 2026";

const clauses: LegalClause[] = [
  {
    heading: "Definisi",
    body: [
      "“Humanis” adalah perangkat lunak HRIS berbasis langganan yang dioperasikan oleh PT. Powerman Indonesia (nama badan hukum dalam proses konfirmasi). “Pelanggan” adalah perusahaan yang berlangganan. “Pengguna” adalah karyawan atau admin yang mengakses sistem.",
    ],
  },
  {
    heading: "Layanan",
    body: [
      "Humanis menyediakan modul Database Karyawan, Absensi & Jadwal Kerja, Payroll, Employee Self Service, Recruitment, dan Employee Survey sesuai paket yang dipilih. Fitur dapat diperbarui mengikuti regulasi Indonesia, termasuk BPJS dan PPh 21.",
    ],
  },
  {
    heading: "Pendaftaran & Akun",
    body: [
      "Pelanggan wajib memberikan data perusahaan yang benar. Keamanan kredensial akun menjadi tanggung jawab Pelanggan. Aturan satu perangkat untuk satu karyawan berlaku untuk fitur presensi.",
    ],
  },
  {
    heading: "Uji Coba Gratis",
    body: [
      "Uji coba berlaku 14 hari sejak aktivasi. Ketentuan mengenai perlu atau tidaknya kartu pembayaran saat mendaftar sedang difinalkan dan akan ditampilkan sebelum berlaku.",
      "Setelah masa uji coba berakhir, akses ditangguhkan kecuali Pelanggan memilih untuk berlangganan.",
    ],
  },
  {
    heading: "Langganan & Pembayaran",
    body: [
      "Biaya dihitung per karyawan per bulan sesuai tier jumlah karyawan dan modul. Tidak ada biaya implementasi.",
      "Metode dan siklus pembayaran mengikuti mekanisme yang berlaku di halaman Berlangganan; mekanisme final sedang dikonfirmasi. Harga mengikuti daftar harga resmi yang berlaku.",
    ],
  },
  {
    heading: "Perubahan Paket",
    body: [
      "Pelanggan dapat menambah atau mengurangi jumlah karyawan dan mengubah modul. Penyesuaian biaya berlaku pada siklus tagihan berikutnya.",
    ],
  },
  {
    heading: "Kewajiban Pelanggan",
    body: [
      "Memakai layanan sesuai hukum yang berlaku, tidak menyalahgunakan sistem, dan memastikan data yang diinput akurat, termasuk data presensi, gaji, dan pajak.",
    ],
  },
  {
    heading: "Ketersediaan Layanan & Dukungan",
    body: [
      "Humanis berupaya menjaga ketersediaan layanan. Dukungan diberikan melalui WhatsApp dan WA Group selama masa berlangganan, dengan target respons 1x24 jam.",
    ],
  },
  {
    heading: "Kepemilikan Data",
    body: [
      "Seluruh data karyawan dan penggajian adalah milik Pelanggan. Humanis memproses data hanya untuk menjalankan layanan, sesuai Kebijakan Privasi. Pelanggan dapat mengekspor datanya.",
    ],
  },
  {
    heading: "Kekayaan Intelektual",
    body: [
      "Perangkat lunak, merek, dan materi Humanis tetap menjadi milik penyedia layanan.",
    ],
  },
  {
    heading: "Pembatasan Tanggung Jawab",
    body: [
      "Humanis menyediakan alat bantu perhitungan; tanggung jawab akhir atas pelaporan pajak dan iuran tetap pada Pelanggan. Tanggung jawab penyedia dibatasi sebesar nilai langganan periode berjalan.",
    ],
  },
  {
    heading: "Penghentian",
    body: [
      "Pelanggan dapat berhenti berlangganan kapan saja; akses berakhir pada akhir periode yang sudah dibayar. Penyedia dapat menangguhkan akun yang melanggar ketentuan.",
    ],
  },
  {
    heading: "Perubahan Ketentuan",
    body: [
      "Ketentuan dapat diperbarui. Perubahan material diberitahukan melalui aplikasi atau email terdaftar.",
    ],
  },
  {
    heading: "Hukum yang Berlaku",
    body: [
      "Ketentuan ini tunduk pada hukum Republik Indonesia. Sengketa diselesaikan secara musyawarah, dan bila perlu melalui pengadilan yang berwenang di wilayah kedudukan penyedia di Malang, Jawa Timur.",
    ],
  },
  {
    heading: "Kontak",
    body: [
      "Pertanyaan tentang ketentuan ini dapat disampaikan melalui WhatsApp di 0851-7754-7758 atau email hello@humanis.id.",
    ],
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://humanis.id/syarat-ketentuan#webpage",
      url: "https://humanis.id/syarat-ketentuan",
      name: "Syarat & Ketentuan Layanan Humanis",
      inLanguage: "id-ID",
      isPartOf: { "@id": "https://humanis.id/#website" },
      dateModified: "2026-08-27",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Beranda", item: "https://humanis.id/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Syarat & Ketentuan",
          item: "https://humanis.id/syarat-ketentuan",
        },
      ],
    },
  ],
};

export default function SyaratKetentuanPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LegalDoc
        eyebrow="Ketentuan Layanan"
        title="Syarat & Ketentuan"
        updated={UPDATED}
        intro="Ketentuan ini mengatur penggunaan layanan Humanis. Dengan berlangganan atau memakai uji coba, Anda menyetujui ketentuan di bawah."
        quickPoints={[
          "Uji coba gratis 14 hari, dapat berhenti kapan saja.",
          "Langganan per bulan per karyawan, tanpa biaya implementasi.",
          "Data karyawan tetap milik dan kendali perusahaan Anda.",
        ]}
        clauses={clauses}
        ctaHeadline="Masih Ada Pertanyaan?"
        ctaSub="Tim kami siap membantu menjelaskan ketentuan layanan."
        ctaGuarantee="Tanpa komitmen. Tanya dulu sepuasnya."
      />
    </>
  );
}
