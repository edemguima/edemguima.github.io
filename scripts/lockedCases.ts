import { build } from "esbuild";
import { createCipheriv, pbkdf2Sync, randomBytes } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import type { Plugin } from "vite";

/*
 * Password-protected cases.
 *
 * The plain text of a confidential case lives in /private (never committed, see .gitignore).
 * At build time this plugin bundles /private/index.ts (images included as data URIs),
 * encrypts each case with AES-256-GCM using a key derived from CASE_PASSWORD (PBKDF2, 600k rounds)
 * and exposes only the ciphertext as `virtual:locked-cases`. Without the password the
 * published site holds nothing readable.
 *
 * Each such build also writes that same ciphertext to locked-cases.enc.json, which is committed.
 * Builds without /private (GitHub Actions) use that file, so CI needs neither the plain text nor the
 * password. Rebuild locally and commit the file whenever a confidential case changes.
 */
const ID = "virtual:locked-cases";
const RID = "\0" + ID;
export const PBKDF2_ROUNDS = 600_000;

export function lockedCases(password: string | undefined): Plugin {
  const entry = resolve("private/index.ts");
  const encFile = resolve("locked-cases.enc.json");
  return {
    name: "locked-cases",
    resolveId: (id) => (id === ID ? RID : undefined),
    async load(id) {
      if (id !== RID) return;
      if (!existsSync(entry) && existsSync(encFile)) {
        this.addWatchFile(encFile);
        return `export default ${readFileSync(encFile, "utf8")}`;
      }
      if (!existsSync(entry) || !password) {
        this.warn(!password ? "CASE_PASSWORD is not set: locked cases are left out." : "private/index.ts not found: no locked cases.");
        return "export default {}";
      }
      const out = await build({
        entryPoints: [entry], bundle: true, write: false, metafile: true, format: "esm", platform: "node", logLevel: "silent",
        loader: { ".jpg": "dataurl", ".jpeg": "dataurl", ".png": "dataurl", ".webp": "dataurl", ".svg": "dataurl" },
      });
      for (const f of out.metafile ? Object.keys(out.metafile.inputs) : []) this.addWatchFile(resolve(f));
      const mod = await import("data:text/javascript;base64," + Buffer.from(out.outputFiles[0].text).toString("base64"));
      const cases = mod.default as Record<string, unknown>;
      const blobs: Record<string, { s: string; i: string; d: string }> = {};
      for (const [slug, value] of Object.entries(cases)) {
        const salt = randomBytes(16);
        const iv = randomBytes(12);
        const key = pbkdf2Sync(password, salt, PBKDF2_ROUNDS, 32, "sha256");
        const c = createCipheriv("aes-256-gcm", key, iv);
        const data = Buffer.concat([c.update(JSON.stringify(value), "utf8"), c.final(), c.getAuthTag()]);
        blobs[slug] = { s: salt.toString("base64"), i: iv.toString("base64"), d: data.toString("base64") };
      }
      writeFileSync(encFile, JSON.stringify(blobs) + "\n");
      return `export default ${JSON.stringify(blobs)}`;
    },
  };
}
