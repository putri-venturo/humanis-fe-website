import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://humanis.id"),
  title: {
    default: "Software HRIS Indonesia All-in-One — Coba Gratis",
    template: "%s | Humanis",
  },
  description:
    "HRIS lokal buatan Indonesia dengan employee self service terkomplit. Absensi anti-manipulasi, payroll patuh PPh 21 TER & BPJS. Kelola HR lebih praktis.",
  applicationName: "Humanis",
  authors: [{ name: "Humanis" }],
  generator: "Next.js",
  keywords: [
    "software HRIS Indonesia",
    "aplikasi HR karyawan",
    "HRIS all-in-one",
    "employee self service",
    "aplikasi absensi anti fake GPS",
    "payroll PPh 21 TER",
  ],
  icons: {
    icon: "/assets/logo-humanis-primary.png",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Humanis",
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
  twitter: {
    card: "summary_large_image",
    title: "Software HRIS Indonesia All-in-One — Coba Gratis",
    description:
      "HRIS lokal buatan Indonesia dengan employee self service terkomplit. Absensi anti-manipulasi, payroll patuh PPh 21 TER & BPJS.",
    images: ["/assets/hero-humanis-multidevice-dashboard.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${jakarta.variable} ${inter.variable}`}>
      <body>
        <a
          href="#konten-utama"
          className="skipLink"
          title="Lewati ke konten utama"
          aria-label="Lewati ke konten utama"
        >
          Lewati ke konten utama
        </a>
        <LenisProvider>
          <Header />
          <main id="konten-utama">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </LenisProvider>
      </body>
    </html>
  );
}
