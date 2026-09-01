import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import AuroraBackground from "./AuroraBackground";
import styles from "./InnerHero.module.css";

type Cta = { label: string; href: string; title: string; microcopy?: string };

type Props = {
  crumb?: string;
  eyebrow?: string;
  headline: ReactNode;
  sub: string;
  children?: ReactNode;
  primary?: Cta;
  secondary?: Cta;
  trustLine?: string;
};

/**
 * Inner-page header — TEXT ONLY, no heroImage.
 * Single column, centered (generator SKILL.md GATE 3.9).
 */
export default function InnerHero({
  crumb,
  eyebrow,
  headline,
  sub,
  children,
  primary,
  secondary,
  trustLine,
}: Props) {
  return (
    <section className={styles.hero}>
      <AuroraBackground />

      <div className={`container ${styles.wrap}`}>
        <div className={styles.inner}>
          {crumb ? (
            <nav className={styles.breadcrumb} aria-label="Remah roti">
              <Link href="/" title="Kembali ke Beranda Humanis" aria-label="Kembali ke Beranda Humanis">
                Beranda
              </Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span aria-current="page">{crumb}</span>
            </nav>
          ) : null}

          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          <h1 className={styles.headline}>{headline}</h1>
          <p className={styles.sub}>{sub}</p>
        </div>

        {children ? <div className={styles.extra}>{children}</div> : null}

        {primary || trustLine ? (
          <div className={styles.inner}>
            {primary ? (
              <div className={`btnGroup ${styles.ctas}`}>
                <span className={styles.ctaStack}>
                  <Link
                    href={primary.href}
                    className="btn btnPrimary"
                    title={primary.title}
                    aria-label={primary.title}
                  >
                    {primary.label}
                  </Link>
                  {primary.microcopy ? (
                    <span className="microcopy">{primary.microcopy}</span>
                  ) : null}
                </span>
                {secondary ? (
                  <Link
                    href={secondary.href}
                    className="btn btnSecondary"
                    title={secondary.title}
                    aria-label={secondary.title}
                  >
                    {secondary.label}
                  </Link>
                ) : null}
              </div>
            ) : null}

            {trustLine ? <p className={styles.trustLine}>{trustLine}</p> : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
