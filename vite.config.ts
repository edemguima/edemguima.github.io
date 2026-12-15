import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";
import { lockedCases } from "./scripts/lockedCases";

// `npm run build` -> regular static build (deploy anywhere: Vercel, Netlify, S3)
// `npm run build:preview` -> one self-contained HTML file, used for the shareable preview
// CASE_PASSWORD (in .env.local, never committed) encrypts the cases in /private.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [react(), lockedCases(env.CASE_PASSWORD), ...(mode === "singlefile" ? [viteSingleFile()] : [])],
    build: mode === "singlefile" ? { outDir: "dist-preview", assetsInlineLimit: 100_000_000 } : {},
  };
});
