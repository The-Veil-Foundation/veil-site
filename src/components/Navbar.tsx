"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { useSite } from "./SiteProvider";
import { NAV_ITEMS, t } from "@/lib/i18n";

export function Navbar() {
  const pathname = usePathname();
  const { lang, setLang, theme, toggleTheme, platform } = useSite();
  const [mobileOpen, setMobileOpen] = useState(false);
  const downloadHref =
    platform.platformKey !== "unknown" ? `/get/${platform.platformKey}` : "/get";

  return (
    <header
      className="sticky top-0 z-50 border-b border-[var(--border)] backdrop-blur-md"
      style={{ backgroundColor: "var(--nav-bg)" }}
    >
      <div className="veil-container flex h-14 items-center justify-between gap-4">
        <div className="flex items-center gap-7">
          <Link href="/" className="flex items-center gap-2 font-display font-semibold tracking-[-0.02em] text-[14.5px]">
            <BrandMark size={24} />
            <span>Veil</span>
          </Link>

          <nav className="hidden md:flex items-center gap-5" aria-label="Main">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[13.5px] transition-colors ${
                    active
                      ? "text-[var(--fg)] font-medium"
                      : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {t(item.label, lang)}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-[12.5px]" role="group" aria-label="Language">
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-1.5 py-0.5 transition-colors cursor-pointer ${
                lang === "en" ? "text-[var(--fg)] font-medium" : "text-[var(--fg-faint)] hover:text-[var(--fg-muted)]"
              }`}
            >
              EN
            </button>
            <span className="text-[var(--border-strong)]">/</span>
            <button
              type="button"
              onClick={() => setLang("ru")}
              className={`px-1.5 py-0.5 transition-colors cursor-pointer ${
                lang === "ru" ? "text-[var(--fg)] font-medium" : "text-[var(--fg-faint)] hover:text-[var(--fg-muted)]"
              }`}
            >
              RU
            </button>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-7 w-7 items-center justify-center rounded-full text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors cursor-pointer"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
          </button>

          <Link
            href={downloadHref}
            className="hidden sm:inline-flex items-center rounded-full bg-[var(--accent-bg)] text-[var(--accent-fg)] hover:opacity-90 px-3.5 py-1.5 text-[13px] font-medium transition-opacity"
          >
            {lang === "ru" ? "Скачать" : "Download"}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden flex h-8 w-8 items-center justify-center text-[var(--fg)] cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="md:hidden border-t border-[var(--border)] bg-[var(--bg)]">
          <div className="veil-container py-4 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-2.5 text-[15px] ${
                    active ? "text-[var(--fg)] font-medium" : "text-[var(--fg-muted)]"
                  }`}
                >
                  {t(item.label, lang)}
                </Link>
              );
            })}
            <Link
              href={downloadHref}
              onClick={() => setMobileOpen(false)}
              className="mt-3 veil-btn-primary text-center"
            >
              {lang === "ru" ? "Скачать для этого устройства" : "Download for this device"}
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
