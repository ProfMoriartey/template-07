"use client";

import "lenis/dist/lenis.css";
import { ReactLenis } from "lenis/react";
import { usePrefs } from "~/lib/prefs";

// Smooth scrolling with Lenis. Turned off (native scrolling) when animations are off.
export default function SmoothScroll() {
  const { reducedMotion } = usePrefs();
  if (reducedMotion) return null;
  return (
    <ReactLenis
      root
      options={{ lerp: 0.1, smoothWheel: true, anchors: false }}
    />
  );
}
