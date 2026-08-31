"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Quote } from "lucide-react";
import styles from "./SocialProofBeranda.module.css";

type Testimonial = { name: string; role: string; quote: string; photo?: string };

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0] ?? "")
    .join("")
    .toUpperCase();

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Juniho",
    role: "Procurement Manager, PT. Piping System Indonesia",
    photo: "/assets/testimoni-juniho.jpg",
    quote:
      "Tampilan aplikasi HUMANIS sangat mudah digunakan dan dipahami oleh seluruh divisi perusahaan saya. Masing-masing karyawan dapat langsung memeriksa data pribadi seperti slip gaji, jatah cuti, pengajuan klaim, pengajuan ijin, pengajuan pinjaman dsb. Karyawan saya jadi lebih mudah memproses pengajuan tanpa mengisi formulir manual sehingga lebih cepat diproses dan lebih menghemat penggunaan kertas.",
  },
  {
    name: "Sosio Silaputra",
    role: "Direktur, PT. Eproco Mepi Indonesia",
    photo: "/assets/testimoni-sosio-silaputra.jpg",
    quote:
      "Karena bisnis saya based on projects, HUMANIS membantu saya mengatur karyawan karena fiturnya sangat lengkap: absensi bisa dilakukan lewat handphone masing-masing, menambahkan data karyawan dalam jumlah banyak dengan impor Excel, melakukan mutasi karyawan tanpa merubah data awal, serta penghitungan gaji dan lembur yang dapat disesuaikan dengan peraturan perusahaan.",
  },
  {
    name: "Tjhia Hasan",
    role: "Direktur, PT. Keystone Indonesia",
    photo: "/assets/testimoni-tjhia-hasan.jpg",
    quote:
      "Aplikasi HUMANIS ini benar-benar membantu perusahaan saya berjalan lebih baik dan rapih. Divisi HRD saya merasa sangat terbantu dengan adanya fitur untuk memutasi karyawan tanpa merubah data awal. Fitur pengajuannya pun sangat membantu, karyawan jadi lebih mudah memproses pengajuan ijin, pinjaman, dan reimbursement tanpa mengisi form manual sehingga lebih menghemat penggunaan kertas.",
  },
  {
    name: "Jimmy Perdana",
    role: "General Manager, PT. Roxmon Indonesia",
    photo: "/assets/testimoni-jimmy-perdana.jpg",
    quote:
      "PT. Roxmon Indonesia memiliki beberapa anak perusahaan yang harus saya kelola. Dengan aplikasi HUMANIS, saya sangat terbantu karena bisa mengontrol banyak perusahaan melalui 1 dashboard. Untuk urusan Payroll, saya juga sangat terbantu oleh fitur Auto Payroll Bank Disbursement yang sudah comply dengan BCA yang kami gunakan untuk rekening penggajian.",
  },
  {
    name: "Henny Isnaeni",
    role: "Direktur, PT. Meco Arta Indonesia",
    photo: "/assets/testimoni-henny-isnaeni.jpg",
    quote:
      "Dengan HUMANIS, jauh lebih mudah bagi saya mengawasi para karyawan lewat menu kehadiran: saya dapat melihat jadwal kerja, jadwal shift, lembur karyawan, dan siapa yang hadir maupun tidak hadir. Perhitungan lemburnya pun sudah update dengan UU No. 13 Th. 2003 atau bisa disesuaikan dengan kebijakan perusahaan.",
  },
];

const CLONE_COUNT = 3;
const SLIDES = [...TESTIMONIALS, ...TESTIMONIALS.slice(0, CLONE_COUNT)];
const AUTOSLIDE_MS = 5500;

type CSSVars = React.CSSProperties & Record<string, string | number>;

export default function SocialProofBeranda() {
  const [active, setActive] = useState(0);
  const [instant, setInstant] = useState(false);
  const [brokenPhotos, setBrokenPhotos] = useState<Record<string, true>>({});
  const pausedRef = useRef(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const id = window.setInterval(() => {
      if (pausedRef.current) return;
      setInstant(false);
      setActive((a) => a + 1);
    }, AUTOSLIDE_MS);
    return () => window.clearInterval(id);
  }, []);

  // After a seamless jump onto the cloned slides, snap back without transition,
  // then re-enable the transition once the jump has painted.
  useEffect(() => {
    if (!instant) return;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setInstant(false));
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [instant]);

  const handleTransitionEnd = () => {
    if (active >= TESTIMONIALS.length) {
      setInstant(true);
      setActive(active - TESTIMONIALS.length);
    }
  };

  const pause = () => {
    pausedRef.current = true;
  };
  const resume = () => {
    pausedRef.current = false;
  };
  const goTo = (i: number) => {
    setInstant(false);
    setActive(i);
  };

  const current = ((active % TESTIMONIALS.length) + TESTIMONIALS.length) % TESTIMONIALS.length;

  return (
    <section id="testimoni" className="section section--muted">
      <div className={`container ${styles.centered}`}>
        <span className="eyebrow">Testimoni</span>
        <h2 className="sectionTitle">Companies That Trust Our Work</h2>

        <div
          className={styles.carousel}
          onMouseEnter={pause}
          onMouseLeave={resume}
          onFocusCapture={pause}
          onBlurCapture={resume}
          aria-roledescription="carousel"
          aria-label="Testimoni klien Humanis"
        >
          <div className={styles.viewport}>
            <div
              className={`${styles.track} ${instant ? styles.trackInstant : ""}`}
              style={{ "--active": active } as CSSVars}
              onTransitionEnd={handleTransitionEnd}
            >
              {SLIDES.map((t, i) => {
                const isClone = i >= TESTIMONIALS.length;
                return (
                  <div
                    className={styles.slide}
                    key={i}
                    role="group"
                    aria-roledescription="slide"
                    aria-hidden={isClone || undefined}
                    aria-label={
                      isClone ? undefined : `Testimoni ${i + 1} dari ${TESTIMONIALS.length}`
                    }
                  >
                    <blockquote className={styles.quote}>
                      <span className={styles.avatar}>
                        {t.photo && !brokenPhotos[t.name] ? (
                          <Image
                            src={t.photo}
                            alt={`Foto ${t.name}`}
                            width={72}
                            height={72}
                            className={styles.avatarImg}
                            onError={() =>
                              setBrokenPhotos((prev) => ({ ...prev, [t.name]: true }))
                            }
                          />
                        ) : (
                          <span className={styles.avatarMonogram} aria-hidden="true">
                            {initials(t.name)}
                          </span>
                        )}
                        <span className={styles.avatarBadge} aria-hidden="true">
                          <Quote size={13} />
                        </span>
                      </span>
                      <div className={styles.quoteMeta}>
                        <span className={styles.quoteName}>{t.name}</span>
                        <span className={styles.quoteRole}>{t.role}</span>
                      </div>
                      <p className={styles.quoteText}>{t.quote}</p>
                    </blockquote>
                  </div>
                );
              })}
            </div>
          </div>

          <div className={styles.dots} role="tablist" aria-label="Pilih testimoni">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.name}
                type="button"
                role="tab"
                aria-selected={current === i}
                aria-label={`Tampilkan testimoni ${t.name}`}
                className={`${styles.dot} ${current === i ? styles.dotActive : ""}`}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
