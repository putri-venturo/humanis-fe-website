"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ScanFace, SmartphoneNfc, CalendarCog, ShieldCheck, ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { animate, svg, utils } from "animejs";
import SectionNavy from "./SectionNavy";
import styles from "./DemoAbsensiBeranda.module.css";

const STEPS: { Icon: LucideIcon; title: string; desc: string }[] = [
  {
    Icon: MapPin,
    title: "GPS lock",
    desc: "Lokasi asli terkunci. Aplikasi fake GPS / mock location ditolak.",
  },
  {
    Icon: ScanFace,
    title: "Face detection",
    desc: "Wajah karyawan dicocokkan setiap kali presensi. Foto orang lain gagal.",
  },
  {
    Icon: SmartphoneNfc,
    title: "1 device 1 karyawan",
    desc: "Satu akun terikat satu perangkat. Tidak bisa dipakai bergantian.",
  },
  {
    Icon: CalendarCog,
    title: "Cut-off custom",
    desc: "Periode absensi diatur sesuai kebijakan tiap divisi. Data tidak bocor antar periode.",
  },
  {
    Icon: ShieldCheck,
    title: "Approval anulir",
    desc: "Anulir dan lupa absen lewat approval berjenjang yang tercatat. Semua jejaknya terekam.",
  },
];

export default function DemoAbsensiBeranda() {
  const pathRef = useRef<SVGPathElement>(null);
  const flowRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    const flow = flowRef.current;
    if (!path || !flow) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let played = false;
    const drawable = svg.createDrawable(path);
    utils.set(drawable, { draw: "0 0" });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !played) {
            played = true;
            animate(drawable, {
              draw: ["0 0", "0 1"],
              duration: 1700,
              ease: "inOutQuad",
            });
          }
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(flow);
    return () => {
      observer.disconnect();
      utils.remove(drawable);
    };
  }, []);

  return (
    <SectionNavy id="demo-absensi">
      <div className="container">
        <span className="eyebrow eyebrow--onDark">Gap yang tidak ditunjukkan kompetitor</span>
        <h2 className="sectionTitle">Absensi Anti-Manipulasi Berlapis</h2>
        <p className={styles.headline}>
          Absensi Akurat, Efisien, dan Anti Manipulasi &mdash; pelacakan lokasi berbasis GPS mencegah
          manipulasi data kehadiran.
        </p>
        <p className={styles.supporting}>
          Kini presensi cukup dari HP masing-masing karyawan, otomatis tercatat ke sistem payroll.
          Efisien dan modern.
        </p>

        <div className={styles.layout}>
          <div className={styles.imageWrap}>
            <Image
              src="/assets/marketing-carousel-presensi-payroll-approval.jpg"
              alt="Presensi akurat anti-manipulasi, slip gaji digital, dan approval instan di aplikasi Humanis"
              title="Absensi anti-manipulasi Humanis — GPS, face detection, dan approval"
              width={2048}
              height={1155}
              className={styles.image}
              sizes="(max-width: 900px) 100vw, 40vw"
            />
          </div>

          <div className={styles.flowCol}>
            <svg
              className={styles.connector}
              viewBox="0 0 4 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                ref={pathRef}
                d="M2 0 L2 100"
                stroke="var(--color-secondary)"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
            </svg>

            <ol ref={flowRef} className={styles.flow}>
              {STEPS.map(({ Icon, title, desc }, i) => (
                <li key={title} className={`stagger-item ${styles.step}`}>
                  <span className={styles.stepNode}>
                    <span className={styles.stepNum}>{i + 1}</span>
                  </span>
                  <div className={styles.stepBody}>
                    <div className={styles.stepHead}>
                      <Icon size={20} aria-hidden="true" className={styles.stepIcon} />
                      <h3 className={styles.stepTitle}>{title}</h3>
                    </div>
                    <p className={styles.stepDesc}>{desc}</p>
                  </div>
                </li>
              ))}
            </ol>

            <p className={styles.scenario}>
              Skenario yang dicegah: titip absen, fake GPS / mock location, spoofing foto presensi.
            </p>

            <Link
              href="/fitur#absensi"
              className={`btn btnOnDark ${styles.cta}`}
              title="Lihat detail fitur absensi anti fake GPS Humanis"
              aria-label="Lihat detail fitur absensi"
            >
              Lihat Detail Fitur <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </SectionNavy>
  );
}
