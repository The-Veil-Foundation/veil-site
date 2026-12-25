"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowDownToLine, ExternalLink, RotateCcw } from "lucide-react";
import { useSite } from "./SiteProvider";
import { QrCodeCanvas } from "./QrCodeCanvas";
import { PLATFORM_LABELS, t } from "@/lib/i18n";
import { PLATFORM_AVAILABILITY, parsePlatformOverride, type PlatformKey } from "@/lib/platforms";
import { formatBytes, resolveDownloadForPlatform, type ReleasesSnapshot } from "@/lib/releases";

const PREVIEW_OPTIONS: { key: PlatformKey; label: string }[] = [
  { key: "macos-arm64", label: "Mac (Apple Silicon)" },
  { key: "macos-x64", label: "Mac (Intel)" },
  { key: "android-arm64", label: "Android" },
  { key: "ios", label: "iOS" },
  { key: "windows", label: "Windows" },
  { key: "linux", label: "Linux" },
];

export function DownloadHubClient({
  releases,
  initialOsOverride,
}: {
  releases: ReleasesSnapshot;
  initialOsOverride?: string | null;
}) {
  const { lang, platform, detectedPlatform, setSimulatedPlatform } = useSite();
  const searchParams = useSearchParams();
  const [activePreview, setActivePreview] = useState<string | null>(initialOsOverride ?? null);

  useEffect(() => {
    const param = searchParams.get("os");
    if (param) {
      setSimulatedPlatform(param);
      setActivePreview(param);
    }
  }, [searchParams, setSimulatedPlatform]);

  const handleSelectPreview = (key: string | null) => {
    const parsed = key ? parsePlatformOverride(key) : null;
    if (!parsed || parsed.platformKey === detectedPlatform.platformKey) {
      setActivePreview(null);
      setSimulatedPlatform(null);
      return;
    }
    setActivePreview(parsed.platformKey);
    setSimulatedPlatform(parsed.platformKey);
  };

  const activePlatform =
    (activePreview ? parsePlatformOverride(activePreview) : null) ?? platform;

  const isOverridden = activePlatform.platformKey !== detectedPlatform.platformKey;
  const detectedLabelInfo =
    PLATFORM_LABELS[detectedPlatform.platformKey] ?? PLATFORM_LABELS.unknown;
  const labelInfo = PLATFORM_LABELS[activePlatform.platformKey] ?? PLATFORM_LABELS.unknown;
  const resolved = resolveDownloadForPlatform(activePlatform.platformKey, releases);

  return (
    <div className="veil-container py-14 sm:py-20 space-y-16">
      {/* Header + Detected OS spotlight */}
      <section className="space-y-8">
        <div className="space-y-3 max-w-2xl">
          <h1 className="text-[34px] sm:text-[46px] font-semibold tracking-[-0.035em] leading-[1.06]">
            {lang === "ru" ? "Скачать Veil" : "Download Veil"}
          </h1>
          <p className="text-[16px] text-[var(--fg-muted)] leading-relaxed">
            {lang === "ru"
              ? "Система и архитектура определяются автоматически. Все сборки скачиваются напрямую из GitHub Releases."
              : "Your OS and CPU architecture are detected automatically. All builds download directly from GitHub Releases."}
          </p>
        </div>

        {/* Clean OS detection panel */}
        <div className="veil-panel rounded-2xl overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 px-5 sm:px-6 py-3 border-b border-[var(--border)] text-[12.5px]">
            <div className="flex items-center gap-2.5 flex-wrap min-h-[28px]">
              <span className="font-mono text-[12px] text-[var(--fg-muted)]">
                {isOverridden
                  ? lang === "ru"
                    ? "Предпросмотр платформы"
                    : "Platform preview"
                  : t(labelInfo.detectedBadge, lang)}
              </span>
              {isOverridden ? (
                <button
                  type="button"
                  onClick={() => handleSelectPreview(null)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[11.5px] font-mono text-[var(--fg)] hover:border-[var(--fg-faint)] transition-colors cursor-pointer"
                >
                  <RotateCcw size={11} />
                  <span>{t(detectedLabelInfo.short, lang)}</span>
                </button>
              ) : null}
            </div>

            <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[var(--surface-2)]/70 border border-[var(--border)] self-start lg:self-auto">
              {PREVIEW_OPTIONS.map((opt) => {
                const selected = activePlatform.platformKey === opt.key;
                const isDetected = detectedPlatform.platformKey === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => handleSelectPreview(opt.key)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[12px] transition-colors cursor-pointer ${
                      selected
                        ? "bg-[var(--accent-bg)] text-[var(--accent-fg)] font-medium shadow-xs"
                        : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                    }`}
                  >
                    {isDetected && !selected ? (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[var(--fg-muted)]"
                        aria-hidden="true"
                      />
                    ) : null}
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-xl">
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em]">
                {t(labelInfo.name, lang)}
              </h2>
              <p className="text-[14.5px] text-[var(--fg-muted)] leading-relaxed">
                {t(labelInfo.subtitle, lang)}
              </p>
              {resolved.available && resolved.version ? (
                <div className="font-mono text-[12.5px] text-[var(--fg-faint)]">
                  {resolved.filename} · {resolved.version}
                  {resolved.size ? ` · ${formatBytes(resolved.size, lang)}` : ""}
                </div>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {resolved.available && resolved.url ? (
                <>
                  <Link href={`/get?os=${activePlatform.platformKey}`} className="veil-btn-primary">
                    <ArrowDownToLine size={15} />
                    <span>{t(labelInfo.cta, lang)}</span>
                  </Link>
                  <a href={resolved.url} className="veil-btn-secondary">
                    {lang === "ru" ? "Прямой файл" : "Direct file"}
                  </a>
                </>
              ) : activePlatform.os === "ios" ? (
                <>
                  <Link href="/support#ios-fund" className="veil-btn-primary">
                    {lang === "ru" ? "Поддержать выход в App Store" : "Help launch on App Store"}
                  </Link>
                  <a
                    href={PLATFORM_AVAILABILITY.ios.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="veil-btn-secondary"
                  >
                    <span>veil-ios</span>
                    <ExternalLink size={13} />
                  </a>
                </>
              ) : (
                <>
                  <a
                    href={PLATFORM_AVAILABILITY.windows.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="veil-btn-primary"
                  >
                    <span>veil-desktop</span>
                    <ExternalLink size={13} />
                  </a>
                  <Link href="/get?os=android-arm64" className="veil-btn-secondary">
                    {lang === "ru" ? "Android APK" : "Android APK"}
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* MACOS */}
      <section id="macos" className="border-t border-[var(--border)] pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 scroll-mt-20">
        <div className="lg:col-span-4 space-y-2">
          <div className="flex items-baseline gap-3">
            <h2 className="text-[26px] font-semibold tracking-[-0.03em]">macOS</h2>
            <span className="font-mono text-[13px] text-[var(--fg-muted)]">{releases.macos.tag}</span>
          </div>
          <p className="text-[14px] text-[var(--fg-muted)]">
            {lang === "ru" ? "macOS 14 Sonoma и новее" : "macOS 14 Sonoma or later"}
          </p>
        </div>

        <div className="lg:col-span-8 space-y-6">
          <div className="flex flex-wrap gap-3">
            <Link href="/get?os=macos-arm64" className="veil-btn-primary">
              <ArrowDownToLine size={15} />
              <span>Apple Silicon (M1–M6)</span>
              <span className="font-mono text-[12px] opacity-65">
                {formatBytes(releases.macos.arm64Size, lang)}
              </span>
            </Link>
            <Link href="/get?os=macos-x64" className="veil-btn-secondary">
              <ArrowDownToLine size={14} />
              <span>Intel (x86_64)</span>
              <span className="font-mono text-[12px] text-[var(--fg-muted)]">
                {formatBytes(releases.macos.x64Size, lang)}
              </span>
            </Link>
          </div>

          <p className="text-[14px] text-[var(--fg-muted)] leading-relaxed max-w-2xl">
            {lang === "ru"
              ? "Скачайте архив, распакуйте и перетащите Veil.app в «Программы». Приложение не из App Store, поэтому при первом запуске откройте его через правый клик → «Открыть» или разрешите в «Системные настройки → Конфиденциальность и безопасность»."
              : "Download the archive, unzip, and drag Veil.app into Applications. Since Veil isn’t from the App Store, right-click → Open on first launch, or allow it in System Settings → Privacy & Security."}
          </p>

          <div className="flex flex-wrap gap-5 text-[13.5px] text-[var(--fg-muted)]">
            <a href={releases.macos.htmlUrl} target="_blank" rel="noopener noreferrer" className="veil-link">
              {lang === "ru" ? "Список изменений" : "Release notes"}
            </a>
            <a href="https://github.com/The-Veil-Foundation/veil-macos#build-from-source" target="_blank" rel="noopener noreferrer" className="veil-link">
              {lang === "ru" ? "Собрать из исходников" : "Build from source"}
            </a>
          </div>
        </div>
      </section>

      {/* ANDROID */}
      <section id="android" className="border-t border-[var(--border)] pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 scroll-mt-20">
        <div className="lg:col-span-4 space-y-2">
          <div className="flex items-baseline gap-3">
            <h2 className="text-[26px] font-semibold tracking-[-0.03em]">Android &amp; TV</h2>
            <span className="font-mono text-[13px] text-[var(--fg-muted)]">{releases.android.tag}</span>
          </div>
          <p className="text-[14px] text-[var(--fg-muted)]">
            {lang === "ru" ? "Android 7.0+ · смартфоны, планшеты, ТВ" : "Android 7.0+ · phones, tablets, Android TV"}
          </p>
        </div>

        <div className="lg:col-span-8 flex flex-col sm:flex-row gap-8 items-start justify-between">
          <div className="space-y-6 flex-1">
            <div className="flex flex-wrap gap-3">
              <Link href="/get?os=android-arm64" className="veil-btn-primary">
                <ArrowDownToLine size={15} />
                <span>arm64-v8a</span>
                <span className="font-mono text-[12px] opacity-65">
                  {formatBytes(releases.android.arm64Size, lang)}
                </span>
              </Link>
              <Link href="/get?os=android-universal" className="veil-btn-secondary">
                <span>Universal</span>
                <span className="font-mono text-[12px] text-[var(--fg-muted)]">
                  {formatBytes(releases.android.universalSize, lang)}
                </span>
              </Link>
              <Link href="/get?os=android-armv7" className="veil-btn-secondary">
                <span>armeabi-v7a (32-bit)</span>
              </Link>
            </div>

            <p className="text-[14px] text-[var(--fg-muted)] leading-relaxed max-w-xl">
              {lang === "ru"
                ? "arm64-v8a подходит почти для всех современных телефонов и Android TV. Для старых 32-битных устройств и ТВ-приставок берите armeabi-v7a, если не уверены — Universal. Обновления приходят прямо в приложении."
                : "arm64-v8a fits almost every modern phone, tablet, and Android TV. Pick armeabi-v7a for older 32-bit TV boxes, or Universal if unsure. In-app updates pull straight from GitHub Releases."}
            </p>

            <div className="flex flex-wrap gap-5 text-[13.5px] text-[var(--fg-muted)]">
              <a href={releases.android.htmlUrl} target="_blank" rel="noopener noreferrer" className="veil-link">
                {lang === "ru" ? "Все APK (вкл. x86_64 и F-Droid)" : "All APKs (incl. x86_64 & F-Droid)"}
              </a>
              {releases.android.checksumsUrl ? (
                <a href={releases.android.checksumsUrl} target="_blank" rel="noopener noreferrer" className="veil-link font-mono text-[12.5px]">
                  SHA256SUMS
                </a>
              ) : null}
            </div>
          </div>

          <div className="shrink-0">
            <QrCodeCanvas
              value={releases.android.arm64Url}
              size={128}
              label={lang === "ru" ? "Скачать на телефон" : "Scan on phone"}
            />
          </div>
        </div>
      </section>

      {/* IOS */}
      <section id="ios" className="border-t border-[var(--border)] pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 scroll-mt-20">
        <div className="lg:col-span-4 space-y-2">
          <div className="flex items-baseline gap-3">
            <h2 className="text-[26px] font-semibold tracking-[-0.03em]">iOS &amp; iPadOS</h2>
            <span className="font-mono text-[12.5px] text-[var(--fg-faint)]">
              {lang === "ru" ? "скоро" : "soon"}
            </span>
          </div>
          <p className="text-[14px] text-[var(--fg-muted)]">iPhone &amp; iPad · NetworkExtension</p>
        </div>

        <div className="lg:col-span-8 space-y-5">
          <p className="text-[14.5px] text-[var(--fg-muted)] leading-relaxed max-w-2xl">
            {lang === "ru"
              ? "Нативное SwiftUI-приложение с системным VPN (NEPacketTunnelProvider) уже написано и открыто в veil-ios. Для выхода в App Store нужен платный аккаунт Apple Developer ($99/год)."
              : "Our native SwiftUI client with full system VPN (NEPacketTunnelProvider) is built and open source in veil-ios. Publishing on the App Store requires a $99/yr Apple Developer account."}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/support#ios-fund" className="veil-btn-primary text-[14px]">
              {lang === "ru" ? "Помочь с публикацией в App Store" : "Help launch on the App Store"}
            </Link>
            <a
              href={PLATFORM_AVAILABILITY.ios.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="veil-btn-secondary text-[14px]"
            >
              <span>GitHub (veil-ios)</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </div>
      </section>

      {/* WINDOWS & LINUX */}
      <section id="desktop" className="border-t border-[var(--border)] pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 scroll-mt-20">
        <div className="lg:col-span-4 space-y-2">
          <div className="flex items-baseline gap-3">
            <h2 className="text-[26px] font-semibold tracking-[-0.03em]">Windows &amp; Linux</h2>
            <span className="font-mono text-[12.5px] text-[var(--fg-faint)]">
              {lang === "ru" ? "в работе" : "in progress"}
            </span>
          </div>
          <p className="text-[14px] text-[var(--fg-muted)]">WinUI 3 &amp; GTK4 + libadwaita</p>
        </div>

        <div className="lg:col-span-8 space-y-5">
          <p className="text-[14.5px] text-[var(--fg-muted)] leading-relaxed max-w-2xl">
            {lang === "ru"
              ? "Нативные клиенты на общем Rust-ядре veil-core с треем, подписками и режимами Proxy/TUN разрабатываются в veil-desktop. После первого релиза сайт начнёт автоматически предлагать установщик."
              : "Native desktop apps sharing veil-core with tray support, subscriptions, and Proxy/TUN modes are in development in veil-desktop. Once released, OS auto-detection will serve the installer automatically."}
          </p>
          <a
            href={PLATFORM_AVAILABILITY.windows.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="veil-btn-secondary text-[14px]"
          >
            <span>{lang === "ru" ? "Открыть veil-desktop на GitHub" : "Follow veil-desktop on GitHub"}</span>
            <ExternalLink size={13} />
          </a>
        </div>
      </section>
    </div>
  );
}
