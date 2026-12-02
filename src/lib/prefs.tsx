"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { INSTANT } from "./motion";

// Visitor preferences set from the accessibility tab, stored in this browser only.
// motion: "auto" follows the OS reduced-motion setting; "on" and "off" override it.

type MotionPref = "auto" | "on" | "off";

const MOTION_KEY = "pref:motion";
const READABLE_KEY = "pref:readable";

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage can be blocked (private windows); the setting then lasts for this page only.
  }
}

function subscribeOsMotion(callback: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

const osReduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

interface Prefs {
  /** True when animations should not play */
  reducedMotion: boolean;
  toggleMotion: () => void;
  readable: boolean;
  toggleReadable: () => void;
  /** Duration helper: returns `seconds`, or an instant duration when animations are off */
  mt: (seconds: number) => number;
}

const PrefsContext = createContext<Prefs | null>(null);

export function PrefsProvider({ children }: { children: React.ReactNode }) {
  const [motionPref, setMotionPref] = useState<MotionPref>("auto");
  const [readable, setReadable] = useState(false);
  const os = useSyncExternalStore(subscribeOsMotion, osReduced, () => false);

  useEffect(() => {
    const stored = read(MOTION_KEY);
    if (stored === "on" || stored === "off") setMotionPref(stored);
    setReadable(read(READABLE_KEY) === "1");
  }, []);

  const reducedMotion = motionPref === "off" || (motionPref === "auto" && os);

  useEffect(() => {
    document.documentElement.classList.toggle("reduced-motion", reducedMotion);
  }, [reducedMotion]);

  useEffect(() => {
    document.documentElement.classList.toggle("readable", readable);
  }, [readable]);

  const toggleMotion = useCallback(() => {
    const next: MotionPref = reducedMotion ? "on" : "off";
    setMotionPref(next);
    write(MOTION_KEY, next);
  }, [reducedMotion]);

  const toggleReadable = useCallback(() => {
    setReadable((value) => {
      write(READABLE_KEY, value ? "0" : "1");
      return !value;
    });
  }, []);

  const mt = useCallback(
    (seconds: number) => (reducedMotion ? INSTANT : seconds),
    [reducedMotion],
  );

  const value = useMemo(
    () => ({ reducedMotion, toggleMotion, readable, toggleReadable, mt }),
    [reducedMotion, toggleMotion, readable, toggleReadable, mt],
  );

  return (
    <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>
  );
}

export function usePrefs(): Prefs {
  const prefs = useContext(PrefsContext);
  if (!prefs) throw new Error("usePrefs must be used inside <PrefsProvider>");
  return prefs;
}

// Runs in <head> before the first paint so the right classes are set straight away.
export const prefsBootScript = `(function(){try{var d=document.documentElement,m=localStorage.getItem("${MOTION_KEY}");if(m==="off"||(m!=="on"&&matchMedia("(prefers-reduced-motion: reduce)").matches))d.classList.add("reduced-motion");if(localStorage.getItem("${READABLE_KEY}")==="1")d.classList.add("readable")}catch(e){}})();`;

// ---------- Intro hand-off ----------
// The preloader (or a skipped preloader) marks the intro as done; the hero waits for it.

let introDone = false;
const introListeners = new Set<() => void>();

export function finishIntro() {
  if (introDone) return;
  introDone = true;
  introListeners.forEach((listener) => listener());
}

function subscribeIntro(listener: () => void) {
  introListeners.add(listener);
  return () => introListeners.delete(listener);
}

export function useIntroDone() {
  return useSyncExternalStore(
    subscribeIntro,
    () => introDone,
    () => false,
  );
}
