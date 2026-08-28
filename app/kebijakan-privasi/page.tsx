import type { Metadata } from "next";
import LegalDoc, { type LegalClause } from "@/components/LegalDoc";

export const metadata: Metadata = {
  title: { absolute: "Kebijakan Privasi & Keamanan Data Humanis" },
  description:
    "Cara Humanis mengumpulkan, memakai, menyimpan, dan melindungi data karyawan: presensi GPS, wajah, gaji, dan dokumen pribadi.",
  alternates: { canonical: "/kebijakan-privasi" },
  robots: { index: false, follow: true },
};

const UPDATED = "27 Agustus 2026";

const clauses: LegalClause[] = [
  {
    heading: "Data yang Dikumpulkan",
    body: [
      "Data perusahaan berupa profil dan legalitas. Data karyawan yang diinput Pelanggan: identitas (nama, KTP, KK, NPWP), kontak, jabatan, kontrak, komponen gaji, nomor BPJS, dan rekening bank.",
      "Data operasional: catatan presensi, titik lokasi GPS saat presensi, verifikasi wajah (face detection), jadwal, cuti, lembur, pengajuan ESS, dan dokumen yang diunggah.",
    ],
  },
  {
    heading: "Sumber Data",
    body: [
      "Sebagian besar data diinput oleh admin HR Pelanggan atau oleh karyawan melalui aplikasi ESS. Data teknis seperti perangkat dan log akses dikumpulkan otomatis untuk keamanan.",
    ],
  },
  {
    heading: "Tujuan Penggunaan",
    body: [
      "Menjalankan fitur yang dipilih: rekap kehadiran, perhitungan gaji dan pajak (PPh 21 skema TER), sinkronisasi iuran BPJS, disbursement bank, approval, rekrutmen, dan survei.",
      "Mencegah kecurangan presensi, memberikan dukungan teknis, dan memenuhi kewajiban hukum.",
    ],
  },
  {
    heading: "Dasar Pemrosesan",
    body: [
      "Pelaksanaan perjanjian langganan dengan Pelanggan, pemenuhan kewajiban hukum ketenagakerjaan dan perpajakan, serta kepentingan sah untuk keamanan sistem. Pelanggan sebagai pengendali data bertanggung jawab atas dasar hukum pemrosesan data karyawannya.",
    ],
  },
  {
    heading: "Peran Para Pihak",
    body: [
      "Perusahaan Pelanggan adalah pengendali data (data controller). Humanis adalah pemroses data (data processor) yang bertindak atas instruksi Pelanggan.",
    ],
  },
  {
    heading: "Pembagian Data",
    body: [
      "Data tidak diperjualbelikan. Data dapat dibagikan terbatas kepada penyedia infrastruktur atau hosting, dan pihak yang diperlukan untuk fungsi yang Pelanggan aktifkan, misalnya kanal pengiriman survei via email atau WhatsApp dan format file bank untuk disbursement.",
      "Data dapat diungkapkan bila diwajibkan oleh hukum.",
    ],
  },
  {
    heading: "Penyimpanan & Lokasi",
    body: [
      "Data disimpan pada infrastruktur cloud; lokasi dan penyedia sedang dikonfirmasi. Data disimpan selama masa berlangganan dan periode retensi wajar setelahnya sesuai kebutuhan hukum, lalu dihapus atau dianonimkan.",
    ],
  },
  {
    heading: "Keamanan",
    body: [
      "Kontrol akses berbasis peran (RBAC), aturan satu perangkat untuk satu karyawan, jalur approval khusus payroll, enkripsi saat transit, dan pembatasan akses internal.",
      "Tidak ada sistem yang sepenuhnya bebas risiko; insiden keamanan yang berdampak akan diberitahukan sesuai ketentuan yang berlaku.",
    ],
  },
  {
    heading: "Hak Subjek Data",
    body: [
      "Karyawan dapat meminta akses, perbaikan, atau penghapusan datanya melalui admin HR perusahaannya. Permintaan yang ditujukan langsung ke Humanis akan diteruskan ke Pelanggan terkait sebagai pengendali data.",
    ],
  },
  {
    heading: "Data Sensitif & Biometrik",
    body: [
      "Layanan ditujukan untuk data karyawan dewasa. Data biometrik berupa wajah hanya digunakan untuk verifikasi presensi dan tidak dipakai untuk tujuan lain.",
    ],
  },
  {
    heading: "Cookie & Teknologi Serupa",
    body: [
      "Situs dan aplikasi memakai cookie atau penyimpanan lokal seperlunya untuk sesi login, preferensi, dan analitik dasar.",
    ],
  },
  {
    heading: "Perubahan Kebijakan",
    body: [
      "Kebijakan dapat diperbarui; perubahan material diberitahukan melalui aplikasi atau email terdaftar. Tanggal “Terakhir diperbarui” tercantum di atas.",
    ],
  },
  {
    heading: "Kontak & Pengaduan",
    body: [
      "Pertanyaan atau pengaduan privasi dapat disampaikan melalui WhatsApp di 0851-7754-7758 atau email hello@humanis.id. Alamat: Jl. Rinjani No. 26, Oro Oro Dowo, Klojen, Kota Malang, Jawa Timur.",
    ],
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://humanis.id/kebijakan-privasi#webpage",
      url: "https://humanis.id/kebijakan-privasi",
      name: "Kebijakan Privasi & Keamanan Data Humanis",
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
          name: "Kebijakan Privasi",
          item: "https://humanis.id/kebijakan-privasi",
        },
      ],
    },
  ],
};

export default function KebijakanPrivasiPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LegalDoc
        eyebrow="Kebijakan Privasi"
        title="Kebijakan Privasi"
        updated={UPDATED}
        intro="Kebijakan ini menjelaskan bagaimana Humanis memproses data pribadi dalam layanan HRIS, sesuai peraturan perlindungan data pribadi di Indonesia (UU No. 27 Tahun 2022)."
        quickPoints={[
          "Data karyawan dan gaji tetap milik dan kendali perusahaan Pelanggan.",
          "Data hanya diproses untuk menjalankan layanan yang Anda pilih.",
          "Akses diatur berbasis peran; data sensitif hanya untuk pihak berwenang.",
        ]}
        clauses={clauses}
        ctaHeadline="Butuh Penjelasan Soal Data?"
        ctaSub="Tanyakan bagaimana Humanis menjaga data karyawan Anda."
        ctaGuarantee="Data payroll tetap milik dan kendali perusahaan Anda."
      />
    </>
  );
}
