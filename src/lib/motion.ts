// Shared motion vocabulary. Every animation in the template takes its easing from here
// and its duration through `mt()` from usePrefs(), so turning animations off makes
// every timeline finish at once instead of leaving things half-drawn.
// The same curves are CSS variables in src/styles/globals.css (--ease-*).

type Bezier = [number, number, number, number];

export const ease = {
  /** Most movement: headings, word swaps, digit rolls, the marquee snap */
  osmo: [0.625, 0.05, 0, 1] as Bezier,
  /** Small fade-ups and incoming pages */
  energy: [0.32, 0.72, 0, 1] as Bezier,
  /** Opacity and blur */
  fade: [0.25, 0.1, 0.25, 1] as Bezier,
  /** Panels and detail text */
  smooth: [0.38, 0.005, 0.215, 1] as Bezier,
  /** Page transition stripes and the preloader */
  wipe: [0.65, 0.01, 0.05, 0.99] as Bezier,
};

export const duration = {
  fast: 0.2,
  medium: 0.45,
  long: 0.8,
};

/** Stand-in duration used when animations are off: short enough to be instant, long enough to fire callbacks */
export const INSTANT = 0.00001;
