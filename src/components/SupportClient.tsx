"use client";

import React, { useState } from "react";
import { Check, ChevronDown, Copy, ExternalLink } from "lucide-react";
import { useSite } from "./SiteProvider";

const TON_ADDRESS = "UQDsbwQEaspICRDSW4oSNmL0PXxDlnfkiMuqoUbK7ufiCVXj";

interface FaqItem {
  q: { en: string; ru: string };
  a: { en: string; ru: string };
}

const FAQ_ITEMS: FaqItem[] = [
  {
    q: {
      en: "Does Veil include VPN servers or subscriptions?",
      ru: "Входят ли в Veil готовые VPN-серверы или подписки?",
    },
    a: {
      en: "No. Veil is a free, open-source client for connecting to your own proxy servers or third-party subscription links (VLESS, Hysteria2, TUIC, WireGuard, Trojan, VMess, Shadowsocks, AnyTLS).",
      ru: "Нет. Veil — бесплатный open-source клиент для подключения к вашим собственным прокси-серверам или подпискам (VLESS, Hysteria2, TUIC, WireGuard, Trojan, VMess, Shadowsocks, AnyTLS).",
    },
  },
  {
    q: {
      en: "Why does macOS warn on first launch?",
      ru: "Почему macOS предупреждает при первом запуске?",
    },
    a: {
      en: "Veil is currently distributed from GitHub with ad-hoc signing (not notarized through a paid Apple Developer account yet). Right-click Veil.app → Open, or allow it once in System Settings → Privacy & Security.",
      ru: "Veil распространяется напрямую с GitHub с локальной подписью (без платной нотаризации Apple Developer). При первом запуске нажмите правой кнопкой по Veil.app → «Открыть» или разрешите в Системных настройках → Конфиденциальность и безопасность.",
    },
  },
  {
    q: {
      en: "When will the iPhone / iPad version appear on the App Store?",
      ru: "Когда выйдет версия для iPhone и iPad в App Store?",
    },
    a: {
      en: "The iOS app is already written and open source in The-Veil-Foundation/veil-ios. Because iOS blocks NetworkExtension VPNs without a paid Apple Developer membership ($99/yr), we are raising funds to cover the account. Once published, the site will automatically detect iOS visitors and offer a direct App Store button.",
      ru: "Приложение для iOS уже написано и открыто в репозитории The-Veil-Foundation/veil-ios. Для публикации VPN на базе NetworkExtension Apple требует платный аккаунт разработчика ($99/год). Как только приложение выйдет в App Store, сайт автоматически начнёт показывать кнопку установки для iPhone и iPad.",
    },
  },
  {
    q: {
      en: "What is the difference between Proxy and TUN mode on macOS?",
      ru: "В чём разница между режимами Proxy и TUN на macOS?",
    },
    a: {
      en: "Proxy mode routes browsers and proxy-aware apps without requiring admin permissions. TUN mode captures all system traffic (including Telegram, terminal, Discord, calls, and games) using a one-time launchd helper so switching servers never asks for your password again.",
      ru: "Режим Proxy направляет через VPN браузеры и программы с поддержкой прокси без пароля администратора. Режим TUN перехватывает весь трафик Mac (Telegram, терминал, звонки, игры) через системный helper, который ставится один раз и не просит пароль при смене серверов.",
    },
  },
  {
    q: {
      en: "Which Android APK should I pick?",
      ru: "Какой Android APK выбрать?",
    },
    a: {
      en: "Almost every modern phone, tablet, and Android TV box uses arm64-v8a (~6 MB). Pick armeabi-v7a for older 32-bit phones or budget TV boxes, x86_64 for emulators, or Universal if unsure.",
      ru: "Почти всем современным телефонам, планшетам и Android TV подходит arm64-v8a (~6 МБ). Для старых 32-битных устройств и ТВ-приставок берите armeabi-v7a, для эмуляторов — x86_64, а если сомневаетесь — Universal.",
    },
  },
  {
    q: {
      en: "Does Veil collect telemetry or analytics?",
      ru: "Собирает ли Veil телеметрию или аналитику?",
    },
    a: {
      en: "The apps collect zero telemetry, analytics, crash reports, or ads. They only contact your own servers/subscriptions and GitHub Releases for updates. Before importing a subscription, Veil shows which headers the provider receives and lets you randomize or disable HWID. This website uses anonymous, cookie-less Vercel Web Analytics for aggregate page views.",
      ru: "Приложения не собирают телеметрию, аналитику, краш-репорты и не показывают рекламу — обращаются только к вашим серверам/подпискам и к GitHub Releases для проверки обновлений. Перед импортом подписки Veil показывает, какие заголовки получит провайдер, и даёт рандомизировать или отключить HWID. Сам сайт использует анонимную Vercel Web Analytics без куки только для подсчёта просмотров.",
    },
  },
];

