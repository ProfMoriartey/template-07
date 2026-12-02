"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { services } from "~/data/services";
import { ease } from "~/lib/motion";
import { usePrefs } from "~/lib/prefs";
import LineReveal from "./LineReveal";
import Odometer from "./Odometer";
import CodeComment from "~/components/CodeComment";

// Services drawn as nodes on a system diagram. One is selected at a time: its number shows
// large and its details fade up beside the board. It moves to the next service every 4 s
// while the section is on screen, until the visitor picks one themselves.

const AUTOPLAY_MS = 4000;
const STRIPES = 36;

// Vertical stripes behind the section that rise once, spreading out from the centre
function Stripes({ play }: { play: boolean }) {
  const { mt } = usePrefs();
  const mid = (STRIPES - 1) / 2;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 flex h-3/4 items-end gap-[3px] opacity-60"
    >
      {Array.from({ length: STRIPES }, (_, i) => {
        const height =
          45 + 40 * Math.abs(Math.sin(i * 1.7)) + 15 * Math.cos(i * 0.45);
        return (
          <motion.span
            key={i}
            className="from-ink-soft block flex-1 bg-gradient-to-t to-transparent"
            style={{ height: `${height}%` }}
            initial={{ y: "100%" }}
            animate={play ? { y: "0%" } : undefined}
            transition={{
              duration: mt(1.1),
              ease: ease.fade,
              delay: mt((Math.abs(i - mid) / mid) * 0.25),
            }}
          />
        );
      })}
    </div>
  );
}

