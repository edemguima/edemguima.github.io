import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity, wrap } from "motion/react";
import { useRef } from "react";
import { useLocale } from "../i18n/LocaleContext";
import { Star } from "../components/icons";

/** Skills ticker: drifts on its own; scroll speed pushes it and scroll direction flips it. */
export function Marquee() {
  const { content } = useLocale();
  const reduce = useReducedMotion();
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(vel, [-1000, 0, 1000], [-5, 0, 5], { clamp: false });
  const dir = useRef(1);
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let move = dir.current * -2.2 * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    move += move * Math.abs(f);
    base.set(base.get() + move);
  });

  const items = [...content.skills, ...content.skills];
  return (
    <section className="marquee" aria-label="Skills">
      <motion.ul className="marquee__track" style={{ x }}>
        {[...items, ...items].map((s, i) => (
          <li key={i} aria-hidden={i >= content.skills.length}>
            <Star width={22} height={22} className="marquee__star" />
            <span>{s}</span>
          </li>
        ))}
      </motion.ul>
    </section>
  );
}
