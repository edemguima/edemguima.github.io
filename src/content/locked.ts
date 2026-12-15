import { useSyncExternalStore } from "react";
import type { CaseStudy, Locale } from "./types";

/*
 * Confidential cases arrive encrypted (scripts/lockedCases.ts). The right password derives the
 * same AES key in the browser (PBKDF2-SHA256, same rounds) and decrypts the case. A wrong password
 * fails the GCM check. The password is kept for the browser tab only (sessionStorage).
 */
const ROUNDS = 600_000;
const STORE = "case-access:";
type Pair = Record<Locale, CaseStudy>;

const opened: Record<string, Pair> = {};
let gate: string | null = null;
let version = 0;
const listeners = new Set<() => void>();
const emit = () => { version++; listeners.forEach((l) => l()); };

type Cipher = { s: string; i: string; d: string };
/** The ciphertext (several MB, images included) is its own chunk, fetched only when needed. */
let blobsPromise: Promise<Record<string, Cipher>> | null = null;
const loadBlobs = () => (blobsPromise ??= import("virtual:locked-cases").then((m) => m.default as Record<string, Cipher>));

const b64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

async function decrypt(slug: string, password: string): Promise<Pair | null> {
  const blob = (await loadBlobs())[slug];
  if (!blob || !crypto?.subtle) return null;
  try {
    const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
    const key = await crypto.subtle.deriveKey(
      { name: "PBKDF2", salt: b64(blob.s), iterations: ROUNDS, hash: "SHA-256" },
      base, { name: "AES-GCM", length: 256 }, false, ["decrypt"],
    );
    const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64(blob.i) }, key, b64(blob.d));
    return JSON.parse(new TextDecoder().decode(plain)) as Pair;
  } catch {
    return null;
  }
}

/** Tries a password. Resolves true and opens the case when it is right. */
export async function unlockCase(slug: string, password: string): Promise<boolean> {
  const pair = await decrypt(slug, password.trim());
  if (!pair) return false;
  opened[slug] = pair;
  try { sessionStorage.setItem(STORE + slug, password.trim()); } catch { /* storage unavailable */ }
  emit();
  // Confidential cases share a password: open the others in the background too.
  for (const other of Object.keys(await loadBlobs())) if (!(other in opened)) void decrypt(other, password.trim()).then((p) => {
    if (!p) return;
    opened[other] = p;
    try { sessionStorage.setItem(STORE + other, password.trim()); } catch { /* ignore */ }
    emit();
  });
  return true;
}

export const getOpenedCase = (locale: Locale, slug: string): CaseStudy | undefined => opened[slug]?.[locale];

export function openGate(slug: string) { gate = slug; void loadBlobs(); emit(); }
export function closeGate() { gate = null; emit(); }
export const gateSlug = () => gate;

export function useLockedState() {
  return useSyncExternalStore((l) => (listeners.add(l), () => listeners.delete(l)), () => version, () => version);
}

export const isOpened = (slug: string) => slug in opened;

/** Cases already unlocked in this tab reopen on reload; resolves when that is done. */
export const restored: Promise<unknown> = (() => {
  const saved: [string, string][] = [];
  try {
    for (let i = 0; i < sessionStorage.length; i++) {
      const k = sessionStorage.key(i);
      const v = k?.startsWith(STORE) ? sessionStorage.getItem(k) : null;
      if (k && v) saved.push([k.slice(STORE.length), v]);
    }
  } catch { /* storage unavailable */ }
  // Nothing was unlocked in this tab: don't download the ciphertext at all.
  return Promise.all(saved.map(([slug, pw]) => unlockCase(slug, pw)));
})();
