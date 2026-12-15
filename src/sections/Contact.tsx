import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import { useLocale } from "../i18n/LocaleContext";
import { scrollToTarget } from "../hooks/useSmoothScroll";
import { cursorProps } from "../components/cursorStore";
import { ArrowLong, Check, Copy, FlagBR, FlagUS, LinkedIn, Mail, Pin, Whatsapp, Behance, Dribbble } from "../components/icons";
import { Magnetic, SplitWords } from "../components/motion";

export function Contact() {
  const { content, locale, toggle } = useLocale();
  const c = content.contact;
  const Flag = locale === "en" ? FlagBR : FlagUS;

  return (
    <footer id="contact" className="contact">
      <div className="contact__grid">
        <div className="contact__title">
          <h2 className="h2">
            <SplitWords lines={c.title} inView />
            <Censored key={c.masked} masked={c.masked} unmasked={c.unmasked} />
            <SplitWords lines={[c.titleEnd]} inView delay={0.3} />
          </h2>
        </div>

        <div className="contact__window">
          <div className="contact__bar">
            <span className="contact__lights" aria-hidden="true"><i /><i /><i /></span>
          </div>
          <div className="contact__body">
            <Avatar src={c.avatar.src} alt={c.avatar.alt} />
            <div className="contact__lines">
              <EmailCopy />
              <div className="contact__row">
                <a className="contact__link" href={c.whatsapp} target="_blank" rel="noreferrer" {...cursorProps({ variant: "link" })}>
                  <Whatsapp width={24} height={24} />
                  <span>{c.phone}</span>
                </a>
                <span className="contact__link contact__link--static">
                  <Pin width={26} height={18} />
                  <span>{c.location}</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="contact__corner" />
        <div className="contact__foot">
          <button className="btt" onClick={() => scrollToTarget(0)} {...cursorProps({ variant: "link" })}>
            <ArrowLong dir="up" width={12} height={30} className="btt__arrow" />
            <span>{c.backToTop}</span>
          </button>
          <div className="contact__socials">
            {[
              { href: content.socials.linkedin, label: "LinkedIn", Icon: LinkedIn },
              { href: content.socials.behance, label: "Behance", Icon: Behance },
              { href: content.socials.dribbble, label: "Dribbble", Icon: Dribbble },
            ].map(({ href, label, Icon }) => (
              <Magnetic key={label}>
                <a className="iconbtn" href={href} target="_blank" rel="noreferrer" aria-label={label} {...cursorProps({ variant: "link" })}>
                  <Icon width={20} height={20} />
                </a>
              </Magnetic>
            ))}
            <Magnetic>
              <button className="iconbtn iconbtn--flag" onClick={toggle} aria-label={content.nav.switchLanguage} title={content.nav.switchLanguage} {...cursorProps({ variant: "link" })}>
                <Flag width={24} height={17} />
              </button>
            </Magnetic>
          </div>
        </div>
      </div>
      <p className="contact__sign">© {Math.max(2027, new Date().getFullYear())} · {c.rights}</p>
    </footer>
  );
}

/* The censored word: stars hop in a wave and briefly scramble on hover */
function Censored({ masked, unmasked }: { masked: string; unmasked?: string }) {
  const [n, setN] = useState(0);
  const [open, setOpen] = useState(false);
  const pool = "#@$%&!*";
  // Without a replacement word: stars hop and scramble back to the mask.
  // With one: the stars hop, scramble and resolve into the replacement word, and go back on leave.
  const target = open && unmasked ? unmasked : masked;
  const enter = () => { setN((x) => x + 1); setOpen(true); };
  const leave = () => setOpen(false);
  return (
    <span
      className={`censored ${open && unmasked ? "is-open" : ""}`}
      onPointerEnter={enter}
      onPointerLeave={leave}
      onClick={() => (open ? leave() : enter())}
      aria-label={masked}
    >
      {[...target].map((g, i) => (
        <motion.span
          key={`${i}-${n}-${target}`}
          className="censored__c"
          initial={n ? { y: 0 } : false}
          animate={n ? { y: [0, -14, 0] } : {}}
          transition={{ delay: i * 0.05, duration: 0.45 }}
          aria-hidden="true"
        >
          {n && (i > 0 || unmasked) ? <Scramble final={g} pool={pool} delay={i * 50} /> : g}
        </motion.span>
      ))}
    </span>
  );
}

function Scramble({ final, pool, delay }: { final: string; pool: string; delay: number }) {
  const [ch, setCh] = useState(final);
  useEffect(() => {
    let k = 0;
    let t: ReturnType<typeof setInterval> | undefined;
    const d = setTimeout(() => {
      t = setInterval(() => {
        k++;
        setCh(k > 6 ? final : pool[Math.floor(Math.random() * pool.length)]);
        if (k > 6 && t) clearInterval(t);
      }, 55);
    }, delay);
    return () => { clearTimeout(d); if (t) clearInterval(t); };
  }, [final, pool, delay]);
  return <>{ch}</>;
}

/* Memoji that leans toward the pointer */
function Avatar({ src, alt }: { src: string; alt: string }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-1, 1], [14, -14]), { stiffness: 150, damping: 15 });
  const ry = useSpring(useTransform(mx, [-1, 1], [-18, 18]), { stiffness: 150, damping: 15 });
  return (
    <div
      className="avatar"
      onPointerMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
        my.set(((e.clientY - r.top) / r.height) * 2 - 1);
      }}
      onPointerLeave={() => { mx.set(0); my.set(0); }}
    >
      <motion.img src={src} alt={alt} style={{ rotateX: rx, rotateY: ry }} whileHover={{ scale: 1.08 }} whileTap={{ rotate: [0, -12, 12, -6, 0] }} />
      <span className="avatar__wave" aria-hidden="true">👋</span>
    </div>
  );
}

/* E-mail field: hover fills it pink, click copies */
function EmailCopy() {
  const { content } = useLocale();
  const c = content.contact;
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(c.email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = c.email;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch { /* ignore */ }
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <button className={`email ${copied ? "is-copied" : ""}`} onClick={copy} {...cursorProps({ variant: "link" })} aria-label={`${c.copy}: ${c.email}`}>
      <span className="email__icon"><Mail width={22} height={16} /></span>
      <span className="email__text">{c.email}</span>
      <span className="email__hint" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={copied ? "y" : "n"} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={{ duration: 0.2 }}>
            {copied ? c.copied : c.copy}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="email__copy">{copied ? <Check width={20} height={20} /> : <Copy width={16} height={20} />}</span>
    </button>
  );
}
