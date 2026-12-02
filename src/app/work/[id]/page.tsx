import { type Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Footer from "~/components/Footer";
import JsonLd from "~/components/JsonLd";
import LineReveal from "~/components/LineReveal";
import { TransitionLink } from "~/components/PageTransition";
import ReadingProgress from "~/components/ReadingProgress";
import { projects } from "~/data/projects";
import { site } from "~/data/site";
import CodeComment from "~/components/CodeComment";

type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return {};
  const cover = project.desktopImages[0];
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/work/${project.id}` },
    openGraph: {
      title: `${project.title} | ${site.name}`,
      description: project.description,
      url: `/work/${project.id}`,
      ...(cover ? { images: [{ url: cover }] } : {}),
    },
  };
}

function Fact({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-rule grid grid-cols-1 gap-2 border-t py-5 md:grid-cols-12 md:items-baseline">
      <dt className="meta brackets text-graphite md:col-span-4">{label}</dt>
      <dd className="font-display text-lg uppercase md:col-span-8 md:text-right md:text-2xl">
        {children}
      </dd>
    </div>
  );
}

export default async function ProjectPage({ params }: Params) {
  const { id } = await params;
  const index = projects.findIndex((p) => p.id === id);
  const project = projects[index];
  if (!project) notFound();
  const next = projects[(index + 1) % projects.length]!;
  const [cover, ...moreDesktop] = project.desktopImages;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${site.url}/work/${project.id}#work`,
        name: project.title,
        description: project.description,
        dateCreated: project.year,
        creator: { "@id": `${site.url}/#organization` },
        keywords: project.tools.join(", "),
        ...(project.link ? { url: project.link } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Work",
            item: `${site.url}/work`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: `${site.url}/work/${project.id}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      <ReadingProgress color={project.accent} />
      <main id="main" tabIndex={-1} className="outline-none">
        <article aria-labelledby="project-title">
          {/* Title */}
          <header className="px-gutter relative flex flex-col items-center gap-5 pt-32 pb-12 text-center md:pt-44">
            <div
              className="dot-grid is-faded absolute inset-0"
              aria-hidden="true"
            />
            <span className="meta relative" style={{ color: project.accent }}>
              [{project.year}]
            </span>
            <LineReveal
              as="h1"
              id="project-title"
              afterIntro
              text={project.title}
              className="font-display relative text-4xl leading-none uppercase md:text-7xl"
            />
            {project.note && (
              <p className="meta text-graphite relative max-w-xl leading-relaxed">
                {project.note}
              </p>
            )}
            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="meta border-ink hover:bg-ink hover:text-paper relative mt-2 border px-4 py-2.5 transition-colors"
              >
                <span aria-hidden="true">&gt;&gt;</span> View live project
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <span className="meta border-rule text-graphite relative mt-2 border px-4 py-2.5">
                Link down
              </span>
            )}
          </header>

          {/* Cover */}
          {cover && (
            <div className="px-gutter">
              <div className="bg-mist relative aspect-[16/10] overflow-hidden">
                <Image
                  src={cover}
                  alt={`${project.title}, home page`}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            </div>
          )}

          {/* Facts */}
          <dl className="px-gutter mt-16 md:mt-24">
            <Fact label="Client — Studio">{project.client}</Fact>
            <Fact label="Tools — Technologies">{project.tools.join(", ")}</Fact>
            <Fact label="Role — Activity">{project.role.split(" — ")[0]}</Fact>
            {project.team && (
              <div className="border-rule grid grid-cols-1 gap-2 border-y py-5 md:grid-cols-12 md:items-baseline">
                <dt className="meta brackets text-graphite md:col-span-4">
                  Team
                </dt>
                <dd className="font-sans text-sm md:col-span-8 md:text-right">
                  {project.team}
                </dd>
              </div>
            )}
          </dl>

          {/* Story */}
          <section
            aria-label="About the project"
            className="px-gutter grid grid-cols-1 gap-10 py-16 md:py-24 lg:grid-cols-12"
          >
            <LineReveal
              as="h2"
              text={project.headline}
              className="font-display text-2xl leading-tight uppercase md:text-4xl lg:col-span-7"
            />
            <div className="text-graphite grid grid-cols-1 gap-6 font-sans leading-relaxed md:grid-cols-2 lg:col-span-10 lg:col-start-3">
              {project.body.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </section>

          {/* Screens */}
          {(moreDesktop.length > 0 || project.mobileImages.length > 0) && (
            <section
              aria-label="Screens"
              className="px-gutter flex flex-col gap-6 pb-16 md:pb-24"
            >
              {moreDesktop.length > 0 && (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {moreDesktop.map((src, i) => (
                    <div
                      key={src}
                      className="bg-mist relative aspect-[16/10] overflow-hidden"
                    >
                      <Image
                        src={src}
                        alt={`${project.title}, desktop screen ${i + 2}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
              {project.mobileImages.length > 0 && (
                <div className="bg-mist grid grid-cols-2 gap-4 p-4 md:grid-cols-4 md:gap-8 md:p-12">
                  {project.mobileImages.map((src, i) => (
                    <div
                      key={src}
                      className="relative aspect-[9/19.5] overflow-hidden"
                    >
                      <Image
                        src={src}
                        alt={`${project.title}, phone screen ${i + 1}`}
                        fill
                        sizes="(max-width: 768px) 50vw, 20vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}
        </article>

        {/* Next project */}
        {next.id !== project.id && (
          <nav
            aria-label="Next project"
            className="border-rule px-gutter relative flex flex-col items-center gap-5 border-t py-20 text-center md:py-28"
          >
            <div
              className="dot-grid is-faded absolute inset-0"
              aria-hidden="true"
            />
            <CodeComment className="meta text-graphite relative">
              Next project
            </CodeComment>
            <span className="meta relative" style={{ color: next.accent }}>
              [{next.year}]
            </span>
            <p className="font-display relative text-3xl leading-none uppercase md:text-6xl">
              {next.title}
            </p>
            <div className="relative mt-2 flex flex-wrap justify-center gap-3">
              <TransitionLink
                href={`/work/${next.id}`}
                label={next.title}
                className="meta bg-ink text-paper hover:bg-signal px-4 py-2.5 transition-colors"
              >
                <span aria-hidden="true">&gt;&gt;</span> View project
              </TransitionLink>
              <TransitionLink
                href="/work"
                label="Work"
                className="meta border-ink hover:bg-ink hover:text-paper border px-4 py-2.5 transition-colors"
              >
                <span aria-hidden="true">&gt;&gt;</span> View all projects
              </TransitionLink>
            </div>
          </nav>
        )}
      </main>
      <Footer />
    </>
  );
}
