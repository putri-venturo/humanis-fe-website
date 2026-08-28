"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/motion";

/**
 * Infinite ambient float for card icons (`y:[0,-4,0]`, repeat: Infinity).
 * Strict typing via `as const` on ease. Stops on reduced-motion.
 */
export default function AmbientIcon({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = usePrefersReducedMotion();

  return (
    <motion.span
      className={className}
      style={{ display: "inline-flex" }}
      animate={reduced ? undefined : { y: [0, -4, 0] }}
      transition={
        reduced
          ? undefined
          : { duration: 3, repeat: Infinity, ease: "easeInOut" as const, delay }
      }
    >
      {children}
    </motion.span>
  );
}
