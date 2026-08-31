import Link from "next/link";
import SectionNavy from "./SectionNavy";
import styles from "./CtaNavy.module.css";

type Btn = { label: string; href: string; title: string; external?: boolean };

type Media = { videoSrc: string; poster?: string };

type Props = {
  id?: string;
  eyebrow?: string;
  headline: string;
  fomo?: string;
  sub: string;
  primary: Btn;
  secondary?: Btn;
  guarantee: string;
  /** "navy" (default) = dark flagship band; "neutral" = light gray band, like home */
  tone?: "navy" | "neutral";
  /** Neutral tone only: renders a video on the left with left-aligned text. */
  media?: Media;
};

export default function CtaNavy({
  id,
  eyebrow,
  headline,
  fomo,
  sub,
  primary,
  secondary,
  guarantee,
  tone = "navy",
  media,
}: Props) {
  const neutral = tone === "neutral";
  const primaryClass = `btn ${neutral ? "btnPrimary" : "btnOnDark"} ${styles.primary}`;
  const secondaryClass = `btn ${neutral ? "btnSecondary" : "btnSecondaryOnDark"}`;

  const body = (
    <>
      {eyebrow ? (
        <span className={`eyebrow ${neutral ? "" : "eyebrow--onDark"}`}>{eyebrow}</span>
      ) : null}
      <h2 className={styles.headline}>{headline}</h2>
      {fomo ? <p className={styles.fomo}>{fomo}</p> : null}
      <p className={styles.sub}>{sub}</p>

      <div className={styles.ctaGroup}>
        {primary.external ? (
          <a
            href={primary.href}
            className={primaryClass}
            target="_blank"
            rel="noopener noreferrer"
            title={primary.title}
            aria-label={primary.title}
          >
            {primary.label}
          </a>
        ) : (
          <Link
            href={primary.href}
            className={primaryClass}
            title={primary.title}
            aria-label={primary.title}
          >
            {primary.label}
          </Link>
        )}

        {secondary ? (
          secondary.external ? (
            <a
              href={secondary.href}
              className={secondaryClass}
              target="_blank"
              rel="noopener noreferrer"
              title={secondary.title}
              aria-label={secondary.title}
            >
              {secondary.label}
            </a>
          ) : (
            <Link
              href={secondary.href}
              className={secondaryClass}
              title={secondary.title}
              aria-label={secondary.title}
            >
              {secondary.label}
            </Link>
          )
        ) : null}
      </div>

      <p className={styles.guarantee}>{guarantee}</p>
    </>
  );

  if (neutral) {
    return (
      <section id={id} className={`section ${styles.neutral}`}>
        {media ? (
          <div className={`container ${styles.split}`}>
            <div className={styles.media}>
              <video
                className={styles.video}
                src={media.videoSrc}
                poster={media.poster}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-label="Cuplikan produk Humanis"
              />
            </div>
            <div className={styles.content}>{body}</div>
          </div>
        ) : (
          <div className={`container ${styles.wrap}`}>{body}</div>
        )}
      </section>
    );
  }

  return (
    <SectionNavy id={id}>
      <div className={`container ${styles.wrap}`}>{body}</div>
    </SectionNavy>
  );
}
