import styles from "./AuroraBackground.module.css";

type Props = {
  /** Extra class for positioning tweaks from the host section. */
  className?: string;
};

/**
 * Decorative aurora backdrop — soft brand-hued light blobs that drift
 * smoothly behind hero content. Pure CSS animation (GPU transforms),
 * respects prefers-reduced-motion. Purely presentational.
 */
export default function AuroraBackground({ className }: Props) {
  return (
    <div className={`${styles.aurora} ${className ?? ""}`} aria-hidden="true">
      <span className={styles.blob} data-blob="1" />
      <span className={styles.blob} data-blob="2" />
      <span className={styles.blob} data-blob="3" />
      <span className={styles.blob} data-blob="4" />
    </div>
  );
}