export function SupportClient() {
  const { lang } = useSite();
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);

  const copyTon = async () => {
    try {
      await navigator.clipboard.writeText(TON_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="veil-container py-14 sm:py-20 space-y-16">
      <div className="space-y-3 max-w-2xl">
        <h1 className="text-[34px] sm:text-[46px] font-semibold tracking-[-0.035em] leading-[1.06]">
          {lang === "ru" ? "Поддержка и FAQ" : "Support & FAQ"}
        </h1>
        <p className="text-[16px] text-[var(--fg-muted)] leading-relaxed">
          {lang === "ru"
            ? "Частые вопросы про установку, приватность и выход Veil в App Store."
            : "Common questions on installation, privacy, and the iOS App Store launch."}
        </p>
      </div>

      {/* iOS Fund */}
      <section
        id="ios-fund"
        className="border-t border-[var(--border)] pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 scroll-mt-20"
      >
        <div className="lg:col-span-4 space-y-1.5">
          <h2 className="text-[22px] font-semibold tracking-[-0.025em]">
            {lang === "ru" ? "Выход в App Store" : "App Store launch"}
          </h2>
          <p className="text-[13.5px] text-[var(--fg-muted)]">
            {lang === "ru" ? "Apple Developer · $99/год" : "Apple Developer · $99/yr"}
          </p>
        </div>

        <div className="lg:col-span-8 space-y-5">
          <p className="text-[15px] text-[var(--fg-muted)] leading-relaxed max-w-2xl">
            {lang === "ru"
              ? "Клиент для iPhone и iPad уже готов. Без платного аккаунта Apple Developer iOS не разрешает приложению включать системный VPN. Любая сумма поможет оплатить аккаунт и нотаризацию сборок macOS. Veil останется бесплатным и с открытым кодом."
              : "The iPhone and iPad app is ready. Without a paid Apple Developer account, iOS blocks apps from enabling a VPN. Any amount helps cover the membership and macOS notarization. Veil stays free and open source either way."}
          </p>

          <div className="veil-panel rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 max-w-xl">
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-[12.5px] font-medium text-[var(--fg-muted)] shrink-0">TON</span>
              <code className="font-mono text-[13px] truncate">{TON_ADDRESS}</code>
            </div>
            <button
              type="button"
              onClick={copyTon}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium hover:opacity-75 cursor-pointer shrink-0"
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
              <span>
                {copied
                  ? lang === "ru"
                    ? "Скопировано"
                    : "Copied"
                  : lang === "ru"
                    ? "Копировать"
                    : "Copy"}
              </span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://pay.cloudtips.ru/p/a207bf02"
              target="_blank"
              rel="noopener noreferrer"
              className="veil-btn-primary text-[14px]"
            >
              <span>{lang === "ru" ? "Отправить в рублях через CloudTips" : "Send via CloudTips (RUB)"}</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-[var(--border)] pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-1.5">
          <h2 className="text-[22px] font-semibold tracking-[-0.025em]">
            {lang === "ru" ? "Вопросы" : "Questions"}
          </h2>
          <p className="text-[13.5px] text-[var(--fg-muted)]">
            {lang === "ru" ? "Баги и предложения — в GitHub Issues" : "Bugs & ideas — via GitHub Issues"}
          </p>
        </div>

        <div className="lg:col-span-8 divide-y divide-[var(--border)] border-t border-[var(--border)]">
          {FAQ_ITEMS.map((item, idx) => {
            const open = openIdx === idx;
            return (
              <div key={item.q.en}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(open ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 py-4 text-left cursor-pointer"
                  aria-expanded={open}
                >
                  <span className="font-medium text-[15px]">
                    {lang === "ru" ? item.q.ru : item.q.en}
                  </span>
                  <ChevronDown
                    size={16}
                    className={`shrink-0 text-[var(--fg-muted)] transition-transform duration-150 ${
                      open ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {open ? (
                  <div className="pb-5 text-[14px] text-[var(--fg-muted)] leading-relaxed max-w-2xl">
                    {lang === "ru" ? item.a.ru : item.a.en}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>

      {/* Issues */}
      <section className="border-t border-[var(--border)] pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="font-medium text-[15px]">
            {lang === "ru" ? "Нашли проблему?" : "Found an issue?"}
          </div>
          <p className="text-[13.5px] text-[var(--fg-muted)]">
            {lang === "ru"
              ? "Экспорт диагностики в Veil автоматически удаляет ссылки, токены и ID устройства."
              : "Diagnostic export inside Veil automatically strips URLs, tokens, and device IDs."}
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0">
          <a
            href="https://github.com/The-Veil-Foundation/veil-macos/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="veil-btn-secondary text-[13px] py-2 px-4"
          >
            <span>macOS Issues</span>
            <ExternalLink size={12} />
          </a>
          <a
            href="https://github.com/The-Veil-Foundation/veil-android/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="veil-btn-secondary text-[13px] py-2 px-4"
          >
            <span>Android Issues</span>
            <ExternalLink size={12} />
          </a>
        </div>
      </section>
    </div>
  );
}
