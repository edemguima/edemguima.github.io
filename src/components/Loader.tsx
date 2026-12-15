import { motion } from "motion/react";
import { useEffect, useId } from "react";
import { LOGO_PATH } from "./icons";
import { easeInOut } from "./motion";

// A wide wave whose top edge is the "liquid" surface; it rises through the logo.
const WAVE = "M-60 6 Q-52.5 0 -45 6 T-30 6 T-15 6 T0 6 T15 6 T30 6 T45 6 T60 6 T75 6 T90 6 T105 6 V80 H-60 Z";

/** Intro: the logo outline appears and fills up from the bottom like liquid, then the curtain lifts. */
export function Loader({ onDone }: { onDone: () => void }) {
  const id = useId().replace(/:/g, "");

  useEffect(() => {
    const t = setTimeout(onDone, 2000);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div className="loader" exit={{ y: "-100%", transition: { duration: 0.9, ease: easeInOut } }}>
      <svg viewBox="-2 -2 55 51" className="loader__logo" aria-label="Edem Guimarães" role="img">
        <defs>
          <clipPath id={`logo-${id}`}>
            <path d={LOGO_PATH} />
          </clipPath>
        </defs>
        <path d={LOGO_PATH} fill="rgba(255,255,255,0.14)" />
        <g clipPath={`url(#logo-${id})`}>
          <motion.g initial={{ y: 50 }} animate={{ y: -12 }} transition={{ duration: 1.6, ease: [0.45, 0, 0.25, 1] }}>
            <motion.path d={WAVE} fill="#fff" initial={{ x: 0 }} animate={{ x: 30 }} transition={{ duration: 1.6, ease: "linear" }} />
          </motion.g>
        </g>
      </svg>
    </motion.div>
  );
}
