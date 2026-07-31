"use client";

import { useInView } from "motion/react";
import { useEffect, useRef } from "react";

type AutoVideoProps = {
  src: string;
  poster: string;
  className?: string;
  /** Accessible description. Decorative loops should pass an empty string. */
  label?: string;
};

/**
 * A muted background loop that only downloads and plays while it is on
 * screen. Nothing on this page autoplays off-screen, which keeps the video
 * budget close to what the visitor actually watches.
 */
export function AutoVideo({
  src,
  poster,
  className = "",
  label = "",
}: AutoVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { margin: "120px 0px 120px 0px" });

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    if (inView) {
      if (!video.src) video.src = src;
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [inView, src]);

  return (
    <video
      ref={ref}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      className={className}
    />
  );
}
