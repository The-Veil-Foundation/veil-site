"use client";

import React from "react";
import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { useSite } from "./SiteProvider";

export function Footer() {
  const { lang } = useSite();

  return (
    <footer className="border-t border-[var(--border)] mt-28">
      <div className="veil-container py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-3">
            <Link href="/" className="inline-flex items-center gap-2 font-display font-semibold text-[14.5px] tracking-[-0.02em]">
              <BrandMark size={22} />
              <span>Veil</span>
            </Link>
            <p className="text-[13.5px] text-[var(--fg-muted)] max-w-sm leading-relaxed">
              {lang === "ru"
                ? "Нативный open-source VPN-клиент на едином Rust-ядре veil-core. Бесплатно, без рекламы и телеметрии."
                : "Native open-source VPN client on a unified Rust veil-core engine. Free, no ads, no telemetry."}
            </p>
            <p className="text-[12px] text-[var(--fg-faint)] max-w-sm leading-relaxed">
              {lang === "ru"
                ? "Veil — клиент для подключения к вашим прокси-серверам. Серверы и подписки в него не входят."
                : "Veil is a client for your own proxy servers. No servers or subscriptions are included."}
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-[13.5px]">
            <div className="font-medium text-[var(--fg)]">
              {lang === "ru" ? "Разделы" : "Pages"}
            </div>
            <ul className="space-y-2 text-[var(--fg-muted)]">
              <li><Link href="/download" className="hover:text-[var(--fg)] transition-colors">{lang === "ru" ? "Скачать" : "Download"}</Link></li>
              <li><Link href="/get" className="hover:text-[var(--fg)] transition-colors">{lang === "ru" ? "Автозагрузка (/get)" : "Auto-download (/get)"}</Link></li>
              <li><Link href="/protocols" className="hover:text-[var(--fg)] transition-colors">{lang === "ru" ? "Ядро и инструменты" : "Core & tools"}</Link></li>
              <li><Link href="/releases" className="hover:text-[var(--fg)] transition-colors">{lang === "ru" ? "Релизы" : "Releases"}</Link></li>
              <li><Link href="/support" className="hover:text-[var(--fg)] transition-colors">{lang === "ru" ? "Поддержка и FAQ" : "Support & FAQ"}</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-[13.5px]">
            <div className="font-medium text-[var(--fg)]">GitHub</div>
            <ul className="space-y-2 text-[var(--fg-muted)]">
              <li>
                <a href="https://github.com/The-Veil-Foundation/veil-macos" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--fg)] transition-colors">
                  veil-macos · SwiftUI
                </a>
              </li>
              <li>
                <a href="https://github.com/The-Veil-Foundation/veil-android" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--fg)] transition-colors">
                  veil-android · Kotlin / TV
                </a>
              </li>
              <li>
                <a href="https://github.com/The-Veil-Foundation/veil-ios" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--fg)] transition-colors">
                  veil-ios · iPhone &amp; iPad
                </a>
              </li>
              <li>
                <a href="https://github.com/The-Veil-Foundation/veil-desktop" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--fg)] transition-colors">
                  veil-desktop · Windows &amp; Linux
                </a>
              </li>
              <li>
                <a href="https://github.com/The-Veil-Foundation/veil-core" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--fg)] transition-colors">
                  veil-core · Rust (based on ryNet)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[12.5px] text-[var(--fg-faint)]">
          <span>
            {lang === "ru"
              ? "The Veil Foundation · Клиенты и ядро: GNU GPLv3 · Сайт: GNU AGPLv3"
              : "The Veil Foundation · Clients & Core: GNU GPLv3 · Site: GNU AGPLv3"}
          </span>
          <a
            href="https://github.com/The-Veil-Foundation/veil-site/blob/main/TRADEMARKS.md"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--fg)] transition-colors"
          >
            {lang === "ru" ? "Товарные знаки" : "Trademarks"}
          </a>
        </div>
      </div>
    </footer>
  );
}
