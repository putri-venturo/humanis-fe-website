"use client";

import { motion } from "framer-motion";
import {
  revealParent,
  revealChild,
  useScrollDirection,
  usePrefersReducedMotion,
  viewportConfig,
} from "@/lib/motion";

/**
 * Framer Motion scroll-reveal — UNIDIRECTIONAL (down only).
 * Guarded by useScrollDirection: reveal fires only while scrolling down.
 * No `once: true`, no reverse. Reduced-motion => plain (no translate).
 */
export function RevealGroup({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const dir = useScrollDirection();
  const reduced = usePrefersReducedMotion();

  return (
    <motion.div
      className={className}
      variants={revealParent}
      initial="hidden"
      whileInView={dir === "down" || reduced ? "show" : undefined}
      viewport={viewportConfig}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li" | "article" | "section";
}) {
  const MotionTag = motion[as];
  return (
    <MotionTag className={className} variants={revealChild}>
      {children}
    </MotionTag>
  );
}
