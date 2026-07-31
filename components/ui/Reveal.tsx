"use client";

import { motion } from "motion/react";
import { useReducedMotionSafe } from "@/components/ui/useReducedMotionSafe";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Stagger offset in seconds. Used to sequence siblings. */
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "span";
};

/**
 * Entry choreography for scroll-revealed content: a heavy, slightly blurred
 * rise that resolves into focus. Communicates reading order, so it fires once
 * per element and collapses to a no-op under reduced motion.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotionSafe();
  const Tag = motion[as];

  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y: 44, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.25 }}
      transition={
        reduce
          ? { duration: 0 }
          : { duration: 0.95, delay, ease: [0.16, 1, 0.3, 1] }
      }
    >
      {children}
    </Tag>
  );
}
