"use client";

import dynamic from "next/dynamic";
import { useCallback, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { PillButton } from "@/components/ui/PillButton";
import { StageFallback } from "@/components/three/StageFallback";
import { useReducedMotionSafe } from "@/components/ui/useReducedMotionSafe";

const MacbookStage = dynamic(() => import("@/components/three/MacbookStage"), {
  ssr: false,
  loading: () => null,
});

const BEATS = [
  {
    id: "power",
    title: (
      <>
        Serious power.
        <br />
        Barely any weight.
      </>
    ),
    plain: "Serious power. Barely any weight.",
    body: "MacBook Pro with M4, M4 Pro, and M4 Max. Up to 24 hours of battery in a 3.4 pound body.",
  },
  {
    id: "display",
    title: <>Liquid Retina XDR.</>,
    plain: "Liquid Retina XDR.",
    body: "1600 nits of peak HDR brightness, and up to 1000 nits when you take it outside.",
  },
  {
    id: "thin",
    title: <>Thin, and unbothered.</>,
    plain: "Thin, and unbothered.",
    body: "0.61 inches closed. Two Thunderbolt 5 ports, HDMI, SDXC, and MagSafe still fit.",
  },
] as const;

export function Hero() {
  const reduce = useReducedMotionSafe();
  const wrapper = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [ready, setReady] = useState(false);
  const handleReady = useCallback(() => setReady(true), []);

  // The render loop only runs while the stage is anywhere near the viewport.
  const stageInView = useInView(stage, { margin: "300px 0px 300px 0px" });

  const { scrollYProgress } = useScroll({
    target: wrapper,
    offset: ["start start", "end end"],
  });

  // Beat one holds the only links in the stack, so it has to stop swallowing
  // clicks once it has faded out. One state flip at the threshold, not one
  // per scroll frame.
  const [leadInteractive, setLeadInteractive] = useState(true);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    progress.current = value;
    const interactive = value <= 0.3;
    setLeadInteractive((current) =>
      current === interactive ? current : interactive,
    );
  });

  // Every opacity ramp states a stop at 0 and at 1. Leaving the domain open
  // at either end lets the interpolation keep travelling past the last stop.
  const beatOne = {
    opacity: useTransform(scrollYProgress, [0, 0.2, 0.3, 1], [1, 1, 0, 0]),
    y: useTransform(scrollYProgress, [0, 0.3], [0, -70]),
  };
  const beatTwo = {
    opacity: useTransform(
      scrollYProgress,
      [0, 0.33, 0.42, 0.56, 0.64, 1],
      [0, 0, 1, 1, 0, 0],
    ),
    y: useTransform(scrollYProgress, [0.33, 0.64], [70, -70]),
  };
  const beatThree = {
    opacity: useTransform(scrollYProgress, [0, 0.69, 0.78, 1], [0, 0, 1, 1]),
    y: useTransform(scrollYProgress, [0.69, 1], [70, 0]),
  };

  if (reduce) {
    return <StaticHero />;
  }

  return (
    <section
      id="overview"
      aria-labelledby="hero-title"
      className="relative bg-background"
    >
      <div ref={wrapper} className="relative h-[320vh]">
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
          {/* Ambient stage light behind the product. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 size-[min(130vw,1200px)] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 [background:radial-gradient(circle,rgba(92,112,164,0.26)_0%,rgba(6,6,7,0)_62%)]"
          />

          <div className="relative mx-auto grid h-full max-w-[1400px] grid-rows-[auto_minmax(0,1fr)] px-4 pt-20 pb-4 md:grid-cols-[minmax(0,43%)_minmax(0,57%)] md:grid-rows-1 md:items-center md:gap-10 md:px-10 md:pt-24 md:pb-0">
            {/* Copy column. Beats cross-fade in place as the model turns. */}
            <div className="relative z-10 min-h-[17.5rem] md:min-h-[23rem]">
              <motion.div
                style={beatOne}
                className={`absolute inset-x-0 top-0 will-change-transform ${
                  leadInteractive ? "" : "pointer-events-none"
                }`}
              >
                <p className="inline-flex items-center rounded-full bg-white/[0.06] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-muted shadow-[inset_0_0_0_1px_var(--hairline)]">
                  MacBook Pro
                </p>
                <h1
                  id="hero-title"
                  className="display-type mt-5 text-[clamp(2.5rem,6.2vw,4.9rem)] text-foreground"
                >
                  {BEATS[0].title}
                </h1>
                <p className="mt-5 max-w-[34ch] text-[15px] leading-relaxed text-muted md:text-base">
                  {BEATS[0].body}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <PillButton href="#configure">Configure</PillButton>
                  <PillButton href="#pro-apps" variant="ghost">
                    See it work
                  </PillButton>
                </div>
              </motion.div>

              {[beatTwo, beatThree].map((style, index) => {
                const beat = BEATS[index + 1];
                return (
                  <motion.div
                    key={beat.id}
                    style={style}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 will-change-transform"
                  >
                    <h2 className="display-type text-[clamp(2.1rem,5vw,4.1rem)] text-foreground">
                      {beat.title}
                    </h2>
                    <p className="mt-5 max-w-[32ch] text-[15px] leading-relaxed text-muted md:text-base">
                      {beat.body}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Product column. */}
            <div ref={stage} className="relative min-h-0 self-stretch">
              <StageFallback visible={!ready} />
              <MacbookStage
                progress={progress}
                active={stageInView}
                onReady={handleReady}
              />
            </div>
          </div>
        </div>
      </div>

      {/* The overlaid beats are aria-hidden so they are announced once, here,
          in reading order. */}
      <div className="sr-only">
        {BEATS.slice(1).map((beat) => (
          <div key={beat.id}>
            <h2>{beat.plain}</h2>
            <p>{beat.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/**
 * Reduced-motion build: same content, no scroll choreography. The model holds
 * its opening pose and the supporting beats become a static band.
 */
function StaticHero() {
  const progress = useRef(0);
  const [ready, setReady] = useState(false);
  const handleReady = useCallback(() => setReady(true), []);

  return (
    <section
      id="overview"
      aria-labelledby="hero-title"
      className="bg-background"
    >
      <div className="mx-auto grid min-h-[100dvh] max-w-[1400px] grid-rows-[auto_minmax(18rem,1fr)] gap-6 px-4 pt-20 pb-10 md:grid-cols-[minmax(0,43%)_minmax(0,57%)] md:grid-rows-1 md:items-center md:gap-10 md:px-10 md:pt-24">
        <div>
          <p className="inline-flex items-center rounded-full bg-white/[0.06] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-muted shadow-[inset_0_0_0_1px_var(--hairline)]">
            MacBook Pro
          </p>
          <h1
            id="hero-title"
            className="display-type mt-5 text-[clamp(2.5rem,6.2vw,4.9rem)]"
          >
            {BEATS[0].title}
          </h1>
          <p className="mt-5 max-w-[34ch] text-base leading-relaxed text-muted">
            {BEATS[0].body}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <PillButton href="#configure">Configure</PillButton>
            <PillButton href="#pro-apps" variant="ghost">
              See it work
            </PillButton>
          </div>
        </div>
        <div className="relative min-h-[18rem] self-stretch">
          <StageFallback visible={!ready} />
          <MacbookStage
            progress={progress}
            active
            still
            onReady={handleReady}
          />
        </div>
      </div>

      <div className="mx-auto grid max-w-[1400px] gap-12 px-4 pb-24 md:grid-cols-2 md:px-10">
        {BEATS.slice(1).map((beat) => (
          <div key={beat.id}>
            <h2 className="display-type text-[clamp(1.9rem,3.4vw,2.8rem)]">
              {beat.title}
            </h2>
            <p className="mt-4 max-w-[36ch] text-base leading-relaxed text-muted">
              {beat.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
