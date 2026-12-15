import { useSyncExternalStore } from "react";

export type CursorState =
  | { variant: "default" }
  | { variant: "link" }
  | { variant: "hidden" }
  | { variant: "label"; label: string }
  | { variant: "badge"; label: string; emoji: string };

let state: CursorState = { variant: "default" };
const listeners = new Set<() => void>();

export function setCursor(next: CursorState) {
  state = next;
  listeners.forEach((l) => l());
}

export function useCursorState() {
  return useSyncExternalStore(
    (l) => (listeners.add(l), () => listeners.delete(l)),
    () => state,
    () => state,
  );
}

/** Spread onto an element to change the cursor while hovering it. */
export function cursorProps(next: CursorState) {
  return {
    onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && setCursor(next),
    onPointerLeave: () => setCursor({ variant: "default" }),
  };
}
