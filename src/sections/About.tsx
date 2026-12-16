import { motion, useReducedMotion } from "motion/react";
import { useLocale } from "../i18n/LocaleContext";
import { cursorProps } from "../components/cursorStore";
import { ArrowLong } from "../components/icons";
import { Reveal, SplitWords, ease } from "../components/motion";

export function About() {
  const { content } = useLocale();
  const ex = content.experience;
  const it = content.interests;
  const reduce = useReducedMotion();

  return (
    <section id="experience" className="about">
      <div className="container-wide about__grid">
        <div className="about__head">
          <h2 className="h2 h2--sm"><SplitWords lines={[ex.title]} inView /></h2>
          <ArrowLong dir="right" width={14} height={40} className="about__arrow" />
        </div>

        <div className="about__jobs">
          <ol className="jobs">
            <motion.span className="jobs__line" initial={reduce ? false : { scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: "easeInOut" }} />
            {ex.jobs.map((j, i) => (
              <Reveal as="li" key={j.company} delay={i * 0.1} className="job">
                <span className="job__dot" />
                <span className="job__company" tabIndex={j.summary ? 0 : undefined}>{j.company}</span>
                <span className="job__role">{j.role && <>{j.role}<span className="job__sep">•</span></>}<span className="job__period">{j.period}</span></span>
                {j.summary && <span className="job__summary"><span className="job__summary-inner">{j.summary}</span></span>}
              </Reveal>
            ))}
          </ol>
          <Reveal delay={0.4}>
            <a href={ex.resume.href} className="resume" {...cursorProps({ variant: "link" })}>
              <span className="resume__frame">
                <span className="resume__fill" />
                <span className="resume__label">{ex.resume.label}</span>
                {["tl", "tr", "bl", "br"].map((c) => <span key={c} className={`resume__h resume__h--${c}`} />)}
              </span>
              <span className="resume__wire"><span className="resume__node" /></span>
              <span className="resume__pdf">PDF</span>
            </a>
          </Reveal>
        </div>

        <div className="about__interests">
          <h3 className="h3"><SplitWords lines={[it.title]} inView /></h3>
          <div className="section-head__note section-head__note--tight">
            <ArrowLong width={12} height={34} className="bob" />
            <Reveal delay={0.2}><p>{it.subtitle}</p></Reveal>
          </div>
          <div className="gallery">
            {[[0, 3], [1, 2, 4]].map((col, ci) => (
              <div className="gallery__col" key={ci}>
                {col.map((i) => {
                  const g = it.items[i];
                  return (
                    <motion.figure
                      key={g.badge}
                      className={`gallery__item gallery__item--${i + 1}`}
                      initial={reduce ? false : { opacity: 0, y: 50, rotate: i % 2 ? 3 : -3 }}
                      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                      transition={{ duration: 0.9, delay: i * 0.08, ease }}
                      tabIndex={0}
                      {...cursorProps({ variant: "badge", label: g.badge, emoji: g.emoji })}
                    >
                      <img src={g.image.src} alt={g.image.alt} loading="lazy" />
                      <figcaption className="gallery__cap"><span>{g.emoji}</span> {g.badge.split(" • ").filter(Boolean).join(" ")}</figcaption>
                    </motion.figure>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
