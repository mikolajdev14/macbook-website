"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotionSafe } from "@/components/ui/useReducedMotionSafe";
import { PillButton } from "@/components/ui/PillButton";

const LINKS = [
  { label: "Overview", href: "#overview" },
  { label: "Display", href: "#display" },
  { label: "Apps", href: "#pro-apps" },
  { label: "Intelligence", href: "#intelligence" },
  { label: "Battery", href: "#battery" },
] as const;

export function Nav() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotionSafe();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      {/* Layer order: overlay 40, nav 50, grain 60. The nav has to stay above
          the overlay so the close control is never buried under it. */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 pt-5 md:pt-6">
        <nav
          aria-label="Primary"
          className="pointer-events-auto mx-auto flex w-max max-w-[calc(100vw-2rem)] items-center gap-1 rounded-full bg-white/[0.055] px-2 py-2 backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_0_0_1px_var(--hairline),inset_0_1px_0_rgba(255,255,255,0.14),0_24px_60px_-30px_rgba(0,0,0,0.9)]"
        >
          <a
            href="#overview"
            aria-label="MacBook Pro overview"
            className="flex size-10 items-center justify-center rounded-full transition-opacity duration-500 ease-out-expo hover:opacity-60"
          >
            <Image src="/logo.svg" alt="" width={17} height={17} priority />
          </a>

          <ul className="hidden items-center lg:flex">
            {LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="inline-flex h-10 items-center rounded-full px-4 text-[13px] font-medium tracking-[-0.005em] text-foreground/70 transition-colors duration-500 ease-out-expo hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <span
            aria-hidden="true"
            className="mx-1 hidden h-5 w-px bg-white/10 lg:block"
          />

          <a
            href="#configure"
            aria-label="Search"
            className="flex size-10 items-center justify-center rounded-full opacity-70 transition-opacity duration-500 ease-out-expo hover:opacity-100"
          >
            <Image src="/search.svg" alt="" width={16} height={16} />
          </a>
          <a
            href="#configure"
            aria-label="Shopping bag"
            className="flex size-10 items-center justify-center rounded-full opacity-70 transition-opacity duration-500 ease-out-expo hover:opacity-100"
          >
            <Image src="/cart.svg" alt="" width={16} height={16} />
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="nav-overlay"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative flex size-10 items-center justify-center rounded-full text-foreground lg:hidden"
          >
            {/* Two rules that rotate into an X rather than swapping icons. */}
            <span
              aria-hidden="true"
              className={`absolute h-px w-4 bg-current transition-transform duration-500 ease-glide ${
                open ? "translate-y-0 rotate-45" : "-translate-y-[3px]"
              }`}
            />
            <span
              aria-hidden="true"
              className={`absolute h-px w-4 bg-current transition-transform duration-500 ease-glide ${
                open ? "translate-y-0 -rotate-45" : "translate-y-[3px]"
              }`}
            />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="nav-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#060607]/85 backdrop-blur-3xl lg:hidden"
          >
            <div className="flex h-[100dvh] flex-col justify-center px-6 pb-16 pt-28">
              <ul>
                {LINKS.map((link, index) => (
                  <li key={link.label} className="overflow-hidden">
                    <motion.a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      initial={reduce ? false : { y: "110%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.75,
                        delay: reduce ? 0 : 0.08 + index * 0.055,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="display-type block py-2 text-[clamp(2.4rem,11vw,3.6rem)] text-foreground"
                    >
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>

              <motion.div
                initial={reduce ? false : { y: 28, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.75,
                  delay: reduce ? 0 : 0.42,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mt-12"
              >
                <PillButton href="#configure">Configure</PillButton>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
