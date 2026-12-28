"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Bus, Check, Copy } from "lucide-react";
import { useSite } from "./SiteProvider";
import { SmartDownloadHeroCard } from "./SmartDownloadHeroCard";
import { AppShowcaseStage } from "./AppShowcaseStage";
import { RoutingPlayground } from "./RoutingPlayground";
import { PLATFORM_AVAILABILITY } from "@/lib/platforms";
import { formatBytes, type ReleasesSnapshot } from "@/lib/releases";

const TON_ADDRESS = "UQDsbwQEaspICRDSW4oSNmL0PXxDlnfkiMuqoUbK7ufiCVXj";

export function HomeClient({ releases }: { releases: ReleasesSnapshot }) {
  const { lang } = useSite();
  const [tonCopied, setTonCopied] = useState(false);

  const copyTon = async () => {
    try {
      await navigator.clipboard.writeText(TON_ADDRESS);
      setTonCopied(true);
      setTimeout(() => setTonCopied(false), 1800);
    } catch {
      // Ignore
    }
  };

  const capabilities = [
    {
      title: lang === "ru" ? "Единое Rust-ядро veil-core" : "Unified Rust core",
      body:
        lang === "ru"
          ? "Один компактный бинарник (~5.3 МБ) заменяет Electron, sing-box и Xray. Приложение весит ~12 МБ на Mac и ~6 МБ на Android и не будит процессор в простое."
          : "A single ~5.3 MB Rust binary replaces Electron, sing-box, and Xray. ~12 MB on Mac, ~6 MB on Android, zero idle CPU wakeups.",
    },
    {
      title: lang === "ru" ? "Подписки и форматы" : "Subscriptions",
      body:
        lang === "ru"
          ? "Принимает обычные ссылки, base64, Xray JSON, Clash/Mihomo YAML, Happ и INCY. Показывает остаток трафика и срок действия прямо в списке."
          : "Imports share links, base64 lists, Xray JSON, Clash/Mihomo YAML, Happ, and INCY. Shows remaining traffic and expiry inline.",
    },
    {
      title: lang === "ru" ? "Реальный пинг и авто-переключение" : "Real ping & failover",
      body:
        lang === "ru"
          ? "Проверяет TCP, ICMP и реальную HTTP-задержку через сервер. При переключении узла держит живой туннель без обрыва сессии."
          : "Measures TCP, ICMP, and real HTTP latency through each server. Verifies candidate nodes while keeping the live tunnel up.",
    },
    {
      title: lang === "ru" ? "Перенос на Android TV по QR" : "Phone to Android TV",
      body:
        lang === "ru"
          ? "Телевизор показывает локальный QR-код, телефон сканирует и передаёт подписки напрямую по Wi-Fi — без облаков и серверов."
          : "Android TV shows a local QR code; scan from your phone to transfer subscriptions over LAN Wi-Fi with zero cloud relay.",
    },
    {
      title: lang === "ru" ? "Приватность подписок" : "Subscription privacy",
      body:
        lang === "ru"
          ? "Перед импортом показывает, какие данные увидит провайдер. Отдельный случайный HWID на каждую подписку и хранение в Keychain."
          : "Shows exactly what metadata a provider sees before import. Per-subscription random IDs and Keychain storage.",
    },
    {
      title: lang === "ru" ? "Сеть не зависнет" : "Clean recovery",
      body:
        lang === "ru"
          ? "При выходе или сбое Veil возвращает системный прокси, маршруты и DNS на место, чтобы интернет никогда не ломался."
          : "If Veil quits or crashes, it restores system proxy, routes, and DNS automatically so your connection never gets stuck.",
    },
  ];

  const platformRows = [
    {
      name: "macOS",
      detail: lang === "ru" ? "Apple Silicon и Intel · macOS 14+" : "Apple Silicon & Intel · macOS 14+",
      version: releases.macos.tag,
      size: formatBytes(releases.macos.arm64Size, lang),
      ready: true,
      href: "/download?os=macos-arm64",
      action: lang === "ru" ? "Скачать" : "Download",
    },
    {
      name: "Android & Android TV",
      detail: lang === "ru" ? "Android 7.0+ · arm64, armv7, Universal" : "Android 7.0+ · arm64, armv7, Universal",
      version: releases.android.tag,
      size: formatBytes(releases.android.arm64Size, lang),
      ready: true,
      href: "/download?os=android-arm64",
      action: lang === "ru" ? "Скачать APK" : "Download APK",
    },
    {
      name: "iOS & iPadOS",
      detail: lang === "ru" ? "Готово · ждёт аккаунт Apple Developer" : "Built · awaiting Apple Developer account",
      version: PLATFORM_AVAILABILITY.ios.status === "available" ? "App Store" : lang === "ru" ? "Скоро" : "Soon",
      size: "—",
      ready: PLATFORM_AVAILABILITY.ios.status === "available",
      href: "/download?os=ios",
      action: lang === "ru" ? "Статус" : "Status",
    },
    {
      name: "Windows",
      detail: "WinUI 3 + veil-core",
      version: lang === "ru" ? "В разработке" : "In progress",
      size: "—",
      ready: false,
      href: "/download?os=windows",
      action: "veil-desktop",
    },
    {
      name: "Linux",
      detail: "GTK4 + libadwaita + veil-core",
      version: lang === "ru" ? "В разработке" : "In progress",
      size: "—",
      ready: false,
      href: "/download?os=linux",
      action: "veil-desktop",
    },
  ];

  return (
    <div>
      {/* HERO */}
      <section className="pt-12 pb-12 sm:pt-16 sm:pb-16">
        <div className="veil-container space-y-8 sm:space-y-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-[28px] sm:text-[42px] font-semibold tracking-[-0.03em] leading-[1.12] text-balance">
              {lang === "ru"
                ? "Нативный VPN-клиент для Mac и Android."
                : "Native VPN client for Mac and Android."}
            </h1>
            <p className="text-[16px] sm:text-[17.5px] text-[var(--fg-muted)] leading-relaxed max-w-[52ch] mx-auto text-balance">
              {lang === "ru"
                ? "Вставьте ссылку на подписку, выберите сервер и подключайтесь. Работает на собственном Rust-ядре — без Electron, рекламы и телеметрии."
                : "Paste a subscription link, pick a server, and connect. Built on our own Rust core — no Electron, no ads, no telemetry."}
            </p>
            <div className="pt-2">
              <SmartDownloadHeroCard releases={releases} />
            </div>
          </div>

          <AppShowcaseStage />
        </div>
      </section>

      {/* SPECS STRIP */}
      <section className="border-y border-[var(--border)]">
        <div className="veil-container py-9 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="font-display text-[20px] sm:text-[23px] font-semibold tracking-tight">~5.3 MB</div>
            <div className="text-[13px] text-[var(--fg-muted)] mt-1.5">
              {lang === "ru" ? "Rust-ядро veil-core" : "Rust veil-core binary"}
            </div>
          </div>
          <div>
            <div className="font-display text-[20px] sm:text-[23px] font-semibold tracking-tight">10–15 MB</div>
            <div className="text-[13px] text-[var(--fg-muted)] mt-1.5">
              {lang === "ru" ? "Память в работе" : "RAM while connected"}
            </div>
          </div>
          <div>
            <div className="font-display text-[20px] sm:text-[23px] font-semibold tracking-tight">10+</div>
            <div className="text-[13px] text-[var(--fg-muted)] mt-1.5">
              VLESS, Hysteria2, TUIC, WG, AnyTLS…
            </div>
          </div>
          <div>
            <div className="font-display text-[20px] sm:text-[23px] font-semibold tracking-tight">GPLv3</div>
            <div className="text-[13px] text-[var(--fg-muted)] mt-1.5">
              {lang === "ru" ? "Открытый код · 12 языков" : "Open source · 12 languages"}
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES — Swiss editorial hairline grid */}
      <section className="py-20 sm:py-28">
        <div className="veil-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4 space-y-3">
            <h2 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.03em] leading-tight">
              {lang === "ru" ? "Что внутри" : "What it does"}
            </h2>
            <p className="text-[14.5px] text-[var(--fg-muted)] leading-relaxed max-w-[30ch]">
              {lang === "ru"
                ? "Написан на SwiftUI и Kotlin вместо браузерных обёрток."
                : "Native SwiftUI and Kotlin instead of heavy browser wrappers."}
            </p>
            <div className="pt-2">
              <Link href="/protocols" className="veil-link text-[14px]">
                {lang === "ru" ? "Протоколы и архитектура →" : "Protocols & architecture →"}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-0">
            {capabilities.map((item) => (
              <div key={item.title} className="border-t border-[var(--border)] py-6 space-y-2">
                <h3 className="text-[15.5px] font-medium text-[var(--fg)]">{item.title}</h3>
                <p className="text-[14px] text-[var(--fg-muted)] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TWO MODES — Pure typographic split */}
      <section className="py-20 sm:py-28 border-t border-[var(--border)]">
        <div className="veil-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4 space-y-3">
            <h2 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.03em] leading-tight">
              {lang === "ru" ? "Два режима" : "Two modes"}
            </h2>
            <p className="text-[14.5px] text-[var(--fg-muted)] leading-relaxed max-w-[30ch]">
              {lang === "ru"
                ? "Переключаются в один клик прямо из меню-бара."
                : "Switch in one click straight from the menu bar."}
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-12">
            <div className="space-y-4">
              <div>
                <div className="font-display text-[32px] sm:text-[38px] font-semibold tracking-[-0.03em] leading-none">
                  Proxy
                </div>
                <div className="text-[13.5px] text-[var(--fg-muted)] mt-2">
                  {lang === "ru" ? "Только браузер и прокси-приложения" : "Browser and proxy-aware apps"}
                </div>
              </div>
              <ul className="divide-y divide-[var(--border)] border-t border-[var(--border)] text-[14px] text-[var(--fg-muted)]">
                <li className="py-3">
                  {lang === "ru" ? "Не просит пароль администратора" : "No admin password required"}
                </li>
                <li className="py-3">
                  {lang === "ru" ? "Включается и отключается мгновенно" : "Turns on and off instantly"}
                </li>
                <li className="py-3">
                  {lang === "ru" ? "Игры и Telegram остаются на обычной сети" : "Games and Telegram stay direct"}
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <div>
                <div className="font-display text-[32px] sm:text-[38px] font-semibold tracking-[-0.03em] leading-none">
                  TUN
                </div>
                <div className="text-[13.5px] text-[var(--fg-muted)] mt-2">
                  {lang === "ru" ? "Весь трафик на устройстве" : "Every app on the machine"}
                </div>
              </div>
              <ul className="divide-y divide-[var(--border)] border-t border-[var(--border)] text-[14px] text-[var(--fg-muted)]">
                <li className="py-3">
                  {lang === "ru" ? "Telegram, терминал, звонки и игры" : "Telegram, terminal, calls, and games"}
                </li>
                <li className="py-3">
                  {lang === "ru" ? "Маршрутизация по доменам, IP и процессам" : "Domain, IP, and per-process routing"}
                </li>
                <li className="py-3">
                  {lang === "ru" ? "Helper ставится один раз, смена серверов без пароля" : "Helper installs once — zero password prompts after"}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE ROUTING TESTER */}
      <section className="py-20 sm:py-28 border-t border-[var(--border)]">
        <div className="veil-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4 space-y-3">
            <h2 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.03em] leading-tight">
              {lang === "ru" ? "Правила маршрутизации" : "Split routing"}
            </h2>
            <p className="text-[14.5px] text-[var(--fg-muted)] leading-relaxed max-w-[30ch]">
              {lang === "ru"
                ? "Введите любой сайт или IP — правила проверяются сверху вниз, срабатывает первое совпадение."
                : "Type any domain or IP — rules evaluate top to bottom and the first match wins."}
            </p>
            <div className="pt-2">
              <Link href="/protocols#deeplink" className="veil-link text-[14px]">
                {lang === "ru" ? "Генератор veil:// и QR →" : "veil:// deep-link & QR builder →"}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <RoutingPlayground />
          </div>
        </div>
      </section>

      {/* PLATFORMS TABLE */}
      <section className="py-20 sm:py-28 border-t border-[var(--border)]">
        <div className="veil-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4 space-y-3">
            <h2 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.03em] leading-tight">
              {lang === "ru" ? "Платформы" : "Platforms"}
            </h2>
            <p className="text-[14.5px] text-[var(--fg-muted)] leading-relaxed max-w-[30ch]">
              {lang === "ru"
                ? "Ссылка /get автоматически определяет устройство и отдаёт нужную сборку."
                : "Our /get link detects the visitor’s OS and serves the matching build."}
            </p>
            <div className="pt-2">
              <Link href="/download" className="veil-link text-[14px]">
                {lang === "ru" ? "Открыть центр загрузок →" : "Open download center →"}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 divide-y divide-[var(--border)] border-t border-[var(--border)]">
            {platformRows.map((row) => (
              <Link
                key={row.name}
                href={row.href}
                className="py-4 flex items-center justify-between gap-4 hover:bg-[var(--surface)]/60 -mx-3 px-3 rounded-lg transition-colors"
              >
                <div className="min-w-0">
                  <div className="font-medium text-[15px] text-[var(--fg)]">{row.name}</div>
                  <div className="text-[13px] text-[var(--fg-muted)] truncate">{row.detail}</div>
                </div>
                <div className="flex items-center gap-5 shrink-0 text-[13px]">
                  <span className="hidden sm:inline font-mono text-[var(--fg-faint)]">
                    {row.size}
                  </span>
                  <span
                    className="font-mono text-[12.5px]"
                    style={{ color: row.ready ? "var(--fg)" : "var(--fg-faint)" }}
                  >
                    {row.version}
                  </span>
                  <span className="text-[var(--fg)] font-medium min-w-[82px] text-right">
                    {row.action} →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SUPPORT IOS APP STORE */}
      <section className="py-20 border-t border-[var(--border)]">
        <div className="veil-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4 space-y-2">
            <h2 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.03em] leading-tight">
              {lang === "ru" ? "Помочь с iPhone" : "Help with iOS"}
            </h2>
            <p className="text-[14px] text-[var(--fg-muted)]">
              {lang === "ru" ? "Аккаунт Apple Developer — $99/год" : "Apple Developer account — $99/yr"}
            </p>
          </div>

          <div className="lg:col-span-8 space-y-5">
            <p className="text-[16px] sm:text-[18px] leading-snug max-w-[52ch]">
              {lang === "ru"
                ? "Версия для iPhone готова. Без платного аккаунта разработчика iOS не разрешает приложению включать системный VPN."
                : "The iPhone app is ready. Without an Apple Developer account, iOS won’t let an app turn on a VPN."}
            </p>

            <div className="veil-panel rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 max-w-xl">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-[12.5px] font-medium text-[var(--fg-muted)] shrink-0">TON</span>
                <code className="font-mono text-[13px] truncate">{TON_ADDRESS}</code>
              </div>
              <button
                type="button"
                onClick={copyTon}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--fg)] hover:opacity-75 cursor-pointer shrink-0"
              >
                {tonCopied ? <Check size={13} /> : <Copy size={13} />}
                <span>
                  {tonCopied
                    ? lang === "ru"
                      ? "Скопировано"
                      : "Copied"
                    : lang === "ru"
                      ? "Копировать"
                      : "Copy"}
                </span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="https://pay.cloudtips.ru/p/a207bf02"
                target="_blank"
                rel="noopener noreferrer"
                className="veil-btn-primary text-[14px]"
              >
                {lang === "ru" ? "Отправить в рублях через CloudTips" : "Send in rubles via CloudTips"}
              </a>
              <Link href="/support" className="veil-link text-[14px] text-[var(--fg-muted)] hover:text-[var(--fg)]">
                {lang === "ru" ? "Частые вопросы" : "FAQ & Support"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BUS SCHEDULE */}
      <section className="py-20 border-t border-[var(--border)]">
        <div className="veil-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4 space-y-2">
            <h2 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.03em] leading-tight">
              {lang === "ru" ? "Расписание автобусов" : "Bus schedules"}
            </h2>
            <p className="text-[14px] text-[var(--fg-muted)]">
              {lang === "ru"
                ? "Крым · Москва · Самара · Магнитошахтинск"
                : "Crimea · Moscow · Samara · Magnitoshakhtinsk"}
            </p>
          </div>

          <div className="lg:col-span-8 space-y-3">
            <Link
              href="/bus55?route=55"
              className="group w-full flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl bg-[var(--accent-bg)] text-[var(--accent-fg)] px-7 py-7 sm:px-9 sm:py-8 text-left hover:opacity-92 transition-opacity shadow-lg"
            >
              <div className="flex items-center gap-4 sm:gap-5">
                <span className="flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-2xl border border-current/20 font-display text-[26px] sm:text-[32px] font-bold">
                  55
                </span>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 font-display text-[20px] sm:text-[26px] font-semibold tracking-[-0.025em] leading-tight">
                    <Bus size={22} className="shrink-0" />
                    <span>
                      {lang === "ru"
                        ? "Расписание 55 автобуса · Крым"
                        : "Bus 55 Schedule · Crimea"}
                    </span>
                  </div>
                  <div className="text-[14px] sm:text-[15px] opacity-75">
                    {lang === "ru"
                      ? "Симферополь · п. Битумное — АС «Западная» · 06:10 – 19:55 (~30 мин)"
                      : "Simferopol · Bitumnoe — Zapadnaya · 06:10 – 19:55 (~30 min)"}
                  </div>
                </div>
              </div>
              <ArrowRight
                size={26}
                className="shrink-0 transition-transform group-hover:translate-x-1"
              />
            </Link>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              <Link
                href="/bus55?route=503"
                className="group veil-panel rounded-2xl px-5 py-4 flex items-center justify-between gap-4 hover:border-[var(--fg-faint)] transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-11 px-2.5 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-2)] border border-[var(--border)] font-display text-[15px] font-bold">
                    е143
                  </span>
                  <div className="min-w-0">
                    <div className="font-medium text-[15px] truncate">
                      {lang === "ru" ? "Тёплый Стан · бывш. 503" : "Tyoply Stan · ex-503"}
                    </div>
                    <div className="text-[12.5px] text-[var(--fg-muted)] truncate">
                      {lang === "ru" ? "м. Тёплый Стан ↔ Каменка · 8–10 мин" : "Tyoply Stan ↔ Kamenka · 8–10 min"}
                    </div>
                  </div>
                </div>
                <ArrowRight size={18} className="shrink-0 text-[var(--fg-muted)] group-hover:translate-x-0.5 transition-transform" />
              </Link>

              <Link
                href="/bus55?route=67"
                className="group veil-panel rounded-2xl px-5 py-4 flex items-center justify-between gap-4 hover:border-[var(--fg-faint)] transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-2)] border border-[var(--border)] font-display text-[17px] font-bold">
                    67
                  </span>
                  <div className="min-w-0">
                    <div className="font-medium text-[15px] truncate">
                      {lang === "ru" ? "Автобус 67 · Самара" : "Bus 67 · Samara"}
                    </div>
                    <div className="text-[12.5px] text-[var(--fg-muted)] truncate">
                      {lang === "ru" ? "Ж/д вокзал ↔ Крутые Ключи (МЕГА)" : "Railway Stn ↔ Krutye Klyuchi (MEGA)"}
                    </div>
                  </div>
                </div>
                <ArrowRight size={18} className="shrink-0 text-[var(--fg-muted)] group-hover:translate-x-0.5 transition-transform" />
              </Link>

              <Link
                href="/bus55?route=101"
                className="group veil-panel rounded-2xl px-5 py-4 flex items-center justify-between gap-4 hover:border-[var(--fg-faint)] transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-11 px-2.5 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-2)] border border-[var(--border)] font-display text-[15px] font-bold">
                    101
                  </span>
                  <div className="min-w-0">
                    <div className="font-medium text-[15px] truncate">
                      {lang === "ru" ? "Автобус 101 · Магнитошахтинск" : "Bus 101 · Magnitoshakhtinsk"}
                    </div>
                    <div className="text-[12.5px] text-[var(--fg-muted)] truncate">
                      {lang === "ru" ? "Автовокзал ↔ Углешахтинск · до 18:30" : "Bus Station ↔ Ugleshakhtinsk · till 18:30"}
                    </div>
                  </div>
                </div>
                <ArrowRight size={18} className="shrink-0 text-[var(--fg-muted)] group-hover:translate-x-0.5 transition-transform" />
              </Link>

              <Link
                href="/bus55?route=96"
                className="group veil-panel rounded-2xl px-5 py-4 flex items-center justify-between gap-4 hover:border-[var(--fg-faint)] transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-2)] border border-[var(--border)] font-display text-[17px] font-bold">
                    96
                  </span>
                  <div className="min-w-0">
                    <div className="font-medium text-[15px] truncate">
                      {lang === "ru" ? "Автобус 96 · Магнитошахтинск" : "Bus 96 · Magnitoshakhtinsk"}
                    </div>
                    <div className="text-[12.5px] text-[var(--fg-muted)] truncate">
                      {lang === "ru" ? "Ж/д вокзал ↔ г. Трубы (Цитадель-2)" : "Railway Stn ↔ Truby (Citadel-2)"}
                    </div>
                  </div>
                </div>
                <ArrowRight size={18} className="shrink-0 text-[var(--fg-muted)] group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
