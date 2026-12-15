import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "../i18n/LocaleContext";
import { openGate } from "../content/locked";
import { getCaseSync, type CaseBlock, type CaseImage, type CaseStudy } from "../content";
import { navigate } from "../router";
import { scrollToTarget } from "../hooks/useSmoothScroll";
import { cursorProps } from "../components/cursorStore";
import { ArrowLong, Lock, Logo } from "../components/icons";
import { Reveal, Rule, SplitWords, ease, easeInOut } from "../components/motion";
import { RotatingText } from "../components/RotatingText";

export function CasePage({ slug }: { slug: string }) {
  const { content, locale } = useLocale();
  const study = getCaseSync(locale, slug);
  if (!study) return null;
  const ui = content.casePage;
  const related = content.cases.items.filter((c) => c.slug !== slug);
  let section = 0;

  return (
    <main className={`cs cs--${study.theme}`}>
      <ReadingProgress />
      <CaseHero study={study} />

      <div className="cs-body">
        {study.blocks.map((b, i) => (
          <Block key={i} block={b} index={b.type === "text" || b.type === "list" ? ++section : 0} theme={study.theme} placeholder={ui.imagePlaceholder} client={study.client} />
        ))}
      </div>

      <section className="cs-related" aria-labelledby="cs-related-title">
        <div className="container-wide">
          <div className="cs-related__head">
            <h2 id="cs-related-title" className="h2 cs-related__title">
              <SplitWords lines={ui.related} inView />
              <ArrowLong width={14} height={40} className="bob" />
            </h2>
            <motion.button
              className="cs-related__badge"
              onClick={() => navigate("#/", "#cases")}
              aria-label={content.nav.projects}
              initial={{ scale: 0, rotate: -90 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 120, damping: 14 }}
              {...cursorProps({ variant: "hidden" })}
            >
              <span className="cs-related__ring"><RotatingText text={ui.relatedBadge} size={165} fontSize={13} padding={10} /></span>
              <Logo width={40} height={37} />
            </motion.button>
            <a href="#/" className="cs-home" onClick={(e) => { e.preventDefault(); navigate("#/"); }} {...cursorProps({ variant: "link" })}>
              <span className="cs-home__icon"><ArrowLong dir="left" width={12} height={30} /></span>
              {ui.backHome}
            </a>
          </div>
          <div className="cs-related__grid">
            {related.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.1}>
                <a href={c.href} className={`rcard rcard--${c.theme}`}
                  onClick={c.locked && !getCaseSync(locale, c.slug) ? (e) => { e.preventDefault(); openGate(c.slug); } : undefined}
                  {...cursorProps({ variant: "label", label: c.locked && !getCaseSync(locale, c.slug) ? content.access.cursor : content.cases.viewCase })}>
                  <span className="rcard__media">
                    <img src={c.cover.src} alt={c.cover.alt} loading="lazy" />
                    {c.locked && !getCaseSync(locale, c.slug) && <span className="rcard__lock"><Lock width={18} height={18} /></span>}
                  </span>
                  <span className="rcard__body">
                    <span className="rcard__client">{c.client}</span>
                    <span className="rcard__title">{c.title}</span>
                    <svg className="rcard__arrow" viewBox="0 0 24 12" width="24" height="12" aria-hidden="true"><path d="M0 6h22M17 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

/* ---------- Hero: client, year, title, intro, scope and the cover ---------- */
function CaseHero({ study }: { study: CaseStudy }) {
  const { content } = useLocale();
  const ui = content.casePage;
  const reduce = useReducedMotion();
  const coverRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: coverRef, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <header className="cs-hero">
      <div className="container-wide cs-hero__grid">
        <motion.a
          href="#/"
          className="cs-back"
          onClick={(e) => { e.preventDefault(); navigate("#/", "#cases"); }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease }}
          {...cursorProps({ variant: "link" })}
        >
          <span className="cs-back__icon"><ArrowLong dir="left" width={12} height={30} /></span>
          {ui.back}
        </motion.a>

        <div className="cs-hero__main">
          <motion.div className="cs-meta" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.8, ease }}>
            <span className="cs-meta__client">{study.client}</span>
            {study.year && <span className="cs-meta__year"><span>{ui.year}</span> {study.year}</span>}
          </motion.div>

          <h1 className="cs-title">
            <SplitWords lines={[study.title]} delay={0.5} />
          </h1>

          <div className="cs-hero__row">
            <motion.button
              className="cs-scroll"
              onClick={() => scrollToTarget(".cs-cover", -80)}
              aria-label={ui.scrollBadge}
              initial={{ scale: 0, rotate: -120 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 1, type: "spring", stiffness: 120, damping: 14 }}
              {...cursorProps({ variant: "hidden" })}
            >
              <span className="cs-scroll__ring"><RotatingText text={ui.scrollBadge} size={100} fontSize={9} padding={4} /></span>
              <ArrowLong width={9} height={26} className="bob" />
            </motion.button>
            <Reveal delay={0.9} className="cs-intro"><p>{study.intro}</p></Reveal>
            <div className="cs-scope">
              <Reveal delay={1}><span className="cs-label">{ui.scope}</span></Reveal>
              <ul>
                {study.scope.map((s, i) => (
                  <motion.li key={s} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.05 + i * 0.08, duration: 0.7, ease }}>
                    {s}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="cs-coverwrap"><div className="container-wide">
        <motion.div
          ref={coverRef}
          className="cs-cover"
          initial={reduce ? false : { clipPath: "inset(18% 6% 0% 6% round 4px)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0% round 4px)" }}
          transition={{ delay: 0.7, duration: 1.4, ease: easeInOut }}
        >
          <motion.img
            src={study.cover.src}
            alt={study.cover.alt}
            style={{ y: reduce ? 0 : imgY }}
            initial={reduce ? false : { scale: 1.3 }}
            animate={{ scale: 1.2 }}
            transition={{ delay: 0.7, duration: 1.8, ease }}
          />
        </motion.div>
      </div></div>
    </header>
  );
}

