"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { categories, projects } from "~/data/projects";
import { ease } from "~/lib/motion";
import { usePrefs } from "~/lib/prefs";
import LineReveal from "./LineReveal";
import { TransitionLink } from "./PageTransition";

// All projects, filterable by category. The active category's name is repeated large.

const ALL = "All work";

export default function WorkArchive() {
  const { mt } = usePrefs();
  const [active, setActive] = useState(ALL);
  const tabs = [ALL, ...categories];
  const shown =
    active === ALL ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="relative">
      <section
        aria-labelledby="work-title"
        className="relative pt-32 pb-12 md:pt-44"
      >
        <div
          className="dot-grid is-faded absolute inset-0"
          aria-hidden="true"
        />
        <div className="px-gutter relative flex max-w-5xl flex-col gap-6">
          <p className="code-line meta text-graphite tracking-normal normal-case">
            <span className="text-signal">const</span> whatWeBuild = [
            {categories.map((c) => `"${c.toLowerCase()}"`).join(", ")}];
          </p>
          <LineReveal
            as="h1"
            id="work-title"
            afterIntro
            text="Projects we've designed, built and still look after."
            className="font-display text-3xl leading-tight uppercase md:text-5xl"
          />
        </div>
      </section>

      <div className="bg-paper/90 border-rule px-gutter sticky top-16 z-20 flex items-center justify-between gap-6 border-y py-3 backdrop-blur md:top-20">
        <div
          role="group"
          aria-label="Filter by category"
          className="no-scrollbar flex gap-6 overflow-x-auto"
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              aria-pressed={active === tab}
              onClick={() => setActive(tab)}
              className={`meta shrink-0 py-1 transition-colors ${active === tab ? "text-signal" : "text-graphite hover:text-ink"}`}
            >
              {tab}
            </button>
          ))}
        </div>
        <span
          className="font-display hidden text-lg uppercase md:block"
          aria-hidden="true"
        >
          {active}
        </span>
      </div>

      <section
        aria-label={`${active}: ${shown.length} projects`}
        className="px-gutter py-12 md:py-16"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul
            key={active}
            className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: mt(0.4), ease: ease.energy }}
          >
            {shown.map((project, i) => (
              <li
                key={project.id}
                className={
                  i === 0 && shown.length > 2
                    ? "md:col-span-2 lg:col-span-2"
                    : ""
                }
              >
                <TransitionLink
                  href={`/work/${project.id}`}
                  label={project.title}
                  className="group flex flex-col gap-4"
                  data-plain
                >
                  <div className="bg-mist relative aspect-[16/10] overflow-hidden">
                    {project.desktopImages[0] && (
                      <Image
                        src={project.desktopImages[0]}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-[var(--dur-long)] ease-[var(--ease-osmo)] group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex min-w-0 flex-col gap-1">
                      <span className="meta text-graphite text-[0.6rem]">
                        [{project.year}]
                      </span>
                      <h2 className="font-display text-lg uppercase">
                        {project.title}
                      </h2>
                      <p className="text-graphite text-xs">{project.role}</p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-2">
                      <span className="meta border-ink group-hover:bg-signal group-hover:border-signal border px-3 py-2 text-[0.6rem] transition-colors group-hover:text-white">
                        View project
                      </span>
                      <span className="text-graphite text-[0.65rem]">
                        {project.tools.slice(0, 3).join(", ")}
                      </span>
                    </div>
                  </div>
                </TransitionLink>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </section>
    </div>
  );
}
