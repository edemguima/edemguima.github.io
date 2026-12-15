import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getHomeContentSync, type HomeContent, type Locale } from "../content";

interface Ctx {
  locale: Locale;
  content: HomeContent;
  toggle: () => void;
}

const LocaleContext = createContext<Ctx | null>(null);

function initialLocale(): Locale {
  try {
    const saved = localStorage.getItem("locale");
    if (saved === "en" || saved === "pt") return saved;
  } catch { /* storage unavailable */ }
  return navigator.language?.toLowerCase().startsWith("pt") ? "pt" : "en";
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const content = useMemo(() => getHomeContentSync(locale), [locale]);

  useEffect(() => {
    document.documentElement.lang = locale === "pt" ? "pt-BR" : "en";
    document.title = content.meta.title;
    try { localStorage.setItem("locale", locale); } catch { /* ignore */ }
  }, [locale, content]);

  const value = useMemo(
    () => ({ locale, content, toggle: () => setLocale((l) => (l === "en" ? "pt" : "en")) }),
    [locale, content],
  );
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used inside LocaleProvider");
  return ctx;
}
