"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { Reveal } from "@/components/ui/Reveal";
import { useReducedMotionSafe } from "@/components/ui/useReducedMotionSafe";

/**
 * The panel starts switched off and the scroll turns it on: the glass goes
 * from crushed black to full output, the light spills past the bezel onto the
 * page, the headline is lit by it, and the counter climbs to peak brightness.
 *
 * The section demonstrates the claim instead of printing it over a photo.
 *
 * Everything on the ramp is opacity or transform, so the whole scene stays on
 * the compositor. Nothing animates a filter across the panel.
 */

/** Light thrown off the glass and onto the page behind it. */
const SPILL =
  "radial-gradient(closest-side, rgba(206,220,255,0.34) 0%, rgba(104,128,214,0.2) 44%, rgba(6,6,7,0) 78%)";

/** Specular bloom sitting on the glass once it is driven hard. */
const BLOOM =
  "radial-gradient(125% 120% at 32% 20%, rgba(255,255,255,0.46) 0%, rgba(150,174,255,0.24) 40%, rgba(0,0,0,0) 74%)";

const PEAK_NITS = 1600;

export function Display() {
  const reduce = useReducedMotionSafe();
  const wrapper = useRef<HTMLElement>(null);

  // Measured across entry and exit rather than across the pin, so the range is
  // well defined at every breakpoint. The section is only pinned from md up;
  // below that it is a normal-height block and a pin-relative offset would
  // divide by a travel of roughly zero.
  const { scrollYProgress } = useScroll({
    target: wrapper,
    offset: ["start end", "end start"],
  });

  // Pinned window for the 210vh desktop section is progress 0.32 to 0.68.
  // The ramp sits inside it and leaves a hold at full output to read on.
  const power = useTransform(scrollYProgress, [0.34, 0.6], [0, 1]);

  const crush = useTransform(power, [0, 1], [0.94, 0.04]);
  const bloom = useTransform(power, [0, 0.34, 0.56, 1], [0, 0.12, 0.62, 0.34]);
  const spillOpacity = useTransform(power, [0, 0.4, 1], [0, 0.28, 1]);
  const spillScale = useTransform(power, [0, 1], [0.82, 1.06]);
  const sweepX = useTransform(power, [0.12, 0.72], ["-70%", "300%"]);
  const sweepOpacity = useTransform(power, [0.1, 0.24, 0.6, 0.76], [0, 1, 1, 0]);
  const meterScale = useTransform(power, [0, 1], [0.015, 1]);
  const nits = useTransform(power, (value) =>
    Math.round(value * PEAK_NITS).toLocaleString("en-US"),
  );

  // Dim to lit. Both ends clear AA on the page background, so the copy is
  // never parked at an unreadable contrast while the ramp runs.
  const headlineColor = useTransform(power, [0, 0.78], ["#8e8e94", "#f5f5f7"]);

  if (reduce) {
    return <StaticDisplay />;
  }

  return (
    <section
      id="display"
      ref={wrapper}
      aria-labelledby="display-title"
      className="relative bg-background md:h-[210vh]"
    >
      <div className="flex items-center py-24 md:sticky md:top-0 md:h-[100dvh] md:overflow-hidden md:py-24">
        <Scene
          crush={{ opacity: crush }}
          bloom={{ opacity: bloom }}
          sweep={{ x: sweepX, opacity: sweepOpacity }}
          spill={{ opacity: spillOpacity, scale: spillScale }}
          headline={{ color: headlineColor }}
          meter={{ scaleX: meterScale }}
          nits={nits}
        />
      </div>
    </section>
  );
}

/**
 * Reduced-motion build: the panel is already on, at peak, in a normal-height
 * section. Same content, no ramp and no pin.
 */
function StaticDisplay() {
  return (
    <section
      id="display"
      aria-labelledby="display-title"
      className="bg-background py-28 md:py-40"
    >
      <Scene
        crush={{ opacity: 0.04 }}
        bloom={{ opacity: 0.34 }}
        sweep={{ opacity: 0 }}
        spill={{ opacity: 1, scale: 1.06 }}
        headline={{ color: "#f5f5f7" }}
        meter={{ scaleX: 1 }}
        nits={PEAK_NITS.toLocaleString("en-US")}
      />
    </section>
  );
}

type SceneProps = {
  crush: MotionStyle;
  bloom: MotionStyle;
  sweep: MotionStyle;
  spill: MotionStyle;
  headline: MotionStyle;
  meter: MotionStyle;
  /** Live count, or the settled figure on the static build. */
  nits: MotionStyle["opacity"] | string;
};

function Scene({
  crush,
  bloom,
  sweep,
  spill,
  headline,
  meter,
  nits,
}: SceneProps) {
  return (
    <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-14 px-4 md:grid-cols-12 md:gap-14 md:px-10">
      <div className="md:col-span-5">
        <Reveal>
          <p className="inline-flex items-center rounded-full bg-white/[0.06] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-muted shadow-[inset_0_0_0_1px_var(--hairline)]">
            Liquid Retina XDR
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <motion.h2
            id="display-title"
            style={headline}
            className="display-type mt-5 text-[clamp(2.2rem,5.6vw,4.4rem)]"
          >
            Extreme
            <br />
            dynamic range.
          </motion.h2>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mt-6 max-w-[40ch] text-[15px] leading-relaxed text-muted md:text-base">
            1600 nits of peak HDR brightness, ProMotion refresh up to 120Hz, and
            an optional nano-texture finish that takes glare out of a bright
            room.
          </p>
        </Reveal>

        {/* Readout. Decorative: the same figures are already in the prose
            above, so a screen reader gets them once, in a sentence. */}
        <Reveal delay={0.18}>
          <div aria-hidden="true" className="mt-10 max-w-[24rem]">
            <div className="flex items-baseline gap-2.5">
              <motion.span className="display-type text-[clamp(2.4rem,4.6vw,3.4rem)] tabular-nums">
                {nits}
              </motion.span>
              <span className="text-sm text-muted">nits peak</span>
            </div>

            <div className="mt-5 h-px w-full bg-white/10">
              <motion.div
                style={meter}
                className="h-full w-full origin-left bg-foreground will-change-transform"
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
              <span>120Hz ProMotion</span>
              <span>Nano-texture option</span>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.1} className="md:col-span-7">
        <div className="relative">
          <motion.div
            aria-hidden="true"
            style={{ ...spill, backgroundImage: SPILL }}
            className="pointer-events-none absolute -inset-x-[16%] -inset-y-[26%] will-change-transform"
          />

          <div className="bezel relative">
            <div className="bezel-core relative aspect-[16/10]">
              <Image
                src="/screen.png"
                alt="The macOS desktop rendered on a Liquid Retina XDR display"
                fill
                sizes="(max-width: 768px) 92vw, 58vw"
                className="object-cover"
              />

              {/* Panel off, then driven to full. */}
              <motion.div
                aria-hidden="true"
                style={crush}
                className="absolute inset-0 bg-[#060607]"
              />
              <motion.div
                aria-hidden="true"
                style={{ ...bloom, backgroundImage: BLOOM }}
                className="absolute inset-0 mix-blend-screen"
              />
              {/* Specular pass across the glass as it comes up. */}
              <motion.div
                aria-hidden="true"
                style={sweep}
                className="absolute -inset-y-[25%] left-0 w-[24%] -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent mix-blend-screen will-change-transform"
              />
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
