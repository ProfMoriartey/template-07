"use client";

import {
  animate,
  motion,
  useAnimationFrame,
  useMotionValue,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { stack } from "~/data/stack";
import { ease } from "~/lib/motion";
import { usePrefs } from "~/lib/prefs";

// A slow strip of large, faded words. Hovering it pauses the strip, slides the word nearest
// the centre into the middle, darkens it and closes two brackets round it.
// With animations off the strip stands still (hover still highlights).

const SPEED = 40; // px per second

function Bracket({ flip, active }: { flip?: boolean; active: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 44"
      className={`absolute left-1/2 z-10 w-20 -translate-x-1/2 transition-[translate,color] duration-[var(--dur-medium)] ease-[var(--ease-osmo)] md:w-36 ${
        flip ? "bottom-0 rotate-180" : "top-0"
      } ${active ? (flip ? "text-signal -translate-y-[20%]" : "text-signal translate-y-[20%]") : "text-rule translate-y-0"}`}
    >
      <path d="M180 44h-13V13H13v31H0V0h180v44Z" fill="currentColor" />
    </svg>
  );
}

export default function StackMarquee() {
  const { reducedMotion, mt } = usePrefs();
  const track = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const x = useMotionValue(0);
  const paused = useRef(false);
  const [active, setActive] = useState<HTMLElement | null>(null);

  // Three copies of the list; x stays within the middle copy's range so the
  // hover snap can move either way without opening a gap at an edge.
  useEffect(() => {
    if (list.current) x.set(-list.current.offsetWidth);
  }, [x]);

  useAnimationFrame((_, delta) => {
    if (reducedMotion || paused.current || !list.current) return;
    const width = list.current.offsetWidth;
    let next = x.get() - (SPEED * delta) / 1000;
    if (next <= -2 * width) next += width;
    if (next > -width / 2) next -= width;
    x.set(next);
  });

  useEffect(() => {
    active?.classList.add("is-active");
    return () => active?.classList.remove("is-active");
  }, [active]);

  const onEnter = () => {
    const box = track.current?.getBoundingClientRect();
    if (!box) return;
    paused.current = true;
    const centre = box.left + box.width / 2;
    let nearest: HTMLElement | null = null;
    let offset = Infinity;
    track.current
      ?.querySelectorAll<HTMLElement>("[data-word]")
      .forEach((word) => {
        const r = word.getBoundingClientRect();
        const d = centre - (r.left + r.width / 2);
        if (Math.abs(d) < Math.abs(offset)) {
          offset = d;
          nearest = word;
        }
      });
    if (!nearest) return;
    setActive(nearest);
    void animate(x, x.get() + offset, { duration: mt(0.35), ease: ease.osmo });
  };

  const onLeave = () => {
    setActive(null);
    paused.current = false;
  };

  const words = (copy: number) => (
    <ul
      ref={copy === 0 ? list : undefined}
      className="flex shrink-0 items-center"
      aria-hidden={copy > 0}
    >
      {stack.map((word) => (
        <li
          key={word}
          data-word
          className="font-display text-rule [&.is-active]:text-ink readable-opaque px-6 text-3xl whitespace-nowrap uppercase transition-colors duration-[var(--dur-medium)] md:px-12 md:text-6xl"
        >
          {word}
        </li>
      ))}
    </ul>
  );

  return (
    <section
      aria-label="Tools we work with"
      className="relative py-10 md:py-16"
    >
      <div
        ref={track}
        className="relative flex h-28 items-center overflow-hidden md:h-44"
        onPointerEnter={onEnter}
        onPointerLeave={onLeave}
      >
        <Bracket active={active !== null} />
        <Bracket flip active={active !== null} />
        <motion.div className="flex" style={{ x }}>
          {words(0)}
          {words(1)}
          {words(2)}
        </motion.div>
      </div>
    </section>
  );
}
