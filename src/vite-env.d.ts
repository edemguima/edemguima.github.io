/// <reference types="vite/client" />

declare module "virtual:locked-cases" {
  /** Encrypted confidential cases by slug: base64 salt, iv and AES-GCM ciphertext (with tag). */
  const blobs: Record<string, { s: string; i: string; d: string }>;
  export default blobs;
}

interface ImportMetaEnv {
  /** Form endpoint (e.g. Formspree) that emails access requests. The address lives in the service, not here. */
  readonly VITE_ACCESS_FORM_ENDPOINT?: string;
}
