import { motion, useMotionValue, useReducedMotion, useSpring, type Variants } from "motion/react";
import { Fragment, useRef, type ReactNode, type CSSProperties } from "react";

export const ease = [0.22, 1, 0.36, 1] as const;
export const easeInOut = [0.76, 0, 0.24, 1] as const;

/** Fades and lifts its children into place when they enter the viewport. */
export function Reveal({ children, delay = 0, y = 28, className, as = "div" }: { children: ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "li" | "span" | "p" }) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </Comp>
  );
}

const wordVariants: Variants = {
  hidden: { y: "110%", rotate: 4 },
  show: (i: number) => ({ y: "0%", rotate: 0, transition: { duration: 1, delay: i * 0.06, ease } }),
};

/** Splits lines into words; each word rises from behind a mask. */
export function SplitWords({ lines, className, delay = 0, play = true, inView = false }: { lines: string[]; className?: string; delay?: number; play?: boolean; inView?: boolean }) {
  const reduce = useReducedMotion();
  let n = 0;
  const trigger = inView
    ? { initial: reduce ? false : ("hidden" as const), whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } }
    : { initial: reduce ? false : ("hidden" as const), animate: play ? "show" : "hidden" };
  return (
    <motion.span className={className} {...trigger} style={{ display: "block" }}>
      {lines.map((line, li) => (
        <span key={li} className="split-line">
          {line.split(" ").map((w, wi) => (
            <Fragment key={wi}>
              <span className="split-mask">
                <motion.span className="split-word" variants={wordVariants} custom={n++ + delay / 0.06}>
                  {w}
                </motion.span>
              </span>
              {wi < line.split(" ").length - 1 ? " " : null}
            </Fragment>
          ))}
        </span>
      ))}
    </motion.span>
  );
}

/** Pulls its child toward the pointer while hovered. */
export function Magnetic({ children, strength = 0.35, className, style }: { children: ReactNode; strength?: number; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 15, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 15, mass: 0.4 });
  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: sx, y: sy, display: "inline-flex", ...style }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.div>
  );
}

/** A hairline that draws itself from left to right when it scrolls into view. */
export function Rule({ className, delay = 0, origin = "left" }: { className?: string; delay?: number; origin?: "left" | "right" | "top" }) {
  const reduce = useReducedMotion();
  const vertical = origin === "top";
  return (
    <motion.div
      className={`rule ${vertical ? "rule--v" : ""} ${className ?? ""}`}
      style={{ transformOrigin: origin }}
      initial={reduce ? false : vertical ? { scaleY: 0 } : { scaleX: 0 }}
      whileInView={vertical ? { scaleY: 1 } : { scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, delay, ease: easeInOut }}
    />
  );
}

/** Text that rolls up to a copy of itself on hover (used in nav links). */
export function RollText({ text }: { text: string }) {
  return (
    <span className="roll" aria-label={text}>
      <span className="roll__inner" aria-hidden="true">
        {[...text].map((c, i) => (
          <span key={i} className="roll__char" style={{ transitionDelay: `${i * 18}ms` }} data-c={c === " " ? " " : c}>
            {c === " " ? " " : c}
          </span>
        ))}
      </span>
    </span>
  );
}
