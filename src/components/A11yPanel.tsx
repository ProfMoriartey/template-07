"use client";

import { usePrefs } from "~/lib/prefs";

// Accessibility options written like code: `Animations => on`.
// `variant="tab"` is the fixed tab on the right edge (desktop);
// `variant="list"` is the plain list used inside the phone menu.

function Toggle({
  label,
  on,
  onClick,
}: {
  label: string;
  on: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className="meta flex w-full items-center justify-between gap-6 px-4 py-3 text-left whitespace-nowrap transition-colors hover:bg-white/10"
    >
      <span>{label}</span>
      <span aria-hidden="true">
        =&gt;{" "}
        <span className={on ? "text-term" : "text-white/60"}>
          {on ? "on" : "off"}
        </span>
      </span>
    </button>
  );
}

export default function A11yPanel({
  variant = "tab",
}: {
  variant?: "tab" | "list";
}) {
  const { reducedMotion, toggleMotion, readable, toggleReadable } = usePrefs();

  const toggles = (
    <>
      <Toggle label="Animations" on={!reducedMotion} onClick={toggleMotion} />
      <Toggle label="Readable mode" on={readable} onClick={toggleReadable} />
    </>
  );

  if (variant === "list") {
    return (
      <div
        role="group"
        aria-label="Accessibility options"
        className="bg-ink text-paper flex flex-col"
      >
        {toggles}
      </div>
    );
  }

  return (
    <aside
      aria-label="Accessibility options"
      className="group fixed top-1/2 right-2.5 z-[600] hidden -translate-y-1/2 lg:flex lg:items-center"
    >
      <div
        role="group"
        aria-label="Accessibility options"
        className="bg-ink text-paper pointer-events-none mr-2 flex translate-x-2 flex-col opacity-0 transition-[opacity,translate] duration-[var(--dur-fast)] group-focus-within:pointer-events-auto group-focus-within:translate-x-0 group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:translate-x-0 group-hover:opacity-100"
      >
        {toggles}
      </div>
      <button
        type="button"
        aria-label="Accessibility options"
        className="bg-ink text-paper flex h-8 w-8 items-center justify-center"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="12" cy="4" r="2" fill="currentColor" />
          <path
            d="M4 8.5 12 10l8-1.5M12 10v5m0 0-3 6m3-6 3 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="square"
          />
        </svg>
      </button>
    </aside>
  );
}
