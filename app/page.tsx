import type { Metadata } from "next";
import dynamic from "next/dynamic";
import AnimatedSection from "@/components/AnimatedSection";
import HeroBeranda from "@/components/HeroBeranda";
import ProblemBeranda from "@/components/ProblemBeranda";
import EssBeranda from "@/components/EssBeranda";
import ModulBeranda from "@/components/ModulBeranda";
import DemoAbsensiBeranda from "@/components/DemoAbsensiBeranda";
import PricingBeranda from "@/components/PricingBeranda";
import OnboardingBeranda from "@/components/OnboardingBeranda";
import CtaBeranda from "@/components/CtaBeranda";

const SocialProofBeranda = dynamic(() => import("@/components/SocialProofBeranda"));
const VideoBeranda = dynamic(() => import("@/components/VideoBeranda"));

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
      "@type": "VideoObject",
      name: "Preview Mobile Apps Humanis",
      description:
        "Cuplikan aplikasi mobile Humanis: presensi, ESS, dan slip gaji digital dari HP karyawan.",
      thumbnailUrl: "https://i.ytimg.com/vi/j9wsVjAzT3o/hqdefault.jpg",
      embedUrl: "https://www.youtube.com/embed/j9wsVjAzT3o",
      contentUrl: "https://www.youtube.com/watch?v=j9wsVjAzT3o",
      publisher: { "@id": "https://humanis.id/#organization" },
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
        <DemoAbsensiBeranda />
      </AnimatedSection>

      <AnimatedSection>
        <SocialProofBeranda />
      </AnimatedSection>

      <AnimatedSection>
        <PricingBeranda />
      </AnimatedSection>

      <AnimatedSection>
        <OnboardingBeranda />
      </AnimatedSection>

      <AnimatedSection>
        <VideoBeranda />
      </AnimatedSection>

      <AnimatedSection>
        <CtaBeranda />
      </AnimatedSection>
    </>
  );
}
