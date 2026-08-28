import Link from "next/link";
import SectionNavy from "./SectionNavy";
import styles from "./CtaNavy.module.css";

type Btn = { label: string; href: string; title: string; external?: boolean };

type Props = {
  id?: string;
  eyebrow?: string;
  headline: string;
  fomo?: string;
  sub: string;
  primary: Btn;
  secondary?: Btn;
  guarantee: string;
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
}: Props) {
  return (
    <SectionNavy id={id}>
      <div className={`container ${styles.wrap}`}>
        {eyebrow ? <span className="eyebrow eyebrow--onDark">{eyebrow}</span> : null}
        <h2 className={styles.headline}>{headline}</h2>
        {fomo ? <p className={styles.fomo}>{fomo}</p> : null}
        <p className={styles.sub}>{sub}</p>

        <div className={styles.ctaGroup}>
          {primary.external ? (
            <a
              href={primary.href}
              className={`btn btnOnDark ${styles.primary}`}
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
              className={`btn btnOnDark ${styles.primary}`}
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
                className="btn btnSecondaryOnDark"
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
                className="btn btnSecondaryOnDark"
                title={secondary.title}
                aria-label={secondary.title}
              >
                {secondary.label}
              </Link>
            )
          ) : null}
        </div>

        <p className={styles.guarantee}>{guarantee}</p>
      </div>
    </SectionNavy>
  );
}
