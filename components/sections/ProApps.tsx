"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotionSafe } from "@/components/ui/useReducedMotionSafe";

const APPS = [
  {
    name: "Adobe Photoshop",
    line: "Composite a stack of retouched layers without waiting on a preview.",
    image: "/performance2.png",
    alt: "A layered composite of dancers open in Adobe Photoshop",
  },
  {
    name: "DaVinci Resolve",
    line: "Grade high resolution timelines and scrub them in real time.",
    image: "/performance1.png",
    alt: "A colour grading timeline and scopes in DaVinci Resolve",
  },
  {
    name: "Blender",
    line: "Drag a geometry node and watch the viewport keep up.",
    image: "/performance3.png",
    alt: "A procedural city built with geometry nodes in Blender",
  },
  {
    name: "Adobe Lightroom",
    line: "Cull and edit a full shoot without leaving the viewer.",
    image: "/performance4.png",
    alt: "A portrait being colour corrected in Adobe Lightroom",
  },
  {
    name: "TouchDesigner",
    line: "Run a live visual patch while you rewire it.",
    image: "/performance7.png",
    alt: "A generative visual patch running in TouchDesigner",
  },
] as const;

export function ProApps() {
  const reduce = useReducedMotionSafe();
  const wrapper = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (!track.current || !viewport.current) return;
      setTravel(
        Math.max(0, track.current.scrollWidth - viewport.current.clientWidth),
      );
    };

    measure();
    const observer = new ResizeObserver(measure);
    if (track.current) observer.observe(track.current);
    if (viewport.current) observer.observe(viewport.current);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: wrapper,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -travel]);

  const header = (
    <header className="mx-auto w-full max-w-[1400px] px-4 md:px-10">
      <p className="inline-flex items-center rounded-full bg-white/[0.06] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-muted shadow-[inset_0_0_0_1px_var(--hairline)]">
        Pro apps
      </p>
      <h2
        id="pro-apps-title"
        className="display-type mt-5 max-w-[18ch] text-[clamp(2rem,5.4vw,4.4rem)]"
      >
        The work you actually do.
      </h2>
    </header>
  );

  const cards = APPS.map((app) => (
    <article
      key={app.name}
      className="w-[82vw] shrink-0 snap-center sm:w-[58vw] lg:w-[46vw] xl:w-[38vw]"
    >
      <div className="bezel">
        <div className="bezel-core relative aspect-[16/10]">
          <Image
            src={app.image}
            alt={app.alt}
            fill
            sizes="(max-width: 640px) 82vw, (max-width: 1280px) 58vw, 38vw"
            className="object-cover"
          />
        </div>
      </div>
      <div className="mt-5 px-1">
        <h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
          {app.name}
        </h3>
        <p className="mt-1.5 max-w-[38ch] text-sm leading-relaxed text-muted">
          {app.line}
        </p>
      </div>
    </article>
  ));

  if (reduce) {
    return (
      <section
        id="pro-apps"
        aria-labelledby="pro-apps-title"
        className="bg-background py-28 md:py-36"
      >
        {header}
        <div className="mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-6 md:px-10">
          {cards}
        </div>
      </section>
    );
  }

  return (
    <section
      id="pro-apps"
      ref={wrapper}
      aria-labelledby="pro-apps-title"
      className="relative bg-background"
      style={{ height: `calc(100dvh + ${travel}px)` }}
    >
      <div className="sticky top-0 flex h-[100dvh] flex-col justify-center overflow-hidden py-20">
        {header}
        <div ref={viewport} className="mt-12 overflow-hidden md:mt-16">
          <motion.div
            ref={track}
            style={{ x }}
            className="flex w-max gap-6 px-4 will-change-transform md:gap-8 md:px-10"
          >
            {cards}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
