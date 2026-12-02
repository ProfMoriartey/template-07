"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { animate } from "framer-motion";
import { useLenis } from "lenis/react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
} from "react";
import { ease } from "~/lib/motion";
import { usePrefs } from "~/lib/prefs";
import { site } from "~/data/site";

// Page transition: columns wipe down over the page, the destination's label and the
// studio name show while the new page mounts, then the columns carry on down and off.
// Each column is two layers: a signal-blue leading edge and the ink body behind it.
// Skipped completely when animations are off.

const COLUMNS = 5;
const STAGGER = 0.07;
const WIPE = 0.55;
const HOLD = 0.25;

type Navigate = (href: string, label?: string) => void;

const TransitionContext = createContext<Navigate | null>(null);

function splitHash(href: string) {
  const [path = "/", hash] = href.split("#");
  return { path: path || "/", hash: hash ? `#${hash}` : "" };
}

export function TransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();
  const { reducedMotion } = usePrefs();
  const overlayRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const busy = useRef(false);
  const waiting = useRef<{ path: string; resolve: () => void } | null>(null);

  // Resolve the pending navigation once the new route has rendered
  useEffect(() => {
    if (waiting.current?.path === pathname) {
      waiting.current.resolve();
      waiting.current = null;
    }
  }, [pathname]);

  const scrollToHash = useCallback(
    (hash: string) => {
      const target = hash ? document.querySelector<HTMLElement>(hash) : null;
      if (lenis)
        lenis.scrollTo(target ?? 0, {
          offset: target ? -72 : 0,
          immediate: !target,
        });
      else if (target)
        target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      else window.scrollTo(0, 0);
      if (target) target.focus({ preventScroll: true });
    },
    [lenis, reducedMotion],
  );

  const navigate = useCallback<Navigate>(
    (href, nextLabel) => {
      const { path, hash } = splitHash(href);

      // Same page: just scroll to the section
      if (path === pathname) {
        scrollToHash(hash);
        if (hash) history.replaceState(null, "", hash);
        return;
      }

      const overlay = overlayRef.current;
      if (reducedMotion || !overlay || busy.current) {
        router.push(href);
        return;
      }

      busy.current = true;
      setLabel(nextLabel ?? "");
      lenis?.stop();
      document.documentElement.classList.add("is-transitioning");

      const cols = Array.from(
        overlay.querySelectorAll<HTMLElement>("[data-col]"),
      );
      const edges = Array.from(
        overlay.querySelectorAll<HTMLElement>("[data-edge]"),
      );
      const caption = overlay.querySelector<HTMLElement>("[data-caption]");

      const run = async () => {
        overlay.style.visibility = "visible";
        cols.forEach((el) => (el.style.transform = "translateY(-101%)"));
        edges.forEach((el) => (el.style.transform = "translateY(-101%)"));
        if (caption) caption.style.opacity = "0";

        // Cover
        await Promise.all([
          ...edges.map((el, i) =>
            animate(
              el,
              { y: ["-101%", "0%"] },
              { duration: WIPE, ease: ease.wipe, delay: i * STAGGER },
            ),
          ),
          ...cols.map((el, i) =>
            animate(
              el,
              { y: ["-101%", "0%"] },
              { duration: WIPE, ease: ease.wipe, delay: i * STAGGER + 0.08 },
            ),
          ),
        ]);
        if (caption)
          void animate(
            caption,
            { opacity: 1 },
            { duration: 0.35, ease: ease.fade },
          );

        // Swap the page while it's covered
        const arrived = new Promise<void>((resolve) => {
          waiting.current = { path, resolve };
        });
        router.push(href, { scroll: false });
        await Promise.race([arrived, new Promise((r) => setTimeout(r, 4000))]);
        window.scrollTo(0, 0);
        lenis?.scrollTo(0, { immediate: true, force: true });
        await new Promise((r) => setTimeout(r, HOLD * 1000));

        // Reveal: columns carry on downwards, last one first
        if (caption)
          void animate(
            caption,
            { opacity: 0 },
            { duration: 0.25, ease: ease.fade },
          );
        const last = cols.length - 1;
        await Promise.all([
          ...cols.map((el, i) =>
            animate(
              el,
              { y: ["0%", "101%"] },
              {
                duration: WIPE,
                ease: ease.wipe,
                delay: (last - i) * STAGGER + 0.1,
              },
            ),
          ),
          ...edges.map((el, i) =>
            animate(
              el,
              { y: ["0%", "101%"] },
              {
                duration: WIPE,
                ease: ease.wipe,
                delay: (last - i) * STAGGER + 0.18,
              },
            ),
          ),
        ]);

        overlay.style.visibility = "hidden";
        if (hash) scrollToHash(hash);
      };

      run()
        .catch(() => router.push(href))
        .finally(() => {
          busy.current = false;
          lenis?.start();
          document.documentElement.classList.remove("is-transitioning");
        });
    },
    [lenis, pathname, reducedMotion, router, scrollToHash],
  );

  // Arriving on a URL with a hash (e.g. /#services from another page without the transition)
  useEffect(() => {
    if (window.location.hash && pathname === "/") {
      const t = setTimeout(() => scrollToHash(window.location.hash), 50);
      return () => clearTimeout(t);
    }
  }, [pathname, scrollToHash]);

  return (
    <TransitionContext.Provider value={navigate}>
      {children}
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[800] flex overflow-hidden"
        style={{ visibility: "hidden" }}
      >
        {Array.from({ length: COLUMNS }, (_, i) => (
          <div key={i} className="relative h-full flex-1">
            <div data-edge className="bg-signal absolute inset-0" />
            <div data-col className="bg-ink absolute inset-0 -mb-px" />
          </div>
        ))}
        <div
          data-caption
          className="text-paper absolute inset-0 flex flex-col items-center justify-center gap-4 opacity-0"
        >
          <span className="meta text-white/60">{site.name}</span>
          <span className="font-display brackets text-3xl uppercase md:text-5xl">
            {label || "Loading"}
          </span>
        </div>
      </div>
    </TransitionContext.Provider>
  );
}

export function useNavigate(): Navigate {
  const navigate = useContext(TransitionContext);
  if (!navigate)
    throw new Error("useNavigate must be used inside <TransitionProvider>");
  return navigate;
}

type TransitionLinkProps = ComponentProps<typeof Link> & {
  href: string;
  /** Text shown on the transition screen, e.g. the page name */
  label?: string;
};

// A next/link that plays the page transition. Modified clicks (new tab etc.) behave normally.
export function TransitionLink({
  href,
  label,
  onClick,
  ...props
}: TransitionLinkProps) {
  const navigate = useNavigate();
  return (
    <Link
      href={href}
      scroll={false}
      onClick={(event) => {
        onClick?.(event);
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          props.target === "_blank"
        )
          return;
        event.preventDefault();
        navigate(href, label);
      }}
      {...props}
    />
  );
}
