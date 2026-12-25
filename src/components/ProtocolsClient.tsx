"use client";

import React, { useMemo, useState } from "react";
import { ExternalLink } from "lucide-react";
import { useSite } from "./SiteProvider";
import { RoutingPlayground } from "./RoutingPlayground";
import { DeepLinkBuilder } from "./DeepLinkBuilder";
import { PROTOCOLS, type ProtocolSpec } from "@/lib/protocols";
import { t } from "@/lib/i18n";
import type { ReleasesSnapshot } from "@/lib/releases";

type CategoryFilter = "all" | ProtocolSpec["category"];

export function ProtocolsClient({ releases }: { releases: ReleasesSnapshot }) {
  const { lang } = useSite();
  const [filter, setFilter] = useState<CategoryFilter>("all");

  const filtered = useMemo(
    () => (filter === "all" ? PROTOCOLS : PROTOCOLS.filter((p) => p.category === filter)),
    [filter],
  );

  const categories: { id: CategoryFilter; label: { en: string; ru: string } }[] = [
    { id: "all", label: { en: "All", ru: "Все" } },
    { id: "modern", label: { en: "Modern", ru: "Современные" } },
    { id: "quic", label: { en: "QUIC", ru: "QUIC" } },
    { id: "classic", label: { en: "Classic", ru: "Классические" } },
    { id: "mesh", label: { en: "Mesh", ru: "Mesh" } },
  ];

  return (
    <div className="veil-container py-14 sm:py-20 space-y-20">
      {/* Header */}
      <section className="space-y-5 max-w-3xl">
        <div className="font-mono text-[13px] text-[var(--fg-muted)]">
          veil-core {releases.core.tag} · Rust
        </div>
        <h1 className="text-[34px] sm:text-[46px] font-semibold tracking-[-0.035em] leading-[1.06]">
          {lang === "ru"
            ? "Ядро veil-core, протоколы и инструменты."
            : "veil-core, protocols & tools."}
        </h1>
        <p className="text-[16px] text-[var(--fg-muted)] leading-relaxed">
          {lang === "ru"
            ? "Один бинарник на Rust (~5.3 МБ, на базе yzewe/ryNet) обеспечивает прокси и системный TUN на macOS, Android, Windows и Linux. Однопоточный Tokio-рантайм, on-demand загрузка geosite/geoip и ноль пробуждений процессора в простое."
            : "A single ~5.3 MB Rust binary (based on yzewe/ryNet) powers System Proxy and native TUN across macOS, Android, Windows, and Linux. Single-threaded Tokio runtime, on-demand geosite/geoip loading, and zero idle wakeups."}
        </p>
        <div className="pt-1">
          <a
            href="https://github.com/The-Veil-Foundation/veil-core"
            target="_blank"
            rel="noopener noreferrer"
            className="veil-btn-secondary text-[13.5px]"
          >
            <span>The-Veil-Foundation/veil-core</span>
            <ExternalLink size={13} />
          </a>
        </div>
      </section>

      {/* Protocol table */}
      <section className="border-t border-[var(--border)] pt-12 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="text-[24px] font-semibold tracking-[-0.025em]">
              {lang === "ru" ? "Поддерживаемые протоколы" : "Supported protocols"}
            </h2>
            <p className="text-[14px] text-[var(--fg-muted)]">
              {lang === "ru"
                ? "Все протоколы встроены прямо в ядро, без внешних плагинов."
                : "Every protocol runs natively inside veil-core without external plugins."}
            </p>
          </div>

          <div className="flex flex-wrap gap-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter(cat.id)}
                className={`px-3 py-1 rounded-md text-[13px] transition-colors cursor-pointer ${
                  filter === cat.id
                    ? "bg-[var(--accent-bg)] text-[var(--accent-fg)] font-medium"
                    : "text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--surface)]"
                }`}
              >
                {t(cat.label, lang)}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
          {filtered.map((proto) => (
            <div
              key={proto.id}
              className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
            >
              <div className="md:col-span-3">
                <div className="font-semibold text-[15.5px]">{proto.name}</div>
                <div className="font-mono text-[11.5px] text-[var(--fg-faint)] mt-0.5">
                  TCP: {proto.tcp} · UDP: {proto.udp}
                </div>
              </div>
              <div className="md:col-span-5 text-[14px] text-[var(--fg-muted)] leading-relaxed">
                {t(proto.summary, lang)}
              </div>
              <div className="md:col-span-4 font-mono text-[12px] text-[var(--fg-faint)] leading-relaxed">
                {proto.transports}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Routing Tester */}
      <section id="routing" className="border-t border-[var(--border)] pt-12 space-y-6 scroll-mt-20">
        <div className="space-y-1.5 max-w-2xl">
          <h2 className="text-[24px] font-semibold tracking-[-0.025em]">
            {lang === "ru" ? "Тестер правил маршрутизации" : "Routing rule tester"}
          </h2>
          <p className="text-[14px] text-[var(--fg-muted)]">
            {lang === "ru"
              ? "Проверьте, как выбранный пресет обработает любой домен или IP-адрес."
              : "Test how each built-in preset evaluates any domain or IP address."}
          </p>
        </div>
        <RoutingPlayground />
      </section>

      {/* Deep Link & QR Builder */}
      <section id="deeplink" className="border-t border-[var(--border)] pt-12 space-y-6 scroll-mt-20">
        <div className="space-y-1.5 max-w-2xl">
          <h2 className="text-[24px] font-semibold tracking-[-0.025em]">
            {lang === "ru"
              ? "Генератор veil:// ссылок и QR"
              : "veil:// deep-link & QR builder"}
          </h2>
          <p className="text-[14px] text-[var(--fg-muted)]">
            {lang === "ru"
              ? "Работает локально в браузере, ссылка никуда не отправляется. Подходит для переноса на телефон и панелей Remnawave / Marzban."
              : "Runs 100% locally in your browser — your link never leaves your device. Useful for mobile transfer or Remnawave / Marzban buttons."}
          </p>
        </div>
        <DeepLinkBuilder />
      </section>
    </div>
  );
}
