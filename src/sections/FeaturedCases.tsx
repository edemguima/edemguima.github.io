import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, useVelocity, useSpring, useAnimationFrame, useMotionValue, type MotionValue } from "motion/react";
import { useRef, useState } from "react";
import { useLocale } from "../i18n/LocaleContext";
import { scrollToTarget } from "../hooks/useSmoothScroll";
import { cursorProps } from "../components/cursorStore";
import { ArrowLong, Lock, Pointer } from "../components/icons";
import { getCaseSync } from "../content";
import { openGate, useLockedState } from "../content/locked";
import { Reveal, Rule, SplitWords, ease } from "../components/motion";
import { RotatingText } from "../components/RotatingText";
import type { CaseSummary } from "../content";

export function FeaturedCases() {
  const { content } = useLocale();
  const c = content.cases;
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start 140px", "end end"] });
  const [active, setActive] = useState(0);
  const n = c.items.length;

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(n - 1, Math.max(0, Math.round(v * (n - 1)))));
  });

  return (
    <section id="cases" className="cases">
      <div className="container-wide">
        <div className="section-head">
          <h2 className="h2">
            <SplitWords lines={c.title} inView />
          </h2>
          <div className="section-head__aside">
            <Pointers />
            <div className="section-head__note">
              <ArrowLong width={12} height={34} className="bob" />
              <Reveal delay={0.2}><p>{c.subtitle}</p></Reveal>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <Rule />
        <div className="cases__stack" ref={stackRef}>
          {c.items.map((item, i) => (
            <CaseCard key={item.slug} item={item} index={i} total={n} progress={scrollYProgress} viewLabel={c.viewCase} />
          ))}
          <nav className="cases__dots" aria-label="Cases">
            {c.items.map((item, i) => (
              <button
                key={item.slug}
                className={`cases__dot ${active === i ? "is-active" : ""}`}
                style={{ top: `calc(var(--stack-top) + ${160 + i * 34}px)` }}
                aria-label={item.client}
                aria-current={active === i}
                onClick={() => scrollToTarget(`#case-${item.slug}`, -140 - i * 28)}
              >
                {active === i && <motion.span layoutId="case-dot" className="cases__dot-fill" />}
                <span className="cases__dot-label">{item.client}</span>
              </button>
            ))}
          </nav>
        </div>
        <ScrollBadge text={c.scrollBadge} />
      </div>
    </section>
  );
}

function CaseCard({ item, index, total, progress, viewLabel }: { item: CaseSummary; index: number; total: number; progress: MotionValue<number>; viewLabel: string }) {
  const reduce = useReducedMotion();
  const { locale, content } = useLocale();
  useLockedState();
  const locked = !!item.locked && !getCaseSync(locale, item.slug);
  const ref = useRef<HTMLAnchorElement>(null);
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - 1 - index) * 0.05]);
  const dim = useTransform(progress, [start, 1], [0, (total - 1 - index) * 0.12]);
  const { scrollYProgress: local } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(local, [0, 1], ["-10%", "10%"]);
  const num = String(index + 1).padStart(2, "0");

  return (
    <div className="case-sticky" id={`case-${item.slug}`} style={{ top: `calc(var(--stack-top) + ${index * 28}px)` }}>
      <motion.a
        ref={ref}
        href={item.href}
        className={`case case--${item.theme} ${item.locked ? "case--locked" : ""}`}
        style={{ scale: reduce ? 1 : scale }}
        onClick={locked ? (e) => { e.preventDefault(); openGate(item.slug); } : undefined}
        aria-haspopup={locked ? "dialog" : undefined}
        initial={reduce ? false : { y: 80, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        transition={{ duration: 1, ease }}
        {...cursorProps({ variant: "label", label: locked ? content.access.cursor : viewLabel })}
      >
        <div className="case__info">
          <div className="case__eyebrow">
            <span>{num}</span>
            <span className="case__dash" />
            <span>{item.client}</span>
          </div>
          <h3 className="case__title">{item.title}</h3>
          <p className="case__tags">{item.tags.join("  •  ")}</p>
          <span className="case__cta">
            {locked ? content.access.badge : viewLabel}
            <svg viewBox="0 0 24 12" width="24" height="12" aria-hidden="true"><path d="M0 6h22M17 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
          </span>
        </div>
        <div className="case__media">
          <motion.img src={item.cover.src} alt={item.cover.alt} style={{ y: reduce ? 0 : imgY }} loading="lazy" />
          {item.locked && (
            <span className={`case__lock ${locked ? "" : "is-open"}`}>
              <span className="case__lock-icon"><Lock open={!locked} width={22} height={22} /></span>
              <span className="case__lock-label">{locked ? content.access.badge : content.access.eyebrow}</span>
            </span>
          )}
        </div>
        <motion.span className="case__shade" style={{ opacity: dim }} aria-hidden="true" />
      </motion.a>
    </div>
  );
}

/* Three pointers that chase each other, like a multiplayer canvas */
function Pointers() {
  return (
    <span className="pointers" aria-hidden="true">
      <Pointer width={16} height={18} className="pointers__p p1" />
      <Pointer width={16} height={18} className="pointers__p p2" />
      <Pointer width={16} height={18} className="pointers__p p3" filled />
    </span>
  );
}

/* "Don't stop me now": spins on its own and speeds up with scroll velocity */
function ScrollBadge({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const vel = useVelocity(scrollY);
  const sv = useSpring(vel, { damping: 50, stiffness: 300 });
  const rot = useMotionValue(0);
  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const boost = Math.min(Math.abs(sv.get()) / 60, 25);
    const dir = sv.get() < 0 ? -1 : 1;
    rot.set(rot.get() + dir * (delta / 1000) * (24 + boost * 14));
  });
  return (
    <div className="scrollbadge-wrap">
      <motion.button
        className="scrollbadge"
        onClick={() => scrollToTarget("#experience", -40)}
        aria-label="Scroll to the next section"
        initial={reduce ? false : { scale: 0, rotate: -120 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 120, damping: 14 }}
        whileHover={{ scale: 1.08 }}
        {...cursorProps({ variant: "hidden" })}
      >
        <motion.span className="scrollbadge__ring" style={{ rotate: rot }}>
          <RotatingText text={text} size={200} fontSize={14} />
        </motion.span>
        <span className="scrollbadge__core">
          <svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true">
            <g className="scrollbadge__rays">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
                <line key={a} x1="60" y1="14" x2="60" y2="30" transform={`rotate(${a} 60 60)`} />
              ))}
            </g>
            <rect x="46" y="36" width="28" height="48" rx="14" className="scrollbadge__mouse" />
            <rect x="57.5" y="44" width="5" height="10" rx="2.5" className="scrollbadge__wheel" />
            <path d="M60 60v14M55 69l5 5 5-5" className="scrollbadge__arrow" />
          </svg>
        </span>
      </motion.button>
    </div>
  );
}
