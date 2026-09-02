import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PANDUAN_FLAT, panduanNeighbors } from "@/lib/panduan/nav";
import { getPanduanContent } from "@/lib/panduan/content";
import styles from "../panduan.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return PANDUAN_FLAT.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = PANDUAN_FLAT.find((x) => x.slug === slug);
  if (!item) return {};
  return {
    title: `${item.title} — Panduan Humanis`,
    description: item.lead,
    alternates: { canonical: `/panduan/${item.slug}` },
    openGraph: {
      type: "article",
      url: `https://humanis.id/panduan/${item.slug}`,
      title: `${item.title} — Panduan Humanis`,
      description: item.lead,
    },
  };
}

export default async function PanduanPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = PANDUAN_FLAT.find((x) => x.slug === slug);
  if (!item) notFound();

  const html = getPanduanContent(item.slug);
  const { prev, next } = panduanNeighbors(item.slug);

  return (
    <article className={styles.article}>
      <p className={styles.crumb}>{item.cat}</p>
      <h1 className={styles.title}>{item.title}</h1>
      {item.lead ? <p className={styles.lead}>{item.lead}</p> : null}

      <div className={styles.body} dangerouslySetInnerHTML={{ __html: html }} />

      <nav className={styles.pager} aria-label="Navigasi halaman panduan">
        {prev ? (
          <Link className={styles.pagerLink} href={`/panduan/${prev.slug}`}>
            <span className={styles.pagerDir}>
              <ChevronLeft size={14} aria-hidden /> Sebelumnya
            </span>
            {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            className={`${styles.pagerLink} ${styles.pagerNext}`}
            href={`/panduan/${next.slug}`}
          >
            <span className={styles.pagerDir}>
              Selanjutnya <ChevronRight size={14} aria-hidden />
            </span>
            {next.title}
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
