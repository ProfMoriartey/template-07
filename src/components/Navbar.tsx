"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, site } from "~/data/site";
import { ease } from "~/lib/motion";
import { usePrefs } from "~/lib/prefs";
import A11yPanel from "./A11yPanel";
import { useContact } from "./ContactDialog";
import { TransitionLink } from "./PageTransition";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-display brackets text-sm tracking-tight uppercase ${className}`}
    >
      {site.name}
    </span>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const { open: openContact } = useContact();
  const [menuOpen, setMenuOpen] = useState(false);
  const { mt } = usePrefs();
  const lenis = useLenis();

  // Close the menu on navigation and with Escape; stop page scroll while it's open
  useEffect(() => setMenuOpen(false), [pathname]);
  useEffect(() => {
    if (!menuOpen) return;
    lenis?.stop();
    const onKey = (event: KeyboardEvent) =>
      event.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      lenis?.start();
    };
  }, [menuOpen, lenis]);

  const isActive = (href: string) =>
    href.startsWith("/#") ? false : pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-[500]">
      {/* The blur sits on its own layer: a backdrop-filter on <header> itself would
          trap the fixed-position phone menu inside the header's box. */}
      <div
        aria-hidden="true"
        className="bg-paper/95 absolute inset-0 -z-10 backdrop-blur-md"
      />
      <div className="px-gutter flex h-16 items-center justify-between md:h-20">
        <TransitionLink
          href="/"
          label="Home"
          data-plain
          aria-label={`${site.name}, home`}
        >
          <Wordmark />
        </TransitionLink>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-10">
            {navLinks.map((link) => (
              <li key={link.href}>
                <TransitionLink
                  href={link.href}
                  label={link.label}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`meta hover:text-signal transition-colors ${isActive(link.href) ? "text-signal" : ""}`}
                >
                  {link.label}
                </TransitionLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={openContact}
          className="meta bg-ink text-paper hover:bg-signal hidden px-4 py-2.5 transition-colors md:block"
        >
          Contact
        </button>

        <button
          type="button"
          className="meta brackets p-2 md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="bg-paper px-gutter fixed inset-x-0 top-16 bottom-0 flex flex-col justify-between overflow-y-auto pt-6 pb-10 md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: mt(0.5), ease: ease.osmo }}
          >
            <nav aria-label="Main">
              <ul className="flex flex-col">
                {navLinks.map((link) => (
                  <li key={link.href} className="border-rule border-b">
                    <TransitionLink
                      href={link.href}
                      label={link.label}
                      onClick={() => setMenuOpen(false)}
                      className="font-display block py-4 text-3xl uppercase"
                    >
                      {link.label}
                    </TransitionLink>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex flex-col gap-6">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openContact();
                }}
                className="meta bg-ink text-paper w-full px-4 py-4"
              >
                Contact
              </button>
              <A11yPanel variant="list" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
