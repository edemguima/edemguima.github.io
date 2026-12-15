import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { useLocale } from "../i18n/LocaleContext";
import { lockScroll, scrollToTarget } from "../hooks/useSmoothScroll";
import { navigate, parseRoute, useHash } from "../router";
import { cursorProps } from "./cursorStore";
import { FlagBR, FlagUS, LinkedIn, Logo, Behance, Dribbble } from "./icons";
import { Magnetic, RollText, ease, easeInOut } from "./motion";

export function Header({ ready }: { ready: boolean }) {
  const { content, locale, toggle } = useLocale();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 240 && !open);
    setScrolled(y > 40);
  });

  useEffect(() => { lockScroll(open); }, [open]);

  const onHome = parseRoute(useHash()).name === "home";
  const go = (target: string) => {
    setOpen(false);
    // On a case page, Projects/Experience/logo take you back to the Home first.
    if (!onHome && target !== "#contact") {
      setTimeout(() => navigate("#/", target === "#top" ? undefined : target), open ? 450 : 0);
      return;
    }
    setTimeout(() => scrollToTarget(target, -24), open ? 450 : 0);
  };

  const links = [
    { id: "#cases", label: content.nav.projects },
    { id: "#experience", label: content.nav.experience },
    { id: "#contact", label: content.nav.contact },
  ];
  const Flag = locale === "en" ? FlagBR : FlagUS;

  return (
    <>
      <motion.header
        className={`header ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}
        initial={{ y: -120 }}
        animate={{ y: ready ? (hidden ? -120 : 0) : -120 }}
        transition={{ duration: 0.7, ease }}
      >
        <div className="header__inner">
          <a href="#top" className="header__logo" aria-label="Edem Guimarães, home" onClick={(e) => { e.preventDefault(); go("#top"); }} {...cursorProps({ variant: "link" })}>
            <Logo width={44} height={41} />
          </a>
          <nav className="header__nav" aria-label="Main">
            {[links[0], links[2]].map((l) => (
              <a key={l.id} href={l.id} className="navlink" onClick={(e) => { e.preventDefault(); go(l.id); }} {...cursorProps({ variant: "link" })}>
                <RollText text={l.label} />
              </a>
            ))}
            <span className="header__divider" />
            <Magnetic>
              <a className="iconbtn" href={content.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" {...cursorProps({ variant: "link" })}>
                <LinkedIn width={20} height={20} />
              </a>
            </Magnetic>
            <Magnetic>
              <button className="iconbtn iconbtn--flag" onClick={toggle} aria-label={content.nav.switchLanguage} title={content.nav.switchLanguage} {...cursorProps({ variant: "link" })}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={locale} initial={{ rotateY: 90 }} animate={{ rotateY: 0 }} exit={{ rotateY: -90 }} transition={{ duration: 0.25 }} style={{ display: "flex" }}>
                    <Flag width={24} height={17} />
                  </motion.span>
                </AnimatePresence>
              </button>
            </Magnetic>
          </nav>
          <button className={`burger ${open ? "is-open" : ""}`} onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? content.nav.close : content.nav.menu}>
            <span /><span />
          </button>
        </div>
        <motion.div className="header__line" initial={{ scaleX: 0 }} animate={{ scaleX: ready ? 1 : 0 }} transition={{ duration: 1.4, delay: 0.3, ease: easeInOut }} />
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mmenu"
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            transition={{ duration: 0.7, ease: easeInOut }}
          >
            <motion.div className="mmenu__photo" initial={{ opacity: 0, scale: 0.8, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: -4 }} transition={{ delay: 0.35, type: "spring", stiffness: 140, damping: 14 }}>
              <img src={content.hero.photo.src} alt={content.hero.photo.alt} />
            </motion.div>
            <nav className="mmenu__nav" aria-label="Mobile">
              {links.map((l, i) => (
                <motion.a
                  key={l.id}
                  href={l.id}
                  onClick={(e) => { e.preventDefault(); go(l.id); }}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 30, opacity: 0, transition: { duration: 0.2 } }}
                  transition={{ delay: 0.25 + i * 0.08, duration: 0.7, ease }}
                >
                  <span className="mmenu__num">0{i + 1}</span>
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <motion.div className="mmenu__foot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
              <a href={`mailto:${content.contact.email}`}>{content.contact.email}</a>
              <div className="mmenu__socials">
                <a className="iconbtn" href={content.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedIn width={20} height={20} /></a>
                <a className="iconbtn" href={content.socials.behance} target="_blank" rel="noreferrer" aria-label="Behance"><Behance width={22} height={22} /></a>
                <a className="iconbtn" href={content.socials.dribbble} target="_blank" rel="noreferrer" aria-label="Dribbble"><Dribbble width={20} height={20} /></a>
                <button className="iconbtn iconbtn--flag" onClick={toggle} aria-label={content.nav.switchLanguage}><Flag width={24} height={17} /></button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
