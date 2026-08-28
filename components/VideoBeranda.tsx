"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import SectionNavy from "./SectionNavy";
import styles from "./VideoBeranda.module.css";

const VIDEO_ID = "j9wsVjAzT3o";

export default function VideoBeranda() {
  const [playing, setPlaying] = useState(false);

  return (
    <SectionNavy id="video">
      <div className="container">
        <span className="eyebrow eyebrow--onDark">Cuplikan produk</span>
        <h2 className="sectionTitle">Lihat Humanis Bekerja</h2>
        <p className={styles.desc}>
          Cuplikan aplikasi mobile Humanis: presensi, ESS, dan slip gaji digital dari HP karyawan.
        </p>

        <div className={styles.frame}>
          {playing ? (
            <iframe
              className={styles.iframe}
              src={`https://www.youtube.com/embed/${VIDEO_ID}?rel=0&modestbranding=1&autoplay=1`}
              title="Preview Mobile Apps Humanis"
              loading="lazy"
              allow="accelerometer; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              className={styles.poster}
              onClick={() => setPlaying(true)}
              aria-label="Putar video preview Humanis"
              title="Putar video preview Humanis"
            >
              <Image
                src="/assets/feature-stress-free-solution-mobile-mockup.jpg"
                alt="Preview aplikasi mobile Humanis"
                title="Lihat Humanis bekerja — preview aplikasi HR"
                fill
                sizes="(max-width: 900px) 100vw, 900px"
                className={styles.posterImg}
              />
              <span className={styles.playBtn}>
                <Play size={30} aria-hidden="true" />
              </span>
            </button>
          )}
        </div>
      </div>
    </SectionNavy>
  );
}
