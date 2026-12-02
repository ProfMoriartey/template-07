"use client";

import { motion, useInView } from "framer-motion";
import { useLayoutEffect, useRef, useState } from "react";
import { ease } from "~/lib/motion";
import { usePrefs, useIntroDone } from "~/lib/prefs";

// Splits a heading into its rendered lines and slides each line up out of a mask,
// 0.9 s on the osmo ease with 0.075 s between lines. Once it has played the heading is
// plain text again, so it reflows normally on resize. With animations off it's plain text.

interface LineRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  id?: string;
  delay?: number;
  /** Wait for the preloader before playing (for headings in the first screen) */
  afterIntro?: boolean;
}

export default function LineReveal({
  text,
  as: Tag = "h2",
  className = "",
  id,
  delay = 0,
  afterIntro = false,
}: LineRevealProps) {
  const { reducedMotion, mt } = usePrefs();
  const introDone = useIntroDone();
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const [lines, setLines] = useState<string[] | null>(null);
  const [done, setDone] = useState(false);
  const words = text.split(" ");

  // Group words into lines by measuring where each one lands
  useLayoutEffect(() => {
    if (reducedMotion || done || !ref.current) return;
    const measure = () => {
      const spans = Array.from(
        ref.current?.querySelectorAll<HTMLElement>("[data-word]") ?? [],
      );
      if (spans.length === 0) return;
      const grouped: string[][] = [];
      let lastTop: number | null = null;
      spans.forEach((span) => {
        const top = span.offsetTop;
        if (lastTop === null || Math.abs(top - lastTop) > 2) grouped.push([]);
        grouped[grouped.length - 1]!.push(span.textContent ?? "");
        lastTop = top;
      });
      setLines(grouped.map((line) => line.join(" ")));
    };
    if (lines) return;
    let active = true;
    // Measure once web fonts are in, or the line breaks can be wrong
    void document.fonts.ready.then(() => active && measure());
    return () => {
      active = false;
    };
  }, [reducedMotion, done, lines]);

  const play = inView && (!afterIntro || introDone);

  if (reducedMotion || done) {
    return (
      <Tag ref={ref} id={id} className={className}>
        {text}
      </Tag>
    );
  }

  return (
    <Tag ref={ref} id={id} className={className} aria-label={text}>
      {lines
        ? lines.map((line, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="-mb-[0.08em] block overflow-hidden pb-[0.08em]"
            >
              <motion.span
                className="block"
                initial={{ y: "105%" }}
                animate={play ? { y: "0%" } : undefined}
                transition={{
                  duration: mt(0.9),
                  ease: ease.osmo,
                  delay: delay + i * 0.075,
                }}
                onAnimationComplete={
                  i === lines.length - 1 ? () => setDone(true) : undefined
                }
              >
                {line}
              </motion.span>
            </span>
          ))
        : words.map((word, i) => (
            <span key={i} data-word aria-hidden="true" className="opacity-0">
              {word}
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
    </Tag>
  );
}
