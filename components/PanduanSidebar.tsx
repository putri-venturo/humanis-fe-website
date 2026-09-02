"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, List, X } from "lucide-react";
import { PANDUAN_GROUPS } from "@/lib/panduan/nav";
import styles from "./PanduanSidebar.module.css";

export default function PanduanSidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const activeSlug = pathname.replace(/^\/panduan\/?/, "");
  const activeCat =
    PANDUAN_GROUPS.find((g) => g.items.some((i) => i.slug === activeSlug))?.cat ?? null;

  // Only the category holding the current page is expanded by default.
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() =>
    activeCat ? { [activeCat]: true } : {},
  );

  // Keep the active category open as the reader navigates between pages.
  useEffect(() => {
    if (activeCat) setExpanded((prev) => (prev[activeCat] ? prev : { ...prev, [activeCat]: true }));
  }, [activeCat]);

  const toggleCat = (cat: string) =>
    setExpanded((prev) => ({ ...prev, [cat]: !prev[cat] }));

  return (
    <>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls="panduan-nav"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X size={18} aria-hidden /> : <List size={18} aria-hidden />}
        {open ? "Tutup daftar isi" : "Daftar isi panduan"}
      </button>

      <nav
        id="panduan-nav"
        className={`${styles.side} ${open ? styles.sideOpen : ""}`}
        aria-label="Daftar isi panduan"
        data-lenis-prevent
      >
        <div className={styles.brand}>Panduan Humanis</div>

        {PANDUAN_GROUPS.map((group) => {
          const isOpen = !!expanded[group.cat];
          const panelId = `panduan-cat-${group.cat.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`;
          return (
            <div key={group.cat} className={styles.group}>
              <button
                type="button"
                className={styles.groupTitle}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleCat(group.cat)}
              >
                <span>{group.cat}</span>
                <ChevronDown
                  size={15}
                  className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`}
                  aria-hidden
                />
              </button>

              <div id={panelId} className={styles.groupItems} hidden={!isOpen}>
                {group.items.map((item) => {
                  const active = item.slug === activeSlug;
                  return (
                    <Link
                      key={item.slug}
                      href={`/panduan/${item.slug}`}
                      className={`${styles.link} ${active ? styles.linkActive : ""}`}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      title={item.label}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>
    </>
  );
}
