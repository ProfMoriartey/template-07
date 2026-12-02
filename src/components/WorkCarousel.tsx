"use client";

import Image from "next/image";
import { useRef } from "react";
import { projects } from "~/data/projects";
import LineReveal from "./LineReveal";
import { TransitionLink } from "./PageTransition";
import CodeComment from "~/components/CodeComment";

// Featured projects. Desktop: a native scroll-snap row with square prev/next buttons and
// arrow-key support. Phones: a plain vertical list.

export default function WorkCarousel() {
  const track = useRef<HTMLUListElement>(null);
  const featured = projects.filter((project) => project.featured);

  const step = (direction: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector<HTMLElement>("li");
    if (!el || !card) return;
    el.scrollBy({
      left: direction * (card.offsetWidth + 24),
      behavior: "smooth",
    });
  };

  return (
    <section
      id="work"
      tabIndex={-1}
      aria-labelledby="work-title"
      className="relative py-20 outline-none md:py-28"
    >
      <div className="px-gutter mb-10 flex items-end justify-between gap-6">
        <div className="flex flex-col gap-3">
          <CodeComment className="meta text-graphite">
            Selected work
          </CodeComment>
          <LineReveal
            text="Selected projects"
            id="work-title"
            className="font-display text-3xl uppercase md:text-4xl"
          />
        </div>
        <TransitionLink
          href="/work"
          label="Work"
          className="meta group border-ink hover:bg-ink hover:text-paper hidden border px-4 py-2.5 transition-colors md:inline-block"
        >
          <span aria-hidden="true">&gt;&gt;</span> View all projects
        </TransitionLink>
      </div>

      <ul
        ref={track}
        aria-label="Selected projects"
        data-lenis-prevent-horizontal
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        className="no-scrollbar px-gutter flex flex-col gap-12 md:snap-x md:snap-mandatory md:scroll-px-[var(--gutter)] md:flex-row md:gap-6 md:overflow-x-auto"
      >
        {featured.map((project) => (
          <li
            key={project.id}
            className="min-w-0 shrink-0 md:w-[46vw] md:snap-start lg:w-[34vw]"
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
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover transition-transform duration-[var(--dur-long)] ease-[var(--ease-osmo)] group-hover:scale-[1.03]"
                  />
                )}
                <span className="meta bg-paper absolute top-3 right-3 px-2 py-1 text-[0.6rem]">
                  {project.category}
                </span>
              </div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex min-w-0 flex-col gap-1">
                  <h3 className="font-display text-lg uppercase">
                    {project.title}
                  </h3>
                  <p className="text-graphite text-xs">{project.role}</p>
                </div>
                <span className="meta border-ink group-hover:bg-signal group-hover:border-signal shrink-0 border px-3 py-2 text-[0.6rem] transition-colors group-hover:text-white">
                  View project
                </span>
              </div>
            </TransitionLink>
          </li>
        ))}
      </ul>

      <div className="px-gutter mt-8 flex items-center justify-between">
        <div className="hidden gap-2 md:flex">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous projects"
            className="border-ink hover:bg-ink hover:text-paper flex h-9 w-9 items-center justify-center border transition-colors"
          >
            &larr;
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next projects"
            className="border-ink hover:bg-ink hover:text-paper flex h-9 w-9 items-center justify-center border transition-colors"
          >
            &rarr;
          </button>
        </div>
        <TransitionLink
          href="/work"
          label="Work"
          className="meta border-ink border px-4 py-3 md:hidden"
        >
          <span aria-hidden="true">&gt;&gt;</span> View all projects
        </TransitionLink>
      </div>
    </section>
  );
}
