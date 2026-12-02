"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { usePrefs } from "~/lib/prefs";

// Thin bar along the bottom of the screen that fills as you read, in the project's colour.
export default function ReadingProgress({ color }: { color: string }) {
  const { reducedMotion } = usePrefs();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 40,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 bottom-0 z-[400] h-1 origin-left"
      style={{
        scaleX: reducedMotion ? scrollYProgress : smooth,
        backgroundColor: color,
      }}
    />
  );
}
