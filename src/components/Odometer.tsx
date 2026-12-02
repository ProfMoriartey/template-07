"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ease } from "~/lib/motion";
import { usePrefs } from "~/lib/prefs";

// Shows a short number where only the digits that change roll: the old digit goes up and out,
// the new one follows 0.06 s behind, 0.45 s each, 0.05 s between changed digits.

export default function Odometer({
  value,
  previous,
  className = "",
}: {
  value: string;
  previous: string;
  className?: string;
}) {
  const { mt } = usePrefs();
  let changed = 0;

  return (
    <span
      className={`inline-flex tabular-nums ${className}`}
      aria-label={value}
      role="text"
    >
      {value.split("").map((digit, i) => {
        const moves = previous[i] !== digit;
        const delay = moves ? changed++ * 0.05 : 0;
        return (
          <span
            key={i}
            aria-hidden="true"
            className="relative inline-block overflow-hidden leading-[0.9]"
          >
            <span className="invisible">{digit}</span>
            <AnimatePresence initial={false}>
              <motion.span
                key={`${i}-${digit}`}
                className="absolute inset-0"
                initial={{ y: "101%" }}
                animate={{
                  y: "0%",
                  transition: {
                    duration: mt(0.45),
                    ease: ease.osmo,
                    delay: delay + 0.06,
                  },
                }}
                exit={{
                  y: "-101%",
                  transition: { duration: mt(0.45), ease: ease.osmo, delay },
                }}
              >
                {digit}
              </motion.span>
            </AnimatePresence>
          </span>
        );
      })}
    </span>
  );
}
