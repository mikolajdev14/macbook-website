"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

const getSnapshot = () => window.matchMedia(QUERY).matches;
const getServerSnapshot = () => false;

/**
 * Reduced-motion preference, read in a way that survives hydration.
 *
 * Reading `matchMedia` during the first client render makes the client
 * disagree with the server-rendered HTML, which is fatal when a component
 * branches its whole tree on the result. `useSyncExternalStore` hydrates with
 * the server snapshot and then re-renders with the real value, which is
 * exactly the handover this needs.
 */
export function useReducedMotionSafe(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
