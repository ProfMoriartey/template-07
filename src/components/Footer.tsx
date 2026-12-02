"use client";

import { navLinks, site } from "~/data/site";
import { useContact } from "./ContactDialog";
import { Wordmark } from "./Navbar";
import { TransitionLink } from "./PageTransition";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  const { open } = useContact();

  return (
    <footer
      id="contact"
      className="relative overflow-hidden pt-16 pb-10 md:pt-24"
    >
      <div className="dot-grid is-faded absolute inset-0" aria-hidden="true" />
      <div className="px-gutter relative flex flex-col gap-16">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <Wordmark />
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-6 md:gap-10">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <TransitionLink
                    href={link.href}
                    label={link.label}
                    className="meta hover:text-signal transition-colors"
                  >
                    {link.label}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-6">
            <h2 className="font-display text-3xl leading-tight uppercase md:text-5xl">
              {site.footer.headline}
            </h2>
            <p className="code-line text-graphite caret text-xs md:text-sm">
              studio.isAvailable ={" "}
              <span className={site.footer.available ? "text-signal" : ""}>
                {String(site.footer.available)}
              </span>
              ;
            </p>
          </div>
          <div className="flex flex-col gap-6 lg:col-span-4 lg:col-start-9 lg:items-end lg:text-right">
            <p className="text-graphite font-sans text-sm leading-relaxed">
              {site.footer.text}
            </p>
            <a
              href={`mailto:${site.email}`}
              className="text-lg font-bold hover:underline"
            >
              {site.email}
            </a>
            <button
              type="button"
              onClick={open}
              className="meta group bg-ink text-paper hover:bg-signal w-fit px-5 py-3 transition-colors"
            >
              <span className="brackets-animated">Start a project</span>
            </button>
            <SocialLinks className="text-graphite" />
          </div>
        </div>

        <div className="border-rule meta text-graphite flex flex-col justify-between gap-3 border-t pt-6 text-[0.6rem] md:flex-row">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <span>{site.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
