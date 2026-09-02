import type { ReactNode } from "react";
import PanduanSidebar from "@/components/PanduanSidebar";
import styles from "./panduan.module.css";

export default function PanduanLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`container ${styles.shell}`}>
      <PanduanSidebar />
      <div className={styles.content}>{children}</div>
    </div>
  );
}
