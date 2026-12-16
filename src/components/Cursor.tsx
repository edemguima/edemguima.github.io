import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useEffect } from "react";
import { useCursorState } from "./cursorStore";
import { RotatingText } from "./RotatingText";

/**
 * Custom cursor: a crisp dot that sticks to the pointer and a ring that follows with
 * spring lag. It morphs into a label ("View case") or a spinning badge (interests).
 */
export function Cursor() {
  const state = useCursorState();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 260, damping: 26, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 260, damping: 26, mass: 0.6 });

  useEffect(() => {
    let dark = false;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      // On the light case page, the cursor turns pink again over blue areas so it never disappears.
      const next = isOnBlue(e.clientX, e.clientY);
      if (next !== dark) {
        dark = next;
        if (dark) document.body.dataset.cursorBg = "blue";
        else delete document.body.dataset.cursorBg;
      }
    };
    const leave = () => { x.set(-100); y.set(-100); };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);

  const v = state.variant;
  const ringSize = v === "link" ? 56 : v === "label" ? 104 : v === "badge" ? 148 : 34;

  return (
    <div className="cursor" aria-hidden="true">
      <motion.div className="cursor__dot" style={{ x, y }} animate={{ scale: v === "default" ? 1 : 0, opacity: v === "hidden" ? 0 : 1 }} />
      <motion.div
        className={`cursor__ring cursor__ring--${v}`}
        style={{ x: rx, y: ry }}
        animate={{ width: ringSize, height: ringSize, opacity: v === "hidden" ? 0 : 1 }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
      >
        <AnimatePresence mode="wait">
          {state.variant === "label" && (
            <motion.span key={state.label} className="cursor__label" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }}>
              {state.label}
            </motion.span>
          )}
          {state.variant === "badge" && (
            <motion.span key={state.label} className="cursor__badge" initial={{ opacity: 0, rotate: -90, scale: 0.4 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.4 }} transition={{ type: "spring", stiffness: 200, damping: 18 }}>
              <RotatingText className="spin" text={state.label} size={148} fontSize={12} padding={12} />
              <span className="cursor__emoji">{state.emoji}</span>
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

/** True when the point sits on one of the blue areas of the page. */
function isOnBlue(cx: number, cy: number) {
  // Skip the fixed header: what matters is the page behind it.
  const el = document.elementsFromPoint(cx, cy).find((n) => !n.closest(".header, .cursor"));
  if (!el) return false;
  if (el.closest(".cs-hero, .contact")) return true;
  const cover = el.closest<HTMLElement>(".cs-coverwrap");
  if (cover) {
    // Its background is blue on the top band only (see .cs-coverwrap in global.css).
    const top = cover.getBoundingClientRect().top;
    const band = parseFloat(getComputedStyle(cover).paddingTop) + (innerWidth <= 600 ? 0.22 : 0.09) * innerWidth;
    return cy < top + band;
  }
  const rel = el.closest(".cs-related");
  if (rel && !el.closest(".rcard")) {
    const grid = rel.querySelector(".cs-related__grid");
    if (grid) return cy > grid.getBoundingClientRect().bottom - 200;
  }
  return false;
}