/* ---------- Body blocks ---------- */
function Block({ block, index, theme, placeholder, client }: { block: CaseBlock; index: number; theme: string; placeholder: string; client: string }) {
  const num = String(index).padStart(2, "0");
  switch (block.type) {
    case "text":
      return (
        <section className="cs-block cs-text container-wide">
          <SectionHead num={num} heading={block.heading} />
          <div className="cs-text__body">
            {block.body.map((p, i) => <Reveal key={i} delay={0.1 + i * 0.08}><p>{p}</p></Reveal>)}
          </div>
        </section>
      );
    case "list":
      return (
        <section className="cs-block cs-text container-wide">
          <SectionHead num={num} heading={block.heading} />
          <ol className="cs-list">
            {block.items.map((item, i) => (
              <li key={i} className="cs-list__item">
                <Rule delay={i * 0.08} />
                <Reveal delay={0.15 + i * 0.08} y={14} className="cs-list__row">
                  <span className="cs-list__dash" aria-hidden="true" />
                  <span>{item}</span>
                </Reveal>
              </li>
            ))}
            <li aria-hidden="true"><Rule delay={block.items.length * 0.08} /></li>
          </ol>
        </section>
      );
    case "image":
      return (
        <div className={`cs-block ${block.size === "full" ? "container-wide" : "container"}`}>
          <Media image={block.image} ratio={block.size === "full" ? "1216 / 675" : "1005 / 402"} theme={theme} placeholder={placeholder} client={client} />
        </div>
      );
    case "gallery":
      return (
        <div className="cs-block container cs-gallery">
          {block.images.map((img, i) => (
            <Media key={i} image={img} ratio="488 / 569" theme={theme} placeholder={placeholder} client={client} delay={i * 0.12} />
          ))}
        </div>
      );
    case "phones":
      return (
        <div className="cs-block container">
          <PhoneShots items={block.items} caption={block.caption} theme={theme} placeholder={placeholder} />
        </div>
      );
    case "scroll":
      return (
        <div className="cs-block container-wide">
          <ScrollShot image={block.image} height={block.height} url={block.url} theme={theme} placeholder={placeholder} client={client} />
        </div>
      );
  }
}

