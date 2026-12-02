"use client";

import { AnimatePresence, motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { site } from "~/data/site";
import { ease } from "~/lib/motion";
import { useIntroDone, usePrefs } from "~/lib/prefs";
import { scramble } from "~/lib/scramble";
import LineReveal from "./LineReveal";
import CodeComment from "~/components/CodeComment";

// Three.js only loads in the browser, after the page itself
const HeroShape = dynamic(() => import("./HeroShape"), { ssr: false });

const { hero } = site;

// [Software Studio}: the first word changes every 5 s, sliding up while the box resizes to fit
function RoleWord() {
  const { reducedMotion, mt } = usePrefs();
  const [index, setIndex] = useState(0);
  const measure = useRef<HTMLSpanElement>(null);
  const [width, setWidth] = useState<number | undefined>(undefined);
  const word = hero.roles[index] ?? "";

  useEffect(() => {
    if (reducedMotion || hero.roles.length < 2) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % hero.roles.length),
      5000,
    );
    return () => clearInterval(id);
  }, [reducedMotion]);

  useEffect(() => {
    if (measure.current) setWidth(measure.current.offsetWidth);
  }, [word]);

  return (
    <span className="brackets meta inline-flex items-center text-xs leading-[1.4] md:text-sm">
      <motion.span
        className="relative inline-block h-[1.4em] overflow-hidden"
        animate={{ width }}
        transition={{ duration: mt(0.25), ease: ease.osmo }}
      >
        <span ref={measure} className="invisible absolute whitespace-nowrap">
          {word}
        </span>
        <AnimatePresence initial={false}>
          <motion.span
            key={word}
            className="absolute top-0 left-0 leading-[1.4] whitespace-nowrap"
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-110%" }}
            transition={{ duration: mt(0.4), ease: ease.osmo }}
          >
            {word}
          </motion.span>
        </AnimatePresence>
      </motion.span>
      &nbsp;{hero.roleSuffix}
    </span>
  );
}

// `design + code = undefined;` where the value scrambles into another word on hover
function CodeLine() {
  const value = useRef<HTMLSpanElement>(null);
  const { reducedMotion } = usePrefs();
  const cancel = useRef<() => void>(undefined);

  const to = (text: string) => {
    cancel.current?.();
    if (!value.current) return;
    cancel.current = scramble(value.current, text, reducedMotion ? 0 : 0.4);
  };

  return (
    <p
      className="code-line group text-sm md:text-base"
      onMouseEnter={() => to(hero.code.hoverValue)}
      onMouseLeave={() => to(hero.code.value)}
    >
      <span className="inline-block transition-transform duration-[var(--dur-medium)] ease-[var(--ease-osmo)] group-hover:-translate-x-2">
        {hero.code.prefix.split(/([+=])/).map((part, i) =>
          /[+=]/.test(part) ? (
            <span key={i} className="group-hover:text-signal transition-colors">
              {part}
            </span>
          ) : (
            <span key={i}>{part}</span>
          ),
        )}
      </span>{" "}
      <span
        ref={value}
        className="text-graphite group-hover:text-signal transition-colors"
      >
        {hero.code.value}
      </span>
      ;
    </p>
  );
}

export default function Hero() {
  const introDone = useIntroDone();
  const { mt } = usePrefs();

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: introDone ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: mt(0.9), ease: ease.energy, delay },
  });

  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-24 pb-12 md:pt-28 lg:min-h-[100svh]"
    >
      <div className="dot-grid is-faded absolute inset-0" aria-hidden="true" />

      <div className="px-gutter relative grid min-h-[calc(100svh-8rem)] grid-cols-1 grid-rows-[auto_1fr_auto] gap-8 lg:grid-cols-12">
        {/* Top row */}
        <motion.div
          className="flex flex-col gap-6 lg:col-span-5"
          {...fade(0.1)}
        >
          <RoleWord />
          <p className="meta text-graphite text-xs">
            <CodeComment>{hero.welcome}</CodeComment>
          </p>
        </motion.div>
        <motion.div
          className="hidden lg:col-span-5 lg:col-start-8 lg:flex lg:justify-end"
          {...fade(0.2)}
        >
          <CodeLine />
        </motion.div>

        {/* Shape */}
        <motion.div
          className="relative h-[46vh] min-h-72 lg:absolute lg:top-[14%] lg:right-[20%] lg:bottom-[18%] lg:left-[38%] lg:h-auto"
          initial={{ opacity: 0 }}
          animate={introDone ? { opacity: 1 } : undefined}
          transition={{ duration: mt(1.2), ease: ease.osmo, delay: 0.15 }}
        >
          <HeroShape />
        </motion.div>

        {/* Bottom row */}
        <div className="relative z-10 flex flex-col gap-6 self-end lg:col-span-4 lg:row-start-3">
          <LineReveal
            as="h1"
            id="hero-title"
            text={hero.headline}
            afterIntro
            delay={0.2}
            className="font-display text-[2rem] leading-[1.05] uppercase md:text-4xl xl:text-5xl"
          />
          <span className="pixel-mark hidden lg:block" aria-hidden="true" />
        </div>
        <motion.div
          className="flex flex-col items-start gap-6 self-end lg:col-span-4 lg:col-start-9 lg:row-start-3 lg:items-end"
          {...fade(0.45)}
        >
          <p className="text-graphite max-w-sm font-sans text-sm leading-relaxed md:text-base lg:text-right">
            {site.description} {hero.intro}
          </p>
          <span
            className="pixel-mark hidden scale-x-[-1] lg:block"
            aria-hidden="true"
          />
        </motion.div>
      </div>
    </section>
  );
}
