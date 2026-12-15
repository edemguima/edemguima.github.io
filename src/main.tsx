import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { LocaleProvider } from "./i18n/LocaleContext";
import "./styles/global.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LocaleProvider>
      <App />
    </LocaleProvider>
  </StrictMode>,
);

// The HTML-only loader in index.html covers the wait for this script; the app's own Loader
// (same blue screen) is on top now, so the static one can go.
requestAnimationFrame(() => document.getElementById("boot")?.remove());
