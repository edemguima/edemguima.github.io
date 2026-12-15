import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "../i18n/LocaleContext";
import { scrollToTarget } from "../hooks/useSmoothScroll";
import { cursorProps, setCursor } from "../components/cursorStore";
import { Connector, Heart, ToolAnchor, ToolArc, ToolNode, ToolRect } from "../components/icons";
import { SplitWords, ease, easeInOut } from "../components/motion";
import { useMedia } from "../hooks/useMedia";

export function Hero({ ready }: { ready: boolean }) {
  const { content } = useLocale();
  const h = content.hero;
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const artY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  const small = useMedia("(max-width: 900px)");
  const artRef = useRef<HTMLDivElement>(null);

  // Keep the circle's right edge exactly 10px away from the intro's selection box.
  useEffect(() => {
    const art = artRef.current;
    const hero = ref.current;
    if (!art || !hero) return;
    // offset of an element relative to the hero, ignoring transforms (entrance animations)
    const offset = (el: HTMLElement) => {
      let x = 0, y = 0, n: HTMLElement | null = el;
      while (n && n !== hero) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent as HTMLElement | null; }
      return { x, y };
    };
    const fit = () => {
      const sel = hero.querySelector<HTMLElement>(".selbox");
      const likeWrap = hero.querySelector<HTMLElement>(".hero__likewrap");
      if (!sel || !likeWrap) return;
      if (small) {
        // Phones/tablets: the circle sits on the like-button row, aligned right
        const size = likeWrap.offsetHeight;
        art.style.left = "";
        art.style.width = `${size}px`;
        art.style.top = `${offset(likeWrap).y}px`;
        return;
      }
      // Desktop: right edge always 10px from the selection box (8px = handle overhang)
      const selLeft = offset(sel).x - 8;
      const minLeft = 24;
      const width = Math.max(0, Math.min(470, selLeft - 10 - minLeft));
      art.style.width = `${width}px`;
      art.style.left = `${selLeft - 10 - width}px`;
      art.style.top = "";
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(hero);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, [small]);
  const d = (s: number) => (ready ? s : 99);

  return (
    <section id="top" className="hero" ref={ref}>
      <motion.div ref={artRef} className="hero__art" style={{ y: reduce || small ? 0 : artY }}>
        <PenCircle play={ready} />
      </motion.div>

      <div className="container">
        <div className="hero__meta">
          <motion.div className="hero__who" initial={{ opacity: 0, y: 16 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: d(0.2), duration: 0.8, ease }}>
            <NameWithPhoto />
            <Connector className="hero__chevrons" width={64} height={16} aria-hidden="true" />
            <WorkingAt />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: d(0.35), duration: 0.8, ease }}>
            <Toolbar />
          </motion.div>
        </div>
        <motion.div className="rule" style={{ transformOrigin: "left" }} initial={{ scaleX: 0 }} animate={ready ? { scaleX: 1 } : {}} transition={{ delay: d(0.3), duration: 1.4, ease: easeInOut }} />

        <motion.h1 className="hero__title" style={{ y: reduce ? 0 : titleY }}>
          <SplitWords lines={h.headline} play={ready} delay={0.35} />
        </motion.h1>

        <div className="hero__body">
          <SelectionBox play={ready}>
            {h.intro.map((p, i) => (
              <motion.p key={i} initial={{ opacity: 0, y: 12 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: d(1.05 + i * 0.12), duration: 0.8, ease }}>
                {p}
              </motion.p>
            ))}
          </SelectionBox>
          <motion.div className="hero__likewrap" initial={{ opacity: 0, scale: 0.6 }} animate={ready ? { opacity: 1, scale: 1 } : {}} transition={{ delay: d(1.3), type: "spring", stiffness: 260, damping: 16 }}>
            <LikeButton />
          </motion.div>
        </div>

        <KeepGoing play={ready} />
      </div>
    </section>
  );
}

