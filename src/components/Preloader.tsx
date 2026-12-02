"use client";

import { animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { site } from "~/data/site";
import { ease } from "~/lib/motion";
import { finishIntro, usePrefs } from "~/lib/prefs";

// Plays once per browser session and never when animations are off.
// Two words slide in from the edges, a ring and a rolling three-digit counter step to 100
// in three ascending jumps, then the panel slides up and the hero animates in.
// While it runs the rest of the page is inert, so keyboard users can't tab into it.

const PLAYED_KEY = "loader:played";
const RADIUS = 48;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const SPEED = 1.8; // the whole sequence plays this many times faster than the numbers below

const rand = (min: number, max: number) =>
  Math.floor(min + Math.random() * (max - min + 1));

function Digit({ name }: { name: string }) {
  return (
    <span className="relative inline-block h-[1em] overflow-hidden leading-none">
      <span data-digit={name} className="flex flex-col">
        {["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0"].map((d, i) => (
          <span key={i} className="h-[1em]">
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

export default function Preloader() {
  const { reducedMotion } = usePrefs();
  const root = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = root.current;
    let played = false;
    try {
      played = sessionStorage.getItem(PLAYED_KEY) === "1";
      sessionStorage.setItem(PLAYED_KEY, "1");
    } catch {}

    const release = (inertEls: Element[] = []) => {
      inertEls.forEach((node) => node.removeAttribute("inert"));
      document.body.style.overflow = "";
      setVisible(false);
      finishIntro();
    };

    // The boot script has already set this class from the visitor's settings;
    // the React state isn't hydrated yet on the first effect.
    const motionOff =
      reducedMotion ||
      document.documentElement.classList.contains("reduced-motion");
    if (played || motionOff || !el) {
      release();
      return;
    }

    const siblings = Array.from(el.parentElement?.children ?? []).filter(
      (node) => node !== el && !node.hasAttribute("inert"),
    );
    siblings.forEach((node) => node.setAttribute("inert", ""));
    document.body.style.overflow = "hidden";

    const q = <T extends Element = HTMLElement>(sel: string) =>
      el.querySelector<T>(sel)!;
    const t = (seconds: number) => seconds / SPEED;
    let cancelled = false;

    const run = async () => {
      const left = q("[data-left]");
      const right = q("[data-right]");
      const ring = q<SVGCircleElement>("[data-ring]");
      const counter = q("[data-counter]");
      const mark = q("[data-mark]");
      const hundreds = q("[data-digit=hundreds]");
      const tens = q("[data-digit=tens]");
      const units = q("[data-digit=units]");

      void animate(
        left,
        { x: ["-100%", "0%"], opacity: [0, 1] },
        { duration: t(1.2), ease: ease.energy },
      );
      await animate(
        right,
        { x: ["100%", "0%"], opacity: [0, 1] },
        { duration: t(1.2), ease: ease.energy, delay: t(0.12) },
      );
      await animate(
        [ring.parentElement!, counter],
        { opacity: 1 },
        { duration: t(0.5), ease: ease.fade },
      );

      // Three stops that always go up: 11–45, 56–89, then 100
      const steps = [rand(11, 45), rand(56, 89), 100];
      for (const step of steps) {
        if (cancelled) return;
        const options = { duration: t(1.2), ease: ease.wipe };
        await Promise.all([
          animate(
            ring,
            { strokeDashoffset: CIRCUMFERENCE * (1 - step / 100) },
            options,
          ),
          // Each column is a strip of rows; showing row n means moving it up n / rows
          animate(hundreds, { y: step === 100 ? "-50%" : "0%" }, options),
          animate(
            tens,
            {
              y: `${-((step === 100 ? 10 : Math.floor(step / 10)) * 100) / 11}%`,
            },
            options,
          ),
          animate(
            units,
            { y: `${-((step === 100 ? 10 : step % 10) * 100) / 11}%` },
            options,
          ),
        ]);
      }

      await animate(
        counter,
        { opacity: 0 },
        { duration: t(0.4), ease: ease.fade },
      );
      await animate(
        mark,
        { opacity: 1 },
        { duration: t(0.6), ease: ease.fade },
      );
      await new Promise((r) => setTimeout(r, t(0.5) * 1000));
      await animate(
        [mark, ring.parentElement!, left, right],
        { opacity: 0 },
        { duration: t(0.5), ease: ease.fade },
      );

      // Let the hero start just before the panel has gone
      setTimeout(finishIntro, t(0.6) * 1000);
      await animate(
        q("[data-panel]"),
        { y: "-100%" },
        { duration: t(1), ease: ease.wipe },
      );
    };

    const failsafe = setTimeout(() => release(siblings), 8000);
    run()
      .catch(() => undefined)
      .finally(() => {
        clearTimeout(failsafe);
        if (!cancelled) release(siblings);
      });

    return () => {
      cancelled = true;
      clearTimeout(failsafe);
      siblings.forEach((node) => node.removeAttribute("inert"));
      document.body.style.overflow = "";
    };
    // Runs once on first load; later changes to the motion setting don't replay it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="text-paper fixed inset-0 z-[900] select-none"
    >
      <div
        data-panel
        className="bg-ink absolute inset-0 flex flex-col justify-between overflow-hidden p-6 lg:p-16"
      >
        <p
          data-left
          className="font-display text-4xl uppercase opacity-0 md:text-7xl"
        >
          {site.loaderWords[0]}
        </p>

        <div className="absolute inset-0 m-auto flex h-60 w-60 items-center justify-center md:h-80 md:w-80">
          <svg
            className="absolute inset-0 h-full w-full -rotate-90 opacity-0"
            viewBox="0 0 100 100"
            fill="none"
          >
            <circle
              cx="50"
              cy="50"
              r={RADIUS}
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.2"
            />
            <circle
              data-ring
              cx="50"
              cy="50"
              r={RADIUS}
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={CIRCUMFERENCE}
            />
          </svg>
          <div
            data-counter
            className="flex items-baseline text-2xl tabular-nums opacity-0 md:text-3xl"
          >
            <span className="relative inline-block h-[1em] overflow-hidden leading-none">
              <span data-digit="hundreds" className="flex flex-col">
                <span className="h-[1em] opacity-0">0</span>
                <span className="h-[1em]">1</span>
              </span>
            </span>
            <Digit name="tens" />
            <Digit name="units" />
            <span className="ml-1">%</span>
          </div>
          <span
            data-mark
            className="font-display brackets absolute text-xl uppercase opacity-0 md:text-2xl"
          >
            {site.name}
          </span>
        </div>

        <p
          data-right
          className="font-display self-end text-4xl uppercase opacity-0 md:text-7xl"
        >
          {site.loaderWords[1]}
        </p>
      </div>
    </div>
  );
}
