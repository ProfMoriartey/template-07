"use client";

import { motion } from "framer-motion";
import { site } from "~/data/site";
import { ease } from "~/lib/motion";
import { usePrefs } from "~/lib/prefs";
import LineReveal from "./LineReveal";
import CodeComment from "~/components/CodeComment";

// How the studio works. Replace the paragraphs and principles with the client's own.

const principles = [
  { key: "scope", value: "Written down before we start" },
  { key: "releases", value: "Small and frequent" },
  { key: "handover", value: "Documented, so you are never locked in" },
];

export default function About() {
  const { mt } = usePrefs();
  const fade = (i: number) => ({
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: { duration: mt(0.9), ease: ease.energy, delay: 0.1 + i * 0.05 },
  });

  return (
    <section
      id="studio"
      tabIndex={-1}
      aria-labelledby="studio-title"
      className="relative py-20 outline-none md:py-32"
    >
      <div className="dot-grid is-faded absolute inset-0" aria-hidden="true" />
      <div className="px-gutter relative grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-4">
          <CodeComment className="meta text-graphite">How we work</CodeComment>
          <LineReveal
            text="Built to be handed over."
            id="studio-title"
            className="font-display text-3xl uppercase md:text-4xl"
          />
        </div>

        <div className="flex flex-col gap-8 lg:col-span-7 lg:col-start-6">
          <motion.p
            {...fade(0)}
            className="font-sans text-lg leading-relaxed md:text-2xl"
          >
            {site.name} is a software studio. (Placeholder: one or two sentences
            on what the studio does and for whom.)
          </motion.p>
          <motion.p
            {...fade(1)}
            className="text-graphite font-sans leading-relaxed"
          >
            Placeholder: a short paragraph on the studio&apos;s way of working:
            how projects start, how clients stay informed and what happens after
            launch.
          </motion.p>

          <motion.pre
            {...fade(2)}
            className="code-line border-rule overflow-x-auto border-t pt-6 text-xs leading-relaxed md:text-sm"
          >
            <code>
              <span className="text-graphite">const</span> principles = {"{"}
              {"\n"}
              {principles.map((p) => (
                <span key={p.key}>
                  {"  "}
                  {p.key}:{" "}
                  <span className="text-signal">&quot;{p.value}&quot;</span>,
                  {"\n"}
                </span>
              ))}
              {"}"};
            </code>
          </motion.pre>
        </div>
      </div>
    </section>
  );
}