/* ---------- Name: hover reveals the portrait ---------- */
function NameWithPhoto() {
  const { content } = useLocale();
  const [show, setShow] = useState(false);
  const mx = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 200, damping: 20 });
  const rot = useTransform(sx, [-120, 120], [-10, 6]);
  return (
    <span
      className="hero__name"
      tabIndex={0}
      onPointerEnter={() => setShow(true)}
      onPointerLeave={() => { setShow(false); mx.set(0); }}
      onFocus={() => setShow(true)}
      onBlur={() => setShow(false)}
      onPointerMove={(e) => {
        const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
        mx.set(e.clientX - r.left - r.width / 2);
      }}
    >
      {content.hero.name}
      <AnimatePresence>
        {show && (
          <motion.span
            className="hero__photo"
            style={{ x: sx, rotate: rot }}
            initial={{ opacity: 0, scale: 0.5, y: 30, clipPath: "inset(100% 0 0 0)" }}
            animate={{ opacity: 1, scale: 1, y: 0, clipPath: "inset(0% 0 0 0)" }}
            exit={{ opacity: 0, scale: 0.7, y: 20, transition: { duration: 0.25 } }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            <img src={content.hero.photo.src} alt={content.hero.photo.alt} />
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}

/* ---------- "Working at Itaú": hover deals a stack of resume cards ---------- */
function WorkingAt() {
  const { content } = useLocale();
  const [hover, setHover] = useState(false);
  return (
    <a
      href="#experience"
      className="hero__work"
      onClick={(e) => { e.preventDefault(); scrollToTarget("#experience", -40); }}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
    >
      {content.hero.workingAt}{" "}
      <span className="hero__company">
        <motion.span className="hero__company-name" animate={{ y: hover ? "120%" : "0%", opacity: hover ? 0 : 1 }} transition={{ duration: 0.35, ease }}>
          {content.hero.company}
        </motion.span>
        <span className="hero__cards" aria-hidden={!hover}>
          {[2, 1, 0].map((i) => (
            <motion.span
              key={i}
              className="hero__card"
              initial={false}
              animate={hover ? { x: i * 5, y: -i * 5, opacity: 1, rotate: 0 } : { x: -10, y: 24, opacity: 0, rotate: -8 }}
              transition={{ type: "spring", stiffness: 380, damping: 22, delay: hover ? (2 - i) * 0.05 : 0 }}
            >
              {i === 0 ? content.hero.resumeHint : ""}
            </motion.span>
          ))}
        </span>
      </span>
    </a>
  );
}

/* ---------- Vector-tool toolbar ---------- */
const tools = [
  { Icon: ToolNode, name: "Node", anim: { scaleY: [1, 0.72, 1.08, 1] } },
  { Icon: ToolRect, name: "Rectangle", anim: { scaleX: [1, 1.25, 0.9, 1] } },
  { Icon: ToolArc, name: "Arc", anim: { rotate: [0, -24, 12, 0] } },
  { Icon: ToolAnchor, name: "Anchor", anim: { y: [0, -6, 2, 0] } },
];

function Toolbar() {
  const [active, setActive] = useState(0);
  const [tick, setTick] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => { setActive((a) => (a + 1) % tools.length); setTick((n) => n + 1); }, 2600);
    return () => clearInterval(t);
  }, [reduce]);
  return (
    <div className="toolbar" role="group" aria-label="Design tools">
      {tools.map(({ Icon, name, anim }, i) => (
        <motion.button
          key={name}
          type="button"
          className={`toolbar__btn ${active === i ? "is-active" : ""}`}
          aria-label={name}
          aria-pressed={active === i}
          onPointerEnter={(e) => { setActive(i); setTick((n) => n + 1); if (e.pointerType === "mouse") setCursor({ variant: "link" }); }}
          onPointerLeave={() => setCursor({ variant: "default" })}
          onClick={() => { setActive(i); setTick((n) => n + 1); }}
        >
          {active === i && <motion.span layoutId="tool-active" className="toolbar__active" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
          <motion.span key={active === i ? tick : "idle"} animate={active === i ? anim : {}} transition={{ duration: 0.7, ease: "easeInOut" }} style={{ display: "flex" }}>
            <Icon width={26} height={26} />
          </motion.span>
        </motion.button>
      ))}
    </div>
  );
}

/* ---------- Pen-tool circle: its top bezier handle follows the pointer ---------- */
function PenCircle({ play }: { play: boolean }) {
  const reduce = useReducedMotion();
  const ang = useMotionValue(0);
  const len = useMotionValue(110);
  const sAng = useSpring(ang, { stiffness: 90, damping: 14 });
  const sLen = useSpring(len, { stiffness: 90, damping: 14 });

  useEffect(() => {
    if (reduce) return;
    const move = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      ang.set(nx * 0.7);
      len.set(110 + ny * 70);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [ang, len, reduce]);

  const c = 190.5, r = 180, k = 99.4;
  const T = [c, c - r], R = [c + r, c], B = [c, c + r], L = [c - r, c];
  const path = useTransform([sAng, sLen], ([a, l]: number[]) => {
    const hx = Math.cos(a) * l, hy = Math.sin(a) * l;
    return `M${T[0]},${T[1]} C${T[0] + hx},${T[1] + hy} ${R[0]},${R[1] - k} ${R[0]},${R[1]} C${R[0]},${R[1] + k} ${B[0] + k},${B[1]} ${B[0]},${B[1]} C${B[0] - k},${B[1]} ${L[0]},${L[1] + k} ${L[0]},${L[1]} C${L[0]},${L[1] - k} ${T[0] - hx},${T[1] - hy} ${T[0]},${T[1]}`;
  });
  const h1x = useTransform([sAng, sLen], ([a, l]: number[]) => T[0] + Math.cos(a) * l);
  const h1y = useTransform([sAng, sLen], ([a, l]: number[]) => T[1] + Math.sin(a) * l);
  const h2x = useTransform([sAng, sLen], ([a, l]: number[]) => T[0] - Math.cos(a) * l);
  const h2y = useTransform([sAng, sLen], ([a, l]: number[]) => T[1] - Math.sin(a) * l);

  const show = play ? "on" : "off";
  return (
    <svg viewBox="-4 -4 389 389" className="pencircle" aria-hidden="true">
      <motion.rect x="0.5" y="0.5" width="380" height="380" className="pencircle__bbox" initial={{ opacity: 0 }} animate={{ opacity: play ? 1 : 0 }} transition={{ delay: 1.2, duration: 0.8 }} />
      <motion.path d={path} className="pencircle__stroke" initial={{ pathLength: 0 }} animate={{ pathLength: play ? 1 : 0 }} transition={{ delay: 0.5, duration: 1.8, ease: easeInOut }} />
      <motion.g initial="off" animate={show} variants={{ on: { transition: { staggerChildren: 0.08, delayChildren: 1.5 } }, off: {} }}>
        <motion.line x1={h2x} y1={h2y} x2={h1x} y2={h1y} className="pencircle__handle" variants={{ off: { opacity: 0 }, on: { opacity: 1 } }} />
        {[[h1x, h1y], [h2x, h2y]].map(([x, y], i) => (
          <motion.circle key={`h${i}`} cx={x} cy={y} r="4" className="pencircle__knob" variants={{ off: { scale: 0 }, on: { scale: 1 } }} />
        ))}
        {[T, R, B, L].map(([x, y], i) => (
          <motion.circle key={i} cx={x} cy={y} r="4" className="pencircle__anchor" variants={{ off: { scale: 0 }, on: { scale: 1 } }} />
        ))}
      </motion.g>
      <motion.g className="pencircle__star" style={{ originX: "190.5px", originY: "190.5px" }} initial={{ scale: 0, rotate: -90 }} animate={play ? { scale: 1, rotate: 0 } : {}} transition={{ delay: 1.1, type: "spring", stiffness: 80, damping: 12 }}>
        <g className={reduce ? "" : "spin-slow"} style={{ transformOrigin: "190.5px 190.5px" }}>
          <line x1="190.5" y1="122" x2="190.5" y2="259" />
          <line x1="122" y1="190.5" x2="259" y2="190.5" />
          <line x1="142" y1="142" x2="239" y2="239" />
          <line x1="239" y1="142" x2="142" y2="239" />
        </g>
      </motion.g>
    </svg>
  );
}

/* ---------- Text inside a design-tool selection box ---------- */
function SelectionBox({ children, play }: { children: React.ReactNode; play: boolean }) {
  const corners = ["tl", "tr", "bl", "br"];
  return (
    <div className="selbox">
      <motion.span className="selbox__frame" initial={{ clipPath: "inset(0 100% 100% 0)" }} animate={play ? { clipPath: "inset(0 0% 0% 0)" } : {}} transition={{ delay: 0.9, duration: 1, ease: easeInOut }} />
      {corners.map((c, i) => (
        <motion.span key={c} className={`selbox__h selbox__h--${c}`} initial={{ scale: 0 }} animate={play ? { scale: 1 } : {}} transition={{ delay: 1.4 + i * 0.06, type: "spring", stiffness: 500, damping: 18 }} />
      ))}
      <div className="selbox__text">{children}</div>
    </div>
  );
}

/* ---------- Like button with floating hearts ---------- */
type Floaty = { id: number; x: number; drift: number; size: number; rot: number; alpha: number; dur: number };
let floatyId = 0;
const makeFloaty = (): Floaty => ({
  id: floatyId++,
  x: (Math.random() - 0.5) * 18,
  drift: (Math.random() - 0.5) * 70,
  size: 12 + Math.random() * 14,
  rot: (Math.random() - 0.5) * 50,
  alpha: 0.3 + Math.random() * 0.7,
  dur: 1.3 + Math.random() * 0.9,
});

/* Hover fills the heart and releases a live stream of little hearts (TikTok style) */
function LikeButton() {
  const { content } = useLocale();
  const reduce = useReducedMotion();
  const [liked, setLiked] = useState(() => {
    try { return localStorage.getItem("liked") === "1"; } catch { return false; }
  });
  const [streaming, setStreaming] = useState(false);
  const [hearts, setHearts] = useState<Floaty[]>([]);
  const touchTimer = useRef<ReturnType<typeof setTimeout>>();

  const spawn = (n = 1) => {
    if (reduce) return;
    const fresh = Array.from({ length: n }, makeFloaty);
    setHearts((h) => [...h.slice(-40), ...fresh]);
    fresh.forEach((f) => setTimeout(() => setHearts((h) => h.filter((x) => x.id !== f.id)), f.dur * 1000 + 100));
  };

  useEffect(() => {
    if (!streaming) return;
    spawn(2);
    const t = setInterval(() => spawn(1 + Math.round(Math.random())), 150);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [streaming]);

  const click = () => {
    const next = !liked;
    setLiked(next);
    try { localStorage.setItem("liked", next ? "1" : "0"); } catch { /* ignore */ }
    if (next) spawn(10);
  };
  const filled = liked || streaming;

  return (
    <button
      className={`like ${liked ? "is-liked" : ""} ${streaming ? "is-hover" : ""}`}
      onClick={click}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") { setStreaming(true); setCursor({ variant: "link" }); }
      }}
      onPointerLeave={() => { setStreaming(false); setCursor({ variant: "default" }); }}
      onPointerDown={(e) => {
        if (e.pointerType === "mouse") return;
        setStreaming(true);
        clearTimeout(touchTimer.current);
        touchTimer.current = setTimeout(() => setStreaming(false), 1400);
      }}
      onFocus={() => setStreaming(true)}
      onBlur={() => setStreaming(false)}
      aria-pressed={liked}
      aria-label={liked ? content.hero.liked : content.hero.like}
      title={liked ? content.hero.liked : content.hero.like}
    >
      <motion.span key={String(filled)} initial={{ scale: 0.5 }} animate={{ scale: streaming ? [1, 1.18, 1] : 1 }} transition={streaming ? { duration: 0.7, repeat: Infinity, ease: "easeInOut" } : { type: "spring", stiffness: 500, damping: 12 }} style={{ display: "flex" }}>
        <Heart width={26} height={26} filled={filled} />
      </motion.span>
      <span className="like__stream" aria-hidden="true">
        {hearts.map((f) => (
          <motion.span
            key={f.id}
            className="like__mini"
            style={{ color: "#fff" }}
            initial={{ x: f.x, y: 0, opacity: 0, scale: 0.2, rotate: 0 }}
            animate={{
              x: [f.x, f.x + f.drift * 0.4, f.x - f.drift * 0.3, f.x + f.drift],
              y: [0, -60, -120, -190],
              opacity: [0, f.alpha, f.alpha * 0.85, 0],
              scale: [0.2, 1, 1, 0.8],
              rotate: [0, f.rot, -f.rot * 0.6, f.rot],
            }}
            transition={{ duration: f.dur, ease: "easeOut", times: [0, 0.3, 0.65, 1] }}
          >
            <Heart width={f.size} height={f.size} filled />
          </motion.span>
        ))}
      </span>
    </button>
  );
}

/* ---------- Handwritten note that leads to the cases ---------- */
function KeepGoing({ play }: { play: boolean }) {
  const { content } = useLocale();
  return (
    <motion.a
      href="#cases"
      className="keepgoing"
      onClick={(e) => { e.preventDefault(); scrollToTarget("#cases", -20); }}
      initial={{ opacity: 0 }}
      animate={play ? { opacity: 1 } : {}}
      transition={{ delay: 1.7, duration: 0.6 }}
      {...cursorProps({ variant: "link" })}
    >
      <span className="keepgoing__text">{content.hero.keepGoing}</span>
      <svg className="keepgoing__arrow" viewBox="0 0 25 45" width="22" height="42" aria-hidden="true">
        <motion.path d="M14.16 43.38C17.67 33.62 21.52 11.52 8.8 1.14" initial={{ pathLength: 0 }} animate={play ? { pathLength: 1 } : {}} transition={{ delay: 2, duration: 0.7 }} />
        <motion.path d="M10.68 37.76 14.12 43.74 20.1 40.3" initial={{ pathLength: 0 }} animate={play ? { pathLength: 1 } : {}} transition={{ delay: 2.6, duration: 0.3 }} />
      </svg>
    </motion.a>
  );
}
