import { AnimatePresence, motion, useAnimationControls } from "motion/react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useLocale } from "../i18n/LocaleContext";
import { closeGate, gateSlug, unlockCase, useLockedState } from "../content/locked";
import { lockScroll } from "../hooks/useSmoothScroll";
import { navigate } from "../router";
import { cursorProps } from "./cursorStore";
import { Eye, Lock } from "./icons";
import { ease } from "./motion";

type Tab = "password" | "request";
type Send = "idle" | "sending" | "sent" | "error";

const ENDPOINT = import.meta.env.VITE_ACCESS_FORM_ENDPOINT;
/** The shareable preview has no form service: it simulates the request so the flow can be reviewed. */
const SIMULATE = !ENDPOINT && import.meta.env.MODE === "singlefile";

/** Modal shown when someone opens a confidential case: type the password or ask for it by email. */
export function AccessGate() {
  useLockedState();
  const slug = gateSlug();
  return <AnimatePresence>{slug && <Gate key={slug} slug={slug} />}</AnimatePresence>;
}

function Gate({ slug }: { slug: string }) {
  const { content } = useLocale();
  const t = content.access;
  const item = content.cases.items.find((c) => c.slug === slug);
  const id = useId();
  const [tab, setTab] = useState<Tab>("password");
  const [pass, setPass] = useState("");
  const [show, setShow] = useState(false);
  const [checking, setChecking] = useState(false);
  const [wrong, setWrong] = useState(false);
  const [opened, setOpened] = useState(false);
  const [send, setSend] = useState<Send>("idle");
  const [emailError, setEmailError] = useState(false);
  const shake = useAnimationControls();
  const panel = useRef<HTMLDivElement>(null);
  const passInput = useRef<HTMLInputElement>(null);

  // Esc closes, focus stays inside the dialog, the page behind does not scroll.
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    html.classList.add("gate-open");
    lockScroll(true);
    setTimeout(() => passInput.current?.focus(), 350);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeGate();
      if (e.key !== "Tab" || !panel.current) return;
      const f = panel.current.querySelectorAll<HTMLElement>("button, input, [href]");
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); html.classList.remove("gate-open"); lockScroll(false); prev?.focus?.(); };
  }, []);

  const tryPassword = async (e: FormEvent) => {
    e.preventDefault();
    if (!pass.trim() || checking) return;
    setChecking(true);
    setWrong(false);
    const ok = await unlockCase(slug, pass);
    setChecking(false);
    if (!ok) {
      setWrong(true);
      shake.start({ x: [0, -12, 10, -8, 6, -3, 0], transition: { duration: 0.5 } });
      passInput.current?.select();
      return;
    }
    setOpened(true);
    setTimeout(() => { closeGate(); navigate(`#case/${slug}`); }, 700);
  };

  const request = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setEmailError(true); return; }
    setEmailError(false);
    if (form.get("_gotcha")) { setSend("sent"); return; } // bots fill the hidden field
    setSend("sending");
    try {
      if (SIMULATE) await new Promise((r) => setTimeout(r, 900));
      else {
        if (!ENDPOINT) throw new Error("no endpoint");
        const res = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: form.get("name"), email, company: form.get("company"),
            case: item?.client ?? slug, _subject: `Pedido de acesso ao case ${item?.client ?? slug}`, _replyto: email,
          }),
        });
        if (!res.ok) throw new Error(String(res.status));
      }
      setSend("sent");
    } catch {
      setSend("error");
    }
  };

  return (
    <motion.div
      className="gate" role="dialog" aria-modal="true" aria-labelledby={`${id}-t`}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.35, delay: 0.1 } }}
    >
      <motion.button className="gate__scrim" aria-label={t.close} onClick={closeGate} tabIndex={-1} {...cursorProps({ variant: "label", label: t.close })} />
      <motion.div
        ref={panel}
        className="gate__panel"
        initial={{ y: 60, opacity: 0, scale: 0.96 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.6, ease }}
      >
        <motion.div animate={shake}>
          <button className="gate__close" onClick={closeGate} aria-label={t.close} {...cursorProps({ variant: "link" })}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
          </button>

          <div className="gate__lockwrap" aria-hidden="true">
            <motion.span className="gate__halo" animate={opened ? { scale: 2.4, opacity: 0 } : { scale: [1, 1.18, 1], opacity: [0.5, 0.2, 0.5] }}
              transition={opened ? { duration: 0.7, ease } : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }} />
            <span className="gate__lock"><Lock open={opened} width={30} height={30} /></span>
          </div>

          <p className="gate__eyebrow">{t.eyebrow}{item ? ` · ${item.client}` : ""}</p>
          <h2 className="gate__title" id={`${id}-t`}>{t.title}</h2>
          <p className="gate__body">{t.body}</p>

          <div className="gate__tabs" role="tablist">
            {(["password", "request"] as Tab[]).map((k) => (
              <button key={k} role="tab" aria-selected={tab === k} className={`gate__tab ${tab === k ? "is-active" : ""}`}
                onClick={() => setTab(k)} {...cursorProps({ variant: "link" })}>
                {tab === k && <motion.span layoutId={`${id}-pill`} className="gate__pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                <span>{k === "password" ? t.tabPassword : t.tabRequest}</span>
              </button>
            ))}
          </div>

          <div className="gate__body-swap">
            <AnimatePresence mode="wait" initial={false}>
              {tab === "password" ? (
                <motion.form key="p" onSubmit={tryPassword} className="gate__form"
                  initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.3, ease }}>
                  <label className={`field ${wrong ? "is-error" : ""}`}>
                    <span className="field__label">{t.password}</span>
                    <span className="field__wrap">
                      <input ref={passInput} type={show ? "text" : "password"} autoComplete="current-password" value={pass}
                        autoCapitalize="off" autoCorrect="off" spellCheck={false}
                        onChange={(e) => { setPass(e.target.value); setWrong(false); }} aria-invalid={wrong} aria-describedby={`${id}-err`} />
                      <button type="button" className="field__eye" onClick={() => setShow((v) => !v)}
                        aria-label={show ? t.hidePassword : t.showPassword} aria-pressed={show} {...cursorProps({ variant: "link" })}>
                        <Eye open={show} width={22} height={22} />
                      </button>
                    </span>
                  </label>
                  <p className="gate__msg" id={`${id}-err`} role="alert">{wrong ? t.wrong : ""}</p>
                  <button className="gate__submit" disabled={checking || opened} {...cursorProps({ variant: "link" })}>
                    <span>{checking ? t.opening : t.open}</span>
                    <svg viewBox="0 0 24 12" width="24" height="12" aria-hidden="true"><path d="M0 6h22M17 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
                  </button>
                </motion.form>
              ) : send === "sent" ? (
                <motion.div key="s" className="gate__sent" role="status"
                  initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }}>
                  <svg viewBox="0 0 52 52" width="52" height="52" aria-hidden="true">
                    <motion.circle cx="26" cy="26" r="24" fill="none" stroke="currentColor" strokeWidth="1.5"
                      initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, ease }} />
                    <motion.path d="M16 27l7 7 13-15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                      initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.45, ease }} />
                  </svg>
                  <p className="gate__sent-title">{t.sentTitle}</p>
                  <p className="gate__sent-body">{t.sentBody}</p>
                </motion.div>
              ) : (
                <motion.form key="r" onSubmit={request} className="gate__form" noValidate
                  initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 24 }} transition={{ duration: 0.3, ease }}>
                  <p className="gate__hint">{t.requestBody}</p>
                  <div className="gate__row">
                    <label className="field"><span className="field__label">{t.name}</span><input name="name" autoComplete="name" /></label>
                    <label className={`field ${emailError ? "is-error" : ""}`}>
                      <span className="field__label">{t.email}</span>
                      <input name="email" type="email" autoComplete="email" required aria-invalid={emailError} onChange={() => setEmailError(false)} />
                    </label>
                  </div>
                  <label className="field"><span className="field__label">{t.company}</span><input name="company" autoComplete="organization" /></label>
                  <input className="gate__trap" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                  <p className="gate__msg" role="alert">{emailError ? t.invalidEmail : send === "error" ? t.sendError : ""}</p>
                  <button className="gate__submit" disabled={send === "sending"} {...cursorProps({ variant: "link" })}>
                    <span>{send === "sending" ? t.sending : t.send}</span>
                    <svg viewBox="0 0 24 12" width="24" height="12" aria-hidden="true"><path d="M0 6h22M17 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