/**
 * A long screen (a whole page) inside a browser frame. The frame sticks to the viewport
 * and the page scrolls inside it until the end, then the case keeps scrolling.
 */
function ScrollShot({ image, height, url, theme, placeholder, client }: { image: CaseImage; height: number; url?: string; theme: string; placeholder: string; client: string }) {
  const reduce = useReducedMotion();
  const outer = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState(0);

  useEffect(() => {
    const measure = () => {
      const v = view.current;
      if (!v) return;
      setTravel(Math.max(0, (v.clientWidth * height) / 1440 - v.clientHeight));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (view.current) ro.observe(view.current);
    return () => ro.disconnect();
  }, [height]);

  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const y = useTransform(scrollYProgress, [0.06, 0.94], [0, -travel]);
  const bar = useTransform(scrollYProgress, [0.06, 0.94], [0, 1]);

  return (
    <div ref={outer} className="cs-scrollshot" style={{ height: reduce ? "auto" : `calc(100vh + ${travel}px)` }}>
      <figure className="cs-fig cs-scrollshot__sticky">
        <Reveal y={40}>
          <div className="cs-browser">
            <div className="cs-browser__bar">
              <span className="cs-browser__dots" aria-hidden="true"><i /><i /><i /></span>
              <span className="cs-browser__url">{url ?? client}</span>
              <span className="cs-browser__track" aria-hidden="true"><motion.span style={{ scaleX: bar }} /></span>
            </div>
            <div ref={view} className={`cs-browser__view ${reduce ? "is-static" : ""}`}>
              {image.src ? (
                <motion.img src={image.src} alt={image.alt} loading="lazy" style={{ y: reduce ? 0 : y }} />
              ) : (
                <motion.div className={`cs-ph cs-ph--${theme} cs-ph--tall`} style={{ y: reduce ? 0 : y, aspectRatio: `1440 / ${height}` }} role="img" aria-label={image.alt}>
                  <span className="cs-ph__grid" />
                  <span className="cs-ph__label cs-ph__label--top">{placeholder} · 1440 × {height}</span>
                </motion.div>
              )}
            </div>
          </div>
        </Reveal>
        {image.caption && <figcaption>{image.caption}</figcaption>}
      </figure>
    </div>
  );
}

/** Phones side by side; each page scrolls inside its phone while the case scrolls. */
function PhoneShots({ items, caption, theme, placeholder }: { items: { image: CaseImage; height: number }[]; caption?: string; theme: string; placeholder: string }) {
  const reduce = useReducedMotion();
  const outer = useRef<HTMLDivElement>(null);
  const views = useRef<(HTMLDivElement | null)[]>([]);
  const [travels, setTravels] = useState<number[]>(items.map(() => 0));

  useEffect(() => {
    const measure = () => setTravels(items.map((it, i) => {
      const v = views.current[i];
      return v ? Math.max(0, (v.clientWidth * it.height) / 375 - v.clientHeight) : 0;
    }));
    measure();
    const ro = new ResizeObserver(measure);
    views.current.forEach((v) => v && ro.observe(v));
    return () => ro.disconnect();
  }, [items]);

  const max = Math.max(0, ...travels);
  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  // Scroll length follows the longest page; shorter pages finish together with it.
  const len = Math.min(max, 2600);

  return (
    <div ref={outer} className="cs-scrollshot" style={{ height: reduce ? "auto" : `calc(100vh + ${len}px)` }}>
      <figure className="cs-fig cs-scrollshot__sticky cs-phones">
        <div className="cs-phones__row">
          {items.map((it, i) => (
            <Reveal key={i} y={60} delay={i * 0.12} className="cs-phone-wrap">
              <PhoneScreen
                image={it.image} height={it.height} travel={travels[i] ?? 0} progress={scrollYProgress} reduce={!!reduce}
                theme={theme} placeholder={placeholder} viewRef={(el) => { views.current[i] = el; }}
              />
            </Reveal>
          ))}
        </div>
        {caption && <figcaption>{caption}</figcaption>}
      </figure>
    </div>
  );
}

function PhoneScreen({ image, height, travel, progress, reduce, theme, placeholder, viewRef }: {
  image: CaseImage; height: number; travel: number; progress: import("motion/react").MotionValue<number>; reduce: boolean;
  theme: string; placeholder: string; viewRef: (el: HTMLDivElement | null) => void;
}) {
  const y = useTransform(progress, [0.06, 0.94], [0, -travel]);
  return (
    <div className="cs-phone">
      <span className="cs-phone__notch" aria-hidden="true" />
      <div ref={viewRef} className={`cs-phone__view ${reduce ? "is-static" : ""}`}>
        {image.src ? (
          <motion.img src={image.src} alt={image.alt} loading="lazy" style={{ y: reduce ? 0 : y }} />
        ) : (
          <motion.div className={`cs-ph cs-ph--${theme} cs-ph--tall`} style={{ y: reduce ? 0 : y, aspectRatio: `375 / ${height}` }} role="img" aria-label={image.alt}>
            <span className="cs-ph__grid" />
            <span className="cs-ph__label cs-ph__label--top">{placeholder} · 375 × {height}</span>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function SectionHead({ num, heading }: { num: string; heading: string }) {
  return (
    <div className="cs-head">
      <Reveal className="cs-head__num" y={10}><span>{num}</span></Reveal>
      <h2 className="cs-head__title"><SplitWords lines={[heading]} inView /></h2>
    </div>
  );
}

/** An image that wipes in from below and drifts with the scroll. Without a src, a placeholder holds its place. */
function Media({ image, ratio, theme, placeholder, client, delay = 0 }: { image: CaseImage; ratio: string; theme: string; placeholder: string; client: string; delay?: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  // Real screens drift less, so nothing important gets cropped.
  const yImg = useTransform(scrollYProgress, [0, 1], ["-2.5%", "2.5%"]);
  const [w, h] = ratio.split("/").map((n) => n.trim());

  return (
    <figure className="cs-fig">
    <motion.div
      ref={ref}
      className="cs-media"
      style={{ aspectRatio: ratio }}
      initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1.2, delay, ease: easeInOut }}
    >
      {image.src ? (
        <motion.img src={image.src} alt={image.alt} loading="lazy" style={{ y: reduce ? 0 : yImg, scale: 1.06 }} />
      ) : (
        <motion.div className={`cs-ph cs-ph--${theme}`} style={{ y: reduce ? 0 : y }} role="img" aria-label={image.alt}>
          <span className="cs-ph__grid" />
          <span className="cs-ph__frame">
            <span className="cs-ph__tag">{client}</span>
            <span className="cs-ph__bar" /><span className="cs-ph__bar cs-ph__bar--s" />
          </span>
        </motion.div>
      )}
      {!image.src && <span className="cs-ph__label">{placeholder} · {w} × {h}</span>}
    </motion.div>
    {image.caption && (
      <motion.figcaption initial={reduce ? false : { opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: delay + 0.6, ease }}>
        {image.caption}
      </motion.figcaption>
    )}
    </figure>
  );
}

/** Thin pink line on top of the page that fills as you read. */
function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 140, damping: 26 });
  return <motion.div className="cs-progress" style={{ scaleX: x }} aria-hidden="true" />;
}

