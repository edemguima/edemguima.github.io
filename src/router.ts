import { useSyncExternalStore } from "react";

/**
 * Tiny hash router: "#/" is the Home, "#case/<slug>" is a project page.
 * Hash routes work in the single-file preview and on any static host.
 * In-page anchors (#cases, #contact…) are handled with JS and never touch the hash.
 */
export type Route = { name: "home" } | { name: "case"; slug: string };

export function parseRoute(hash = location.hash): Route {
  const m = hash.match(/^#\/?case\/([\w-]+)/);
  return m ? { name: "case", slug: m[1] } : { name: "home" };
}

export const routeKey = (r: Route) => (r.name === "case" ? `case/${r.slug}` : "home");

/** Where to scroll once the next page is on screen (e.g. "#cases" after leaving a case). */
let pendingScroll: string | null = null;
export function takePendingScroll() {
  const t = pendingScroll;
  pendingScroll = null;
  return t;
}

export function navigate(hash: string, scrollTo?: string) {
  pendingScroll = scrollTo ?? null;
  if (location.hash === hash) window.dispatchEvent(new HashChangeEvent("hashchange"));
  else location.hash = hash;
}

const subscribe = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};

/** The route in the address bar (the page on screen may lag behind during a transition). */
export function useHash() {
  return useSyncExternalStore(subscribe, () => location.hash, () => "");
}
