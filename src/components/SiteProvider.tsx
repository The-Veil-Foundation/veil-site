"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  parsePlatformOverride,
  refinePlatformOnClient,
  type DetectedPlatform,
} from "@/lib/platforms";
import type { Lang } from "@/lib/i18n";

export type ThemeMode = "dark" | "light";

interface SiteContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  platform: DetectedPlatform;
  detectedPlatform: DetectedPlatform;
  setSimulatedPlatform: (key: string | null) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({
  initialLang,
  initialPlatform,
  children,
}: {
  initialLang: Lang;
  initialPlatform: DetectedPlatform;
  children: React.ReactNode;
}) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [detectedPlatform, setDetectedPlatform] = useState<DetectedPlatform>(initialPlatform);
  const [simulatedKey, setSimulatedKey] = useState<string | null>(null);

  // Sync saved language & theme from localStorage or browser/system defaults on mount
  useEffect(() => {
    try {
      const savedLang = localStorage.getItem("veil-lang");
      if (savedLang === "en" || savedLang === "ru") {
        setLangState(savedLang);
        document.documentElement.lang = savedLang;
      } else {
        const navLangs = [
          ...(Array.isArray(navigator.languages) ? navigator.languages : []),
          navigator.language || "",
        ].map((l) => l.toLowerCase());
        const primary = navLangs.find((l) => l.startsWith("ru") || l.startsWith("en"));
        const detectedLang: Lang = primary?.startsWith("ru") ? "ru" : initialLang;
        setLangState(detectedLang);
        document.documentElement.lang = detectedLang;
      }

      const savedTheme = localStorage.getItem("veil-theme");
      const mql = window.matchMedia("(prefers-color-scheme: light)");
      if (savedTheme === "light" || savedTheme === "dark") {
        setTheme(savedTheme);
        document.documentElement.dataset.theme = savedTheme;
      } else {
        const resolved: ThemeMode = mql.matches ? "light" : "dark";
        setTheme(resolved);
        document.documentElement.dataset.theme = resolved;
      }

      const onSchemeChange = (e: MediaQueryListEvent) => {
        try {
          if (localStorage.getItem("veil-theme")) return;
        } catch {
          // Ignore
        }
        const next: ThemeMode = e.matches ? "light" : "dark";
        setTheme(next);
        document.documentElement.dataset.theme = next;
      };
      mql.addEventListener("change", onSchemeChange);
      return () => mql.removeEventListener("change", onSchemeChange);
    } catch {
      // Ignore storage errors in private browsing
    }
  }, [initialLang]);

  // Refine detected platform on client (UA-CH high entropy + WebGL Apple Silicon + iPadOS)
  useEffect(() => {
    let active = true;
    refinePlatformOnClient(initialPlatform).then((refined) => {
      if (active) setDetectedPlatform(refined);
    });
    return () => {
      active = false;
    };
  }, [initialPlatform]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem("veil-lang", next);
      document.cookie = `veil-lang=${next}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {
      // Ignore
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("veil-theme", next);
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const setSimulatedPlatform = useCallback((key: string | null) => {
    setSimulatedKey(key);
  }, []);

  const platform =
    (simulatedKey ? parsePlatformOverride(simulatedKey) : null) ?? detectedPlatform;

  return (
    <SiteContext.Provider
      value={{
        lang,
        setLang,
        theme,
        toggleTheme,
        platform,
        detectedPlatform,
        setSimulatedPlatform,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used inside SiteProvider");
  return ctx;
}
