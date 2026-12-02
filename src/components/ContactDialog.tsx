"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import {
  createContext,
  useActionState,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { sendContactEmail, type ContactFormState } from "~/actions/contact";
import { site } from "~/data/site";
import { ease } from "~/lib/motion";
import { usePrefs } from "~/lib/prefs";
import SocialLinks from "./SocialLinks";

// Contact panel that slides in from the right. Open it from anywhere with useContact().open().

const ContactContext = createContext<{ open: () => void } | null>(null);

export function useContact() {
  const value = useContext(ContactContext);
  if (!value)
    throw new Error("useContact must be used inside <ContactProvider>");
  return value;
}

export function ContactProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const opener = useRef<HTMLElement | null>(null);

  const open = useCallback(() => {
    opener.current = document.activeElement as HTMLElement | null;
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    opener.current?.focus();
  }, []);

  return (
    <ContactContext.Provider value={{ open }}>
      {children}
      <AnimatePresence>
        {isOpen && <ContactPanel onClose={close} />}
      </AnimatePresence>
    </ContactContext.Provider>
  );
}

const initialState: ContactFormState = { status: "idle", message: "" };

const inputClass =
  "w-full border border-white/20 bg-white/5 px-4 py-3 text-sm text-paper placeholder:text-white/45 transition-colors focus:border-signal focus:outline-none";

function ContactPanel({ onClose }: { onClose: () => void }) {
  const { mt } = usePrefs();
  const lenis = useLenis();
  const panelRef = useRef<HTMLDivElement>(null);
  const [state, formAction, isPending] = useActionState(
    sendContactEmail,
    initialState,
  );

  useEffect(() => {
    lenis?.stop();
    const firstField =
      panelRef.current?.querySelector<HTMLElement>("input, textarea");
    firstField?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      // Keep Tab inside the panel
      if (event.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled]), input:not([tabindex='-1']), textarea",
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!first || !last) return;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      lenis?.start();
    };
  }, [lenis, onClose]);

  const buttonLabel = isPending
    ? "Sending…"
    : state.status === "sent"
      ? "Sent"
      : "Send";

  return (
    <div className="fixed inset-0 z-[700]">
      <motion.div
        className="bg-ink/40 absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: mt(0.3), ease: ease.fade }}
        onClick={onClose}
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
        data-lenis-prevent
        className="bg-ink text-paper absolute top-0 right-0 bottom-0 flex w-full max-w-xl flex-col overflow-y-auto p-6 md:p-10"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: mt(0.6), ease: ease.osmo }}
      >
        <div className="flex items-center justify-between">
          <span className="meta text-white/60">Contact</span>
          <button
            type="button"
            onClick={onClose}
            className="meta brackets-animated p-2 text-white/80 hover:text-white"
            aria-label="Close contact form"
          >
            Close
          </button>
        </div>

        <h2
          id="contact-title"
          className="font-display mt-12 text-3xl leading-tight uppercase md:text-4xl"
        >
          Tell us about your project
        </h2>

        <form
          action={formAction}
          className="mt-10 flex flex-col gap-4"
          noValidate={false}
        >
          <label className="sr-only" htmlFor="contact-name">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            required
            autoComplete="name"
            placeholder=">> Name (person or company)"
            className={inputClass}
          />
          <label className="sr-only" htmlFor="contact-email">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder=">> Email"
            className={inputClass}
          />
          <label className="sr-only" htmlFor="contact-message">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={6}
            placeholder=">> What are you planning?"
            className={`${inputClass} resize-none`}
          />
          {/* Honeypot: hidden from people and screen readers */}
          <div
            aria-hidden="true"
            className="absolute -left-[9999px] h-px w-px overflow-hidden"
          >
            <label htmlFor="contact-company-site">Company website</label>
            <input
              id="contact-company-site"
              name="company_site"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <button
            type="submit"
            disabled={isPending || state.status === "sent"}
            className="meta group bg-paper text-ink hover:bg-signal mt-2 flex w-fit items-center gap-3 px-5 py-3 transition-colors hover:text-white disabled:opacity-60"
          >
            <span aria-hidden="true">&gt;&gt;</span> {buttonLabel}
          </button>

          <p
            role="status"
            aria-live="polite"
            className={`min-h-6 text-sm ${state.status === "error" ? "text-[#ff8a7a]" : "text-term"}`}
          >
            {state.message}
          </p>
        </form>

        <div className="mt-auto flex flex-col gap-4 border-t border-white/15 pt-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-2">
            <span className="meta text-white/50">Prefer email?</span>
            <a
              href={`mailto:${site.email}`}
              className="text-sm font-bold hover:underline"
            >
              {site.email}
            </a>
          </div>
          <SocialLinks className="text-white/70" />
        </div>
      </motion.div>
    </div>
  );
}
