import type { ReactNode } from "react";

type KickerProps = {
  children: ReactNode;
  className?: string;
};

/**
 * The line that sits above a section heading.
 *
 * Deliberately undecorated: sentence case, normal tracking, no pill and no
 * rule. A short line of real copy carries the same context an uppercase
 * micro-badge would, and reads as writing rather than as chrome.
 */
export function Kicker({ children, className = "" }: KickerProps) {
  return (
    <p
      className={`text-[13px] font-medium leading-snug tracking-[-0.005em] text-muted md:text-sm ${className}`}
    >
      {children}
    </p>
  );
}
