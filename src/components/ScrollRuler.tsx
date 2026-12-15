import { motion, useScroll, useSpring, useTransform } from "motion/react";

/** A design-tool ruler pinned to the left edge; the marker shows how far you've read. */
export function ScrollRuler({ ready }: { ready: boolean }) {
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const top = useTransform(p, [0, 1], ["0%", "100%"]);
  const pct = useTransform(p, (v) => `${Math.round(v * 100)}`);
  return (
    <motion.div className="ruler" aria-hidden="true" initial={{ opacity: 0, x: -20 }} animate={ready ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.8, duration: 0.8 }}>
      <div className="ruler__ticks">
        {Array.from({ length: 21 }).map((_, i) => <span key={i} className={i % 5 === 0 ? "major" : ""} />)}
      </div>
      <motion.div className="ruler__mark" style={{ top }}>
        <motion.span>{pct}</motion.span>
      </motion.div>
    </motion.div>
  );
}