export default function ServicesBoard() {
  const { reducedMotion, mt } = usePrefs();
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section, { margin: "-20% 0px -20% 0px" });
  const seen = useInView(section, { once: true, margin: "0px 0px -40% 0px" });
  const [index, setIndex] = useState(0);
  const [previous, setPrevious] = useState(services[0]?.number ?? "");
  const [userPicked, setUserPicked] = useState(false);
  const [hovering, setHovering] = useState(false);
  const current = services[index]!;

  const select = (next: number, fromUser = true) => {
    const wrapped = (next + services.length) % services.length;
    setPrevious(current.number);
    setIndex(wrapped);
    if (fromUser) setUserPicked(true);
  };

  useEffect(() => {
    if (reducedMotion || userPicked || hovering || !inView) return;
    const id = setTimeout(() => select(index + 1, false), AUTOPLAY_MS);
    return () => clearTimeout(id);
    // select only depends on index, which is listed
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, reducedMotion, userPicked, hovering, inView]);

  const byId = new Map(services.map((s) => [s.id, s]));

  return (
    <section
      ref={section}
      id="services"
      tabIndex={-1}
      aria-labelledby="services-title"
      className="bg-ink text-paper relative overflow-hidden py-20 outline-none md:py-28"
    >
      <div
        className="dot-grid is-dark is-faded absolute inset-0"
        aria-hidden="true"
      />
      <Stripes play={seen} />

      <div className="px-gutter relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left: number and section heading */}
        <div className="flex flex-col justify-between gap-10 lg:col-span-4">
          <Odometer
            value={current.number}
            previous={previous}
            className="font-display text-[7rem] leading-none md:text-[10rem]"
          />
          <div className="flex flex-col gap-4">
            <CodeComment className="meta text-white/55">What we do</CodeComment>
            <LineReveal
              text="Services"
              id="services-title"
              className="font-display text-3xl uppercase md:text-4xl"
            />
            <p className="max-w-sm font-sans text-sm leading-relaxed text-white/70">
              Placeholder: one sentence on how the services fit together. Pick a
              node to read about it.
            </p>
          </div>
        </div>

        {/* Centre: the board */}
        <div
          className="lg:col-span-5"
          onPointerEnter={() => setHovering(true)}
          onPointerLeave={() => setHovering(false)}
          onFocus={() => setHovering(true)}
          onBlur={() => setHovering(false)}
        >
          <div className="relative aspect-[4/5] w-full border border-white/25 sm:aspect-square">
            {/* Blueprint grid and links */}
            <svg
              aria-hidden="true"
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <defs>
                <pattern
                  id="board-grid"
                  width="10"
                  height="10"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M10 0H0V10"
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    vectorEffect="non-scaling-stroke"
                  />
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#board-grid)" />
              <line
                x1="0"
                y1="29"
                x2="100"
                y2="29"
                stroke="rgba(255,255,255,0.2)"
                strokeDasharray="4 4"
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1="0"
                y1="55"
                x2="100"
                y2="55"
                stroke="rgba(255,255,255,0.2)"
                strokeDasharray="4 4"
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1="0"
                y1="77"
                x2="100"
                y2="77"
                stroke="rgba(255,255,255,0.2)"
                strokeDasharray="4 4"
                vectorEffect="non-scaling-stroke"
              />
              {services.flatMap((from) =>
                from.links.map((id) => {
                  const to = byId.get(id);
                  if (!to) return null;
                  const lit = from.id === current.id || to.id === current.id;
                  return (
                    <line
                      key={`${from.id}-${id}`}
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke={
                        lit ? "var(--color-signal)" : "rgba(255,255,255,0.35)"
                      }
                      strokeWidth={lit ? 2 : 1}
                      vectorEffect="non-scaling-stroke"
                      style={{
                        transition: "stroke var(--dur-medium) var(--ease-fade)",
                      }}
                    />
                  );
                }),
              )}
            </svg>
            <span className="meta absolute top-2 left-2 text-[0.55rem] text-white/50">
              Client
            </span>
            <span className="meta absolute top-[30%] left-2 text-[0.55rem] text-white/50">
              Application
            </span>
            <span className="meta absolute top-[56%] left-2 text-[0.55rem] text-white/50">
              Data
            </span>
            <span className="meta absolute top-[78%] left-2 text-[0.55rem] text-white/50">
              Operations
            </span>
            <span className="meta absolute right-2 bottom-2 text-[0.55rem] text-white/50">
              (1,1)
            </span>

            <ul>
              {services.map((service, i) => {
                const selected = i === index;
                return (
                  <li
                    key={service.id}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${service.x}%`, top: `${service.y}%` }}
                  >
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => select(i)}
                      className="group flex flex-col items-center gap-1.5"
                    >
                      <span
                        className={`relative flex h-7 w-7 items-center justify-center text-[0.6rem] transition-colors duration-[var(--dur-fast)] md:h-8 md:w-8 ${
                          selected
                            ? "bg-signal text-white"
                            : "bg-paper text-ink group-hover:bg-signal group-hover:text-white"
                        }`}
                      >
                        {service.number}
                        {selected && (
                          <span
                            className="corners absolute -inset-1.5 text-white"
                            aria-hidden="true"
                          />
                        )}
                      </span>
                      <span className="meta bg-ink/70 px-1 text-[0.55rem] whitespace-nowrap md:text-[0.625rem]">
                        {service.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span className="meta text-white/55" aria-hidden="true">
              {reducedMotion || userPicked ? "Pick a node" : "Click to explore"}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => select(index - 1)}
                aria-label="Previous service"
                className="hover:text-ink flex h-9 w-9 items-center justify-center border border-white/30 hover:bg-white"
              >
                &larr;
              </button>
              <button
                type="button"
                onClick={() => select(index + 1)}
                aria-label="Next service"
                className="hover:text-ink flex h-9 w-9 items-center justify-center border border-white/30 hover:bg-white"
              >
                &rarr;
              </button>
            </div>
          </div>
        </div>

        {/* Right: details of the selected service */}
        <div className="lg:col-span-3" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              className="flex flex-col gap-6"
              initial={{ y: 40, opacity: 0 }}
              animate={{
                y: 0,
                opacity: 1,
                transition: {
                  duration: mt(0.6),
                  ease: ease.smooth,
                  delay: mt(0.15),
                },
              }}
              exit={{ opacity: 0, transition: { duration: mt(0.15) } }}
            >
              <h3 className="font-display text-xl uppercase md:text-2xl">
                {current.title}
              </h3>
              <p className="font-sans text-sm leading-relaxed text-white/75">
                {current.description}
              </p>
              <dl className="flex flex-col gap-2 border-t border-white/15 pt-4">
                {current.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="meta flex justify-between gap-4"
                  >
                    <dt className="text-white/55">{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
