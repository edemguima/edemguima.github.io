import type { HomeContent, Locale } from "./types";
import { homeEn } from "./home.en";
import { homePt } from "./home.pt";

export type * from "./types";

/** Hidden cases (placeholders) stay in the files but never reach the site. */
const visible = (h: HomeContent): HomeContent => ({ ...h, cases: { ...h.cases, items: h.cases.items.filter((c) => !c.hidden) } });
const local: Record<Locale, HomeContent> = { en: visible(homeEn), pt: visible(homePt) };

/**
 * Single entry point for Home content.
 * Swap the body for a CMS request later, e.g.:
 *   const res = await fetch(`${CMS_URL}/home?locale=${locale}`); return res.json();
 */
export async function getHomeContent(locale: Locale): Promise<HomeContent> {
  return local[locale];
}

/** Synchronous access for the first render (static build). */
export function getHomeContentSync(locale: Locale): HomeContent {
  return local[locale];
}

import type { CaseStudy } from "./types";
import { casesLocal } from "./cases";
import { getOpenedCase } from "./locked";

/**
 * Case studies. Swap for a CMS request later, e.g.:
 *   fetch(`${CMS_URL}/cases/${slug}?locale=${locale}`)
 */
export async function getCase(locale: Locale, slug: string): Promise<CaseStudy | undefined> {
  return getCaseSync(locale, slug);
}

export function getCaseSync(locale: Locale, slug: string): CaseStudy | undefined {
  if (!local[locale].cases.items.some((c) => c.slug === slug)) return undefined;
  return casesLocal[locale].find((c) => c.slug === slug) ?? getOpenedCase(locale, slug);
}

/** A confidential case: its card shows a lock and it opens with a password. */
export function isLockedSlug(locale: Locale, slug: string): boolean {
  return local[locale].cases.items.some((c) => c.slug === slug && c.locked);
}
