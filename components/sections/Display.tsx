"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotionSafe } from "@/components/ui/useReducedMotionSafe";

/**
 * Zoom parallax. The wallpaper pulls back as the section passes, which reads
 * as the panel receding into the page rather than sitting on top of it.
 */
export function Display() {
  const reduce = useReducedMotionSafe();
  const wrapper = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: wrapper,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1.32, 1]);
  const copyY = useTransform(scrollYProgress, [0.25, 0.75], [70, -70]);
  const copyOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.42, 0.66, 0.84, 1],
    [0, 0, 1, 1, 0, 0],
  );

  return (
    <section
      id="display"
      ref={wrapper}
      aria-labelledby="display-title"
      className={`relative bg-background ${
        reduce ? "h-[100dvh]" : "h-[190vh]"
      }`}
    >
      {/* Without the parallax there is nothing to scrub, so the section
          collapses to one screen instead of leaving dead scroll behind. */}
      <div className="sticky top-0 h-[100dvh] overflow-hidden">
        <motion.div
          style={reduce ? undefined : { scale }}
          className="absolute inset-0 will-change-transform"
        >
          <Image
            src="/screen.png"
            alt="The macOS desktop rendered on a Liquid Retina XDR display"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>

        {/* Scrim: the copy below has to clear WCAG AA over a photograph. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#060607] via-[#060607]/70 to-[#060607]/25"
        />

        <div className="relative mx-auto flex h-full max-w-[1400px] items-end px-4 pb-20 md:items-center md:px-10 md:pb-0">
          <motion.div
            style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}
            className="max-w-[46rem] will-change-transform"
          >
            <h2
              id="display-title"
              className="display-type text-[clamp(2.4rem,7vw,5.6rem)]"
            >
              Extreme
              <br />
              dynamic range.
            </h2>
            <p className="mt-6 max-w-[42ch] text-base leading-relaxed text-foreground/80 md:text-lg">
              1600 nits of peak HDR brightness, ProMotion refresh up to 120Hz,
              and an optional nano-texture finish that takes glare out of a
              bright room.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
