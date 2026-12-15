import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { AccessGate } from "./components/AccessGate";
import { Cursor } from "./components/Cursor";
import { setCursor } from "./components/cursorStore";
import { Header } from "./components/Header";
import { Logo } from "./components/icons";
import { Loader } from "./components/Loader";
import { easeInOut } from "./components/motion";
import { ScrollRuler } from "./components/ScrollRuler";
import { getCaseSync, isLockedSlug } from "./content";
import { isOpened, openGate, restored, useLockedState } from "./content/locked";
import { useFinePointer } from "./hooks/useMedia";
import { scrollToTarget, scrollTopNow, useSmoothScroll } from "./hooks/useSmoothScroll";
import { useLocale } from "./i18n/LocaleContext";
import { CasePage } from "./pages/CasePage";
import { parseRoute, routeKey, takePendingScroll, useHash, type Route } from "./router";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { FeaturedCases } from "./sections/FeaturedCases";
import { Hero } from "./sections/Hero";
import { Marquee } from "./sections/Marquee";

type Phase = "idle" | "cover" | "reveal";

export function App() {
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const { locale } = useLocale();
  const [loading, setLoading] = useState(!reduce);
  const done = useCallback(() => setLoading(false), []);
  useSmoothScroll(!reduce);

  const lockVersion = useLockedState();
  // Unknown slugs fall back to the Home.
  const resolve = useCallback((r: Route): Route => (r.name === "case" && !getCaseSync(locale, r.slug) ? { name: "home" } : r), [locale]);
  const hash = useHash();
  const target = resolve(parseRoute(hash));
  const [route, setRoute] = useState<Route>(target);
  const [phase, setPhase] = useState<Phase>("idle");

  const runPendingScroll = () => {
    const t = takePendingScroll();
    if (t) setTimeout(() => scrollToTarget(t, -24), 60);
  };

  // A link straight to a confidential case shows the Home with the password gate.
  useEffect(() => {
    const r = parseRoute(hash);
    if (r.name !== "case" || !isLockedSlug(locale, r.slug) || isOpened(r.slug)) return;
    restored.then(() => {
      if (isOpened(r.slug) || location.hash !== hash) return;
      history.replaceState(null, "", location.pathname + location.search + "#/");
      openGate(r.slug);
    });
  }, [hash, locale]);

  useEffect(() => {
    if (routeKey(target) === routeKey(route)) { runPendingScroll(); return; }
    setCursor({ variant: "default" });
    if (reduce) { setRoute(target); scrollTopNow(); runPendingScroll(); return; }
    setPhase("cover");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash, lockVersion]);

  useEffect(() => { document.body.dataset.page = route.name; }, [route.name]);

  const onCovered = () => {
    setRoute(resolve(parseRoute()));
    scrollTopNow();
    requestAnimationFrame(() => setPhase("reveal"));
  };
  const onRevealed = () => { setPhase("idle"); runPendingScroll(); };

  const label = target.name === "case" ? getCaseSync(locale, target.slug)?.client ?? "" : "";

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Loader onDone={done} />}</AnimatePresence>
      <Curtain phase={phase} label={label} onCovered={onCovered} onRevealed={onRevealed} />
      <AccessGate />
      {fine && <Cursor />}
      <div className={fine ? "has-cursor" : ""}>
        <Header ready={!loading} />
        {route.name === "home" ? (
          <div key="home">
            <ScrollRuler ready={!loading} />
            <main>
              <Hero ready={!loading} />
              <FeaturedCases />
              <About />
              <Marquee />
            </main>
          </div>
        ) : (
          <CasePage key={route.slug} slug={route.slug} />
        )}
        <Contact />
      </div>
    </MotionConfig>
  );
}

/** Page transition: a pink and a blue panel sweep up over the page, the route swaps, then they leave through the top. */
function Curtain({ phase, label, onCovered, onRevealed }: { phase: Phase; label: string; onCovered: () => void; onRevealed: () => void }) {
  const y = phase === "idle" ? "100%" : phase === "cover" ? "0%" : "-100%";
  const t = (d: number) => (phase === "idle" ? { duration: 0 } : { duration: 0.7, ease: easeInOut, delay: d });
  return (
    <div className={`curtain ${phase !== "idle" ? "is-active" : ""}`} aria-hidden="true">
      <motion.div className="curtain__panel curtain__panel--pink" initial={false} animate={{ y }} transition={t(phase === "cover" ? 0 : 0.12)} />
      <motion.div
        className="curtain__panel"
        initial={false}
        animate={{ y }}
        transition={t(phase === "cover" ? 0.1 : 0)}
        onAnimationComplete={() => {
          if (phase === "cover") setTimeout(onCovered, 150);
          else if (phase === "reveal") onRevealed();
        }}
      >
        <motion.div
          className="curtain__label"
          initial={false}
          animate={phase === "cover" ? { opacity: 1, y: 0 } : { opacity: 0, y: phase === "reveal" ? -30 : 30 }}
          transition={{ duration: phase === "idle" ? 0 : 0.5, delay: phase === "cover" ? 0.4 : 0 }}
        >
          <Logo width={38} height={35} />
          {label && <span>{label}</span>}
        </motion.div>
      </motion.div>
    </div>
  );
}
