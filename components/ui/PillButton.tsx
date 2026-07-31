"use client";

import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useReducedMotionSafe } from "@/components/ui/useReducedMotionSafe";
import type { PointerEvent, ReactNode } from "react";
import { useRef } from "react";

type PillButtonProps = {
  children: ReactNode;
  href: string;
  variant?: "solid" | "ghost";
  className?: string;
  /** Renders the nested circular trailing glyph. */
  withGlyph?: boolean;
};

const surfaces = {
  solid:
    "bg-foreground text-[#060607] shadow-[0_18px_50px_-24px_rgba(245,245,247,0.55)]",
  ghost:
    "bg-white/[0.045] text-foreground shadow-[inset_0_0_0_1px_var(--hairline-strong),inset_0_1px_0_rgba(255,255,255,0.12)]",
} as const;

const glyphSurfaces = {
  solid: "bg-[#060607]/10 text-[#060607]",
  ghost: "bg-white/10 text-foreground",
} as const;

/**
 * Primary call to action. The trailing arrow lives inside its own circular
 * well flush with the pill's inner padding, and the whole control is
 * magnetically attracted to the cursor (feedback, so it is disabled for
 * reduced-motion users and for coarse pointers that have no hover state).
 */
export function PillButton({
  children,
  href,
  variant = "solid",
  className = "",
  withGlyph = true,
}: PillButtonProps) {
  const reduce = useReducedMotionSafe();
  const ref = useRef<HTMLAnchorElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 22, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 220, damping: 22, mass: 0.6 });

  const handleMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (reduce || event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * 0.22);
    y.set((event.clientY - (rect.top + rect.height / 2)) * 0.32);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      onBlur={reset}
      style={{ x: springX, y: springY }}
      className={`group inline-flex min-h-11 w-max items-center gap-3 rounded-full py-2.5 pl-6 ${
        withGlyph ? "pr-2.5" : "pr-6"
      } text-[15px] font-medium tracking-[-0.01em] transition-[transform,background-color] duration-500 ease-[var(--ease-glide)] active:scale-[0.97] ${
        surfaces[variant]
      } ${className}`}
    >
      <span className="whitespace-nowrap">{children}</span>
      {withGlyph ? (
        <span
          aria-hidden="true"
          className={`flex size-8 shrink-0 items-center justify-center rounded-full transition-transform duration-500 ease-[var(--ease-glide)] group-hover:translate-x-1 group-hover:-translate-y-px group-hover:scale-105 ${glyphSurfaces[variant]}`}
        >
          <ArrowUpRightIcon size={15} weight="light" />
        </span>
      ) : null}
    </motion.a>
  );
}
