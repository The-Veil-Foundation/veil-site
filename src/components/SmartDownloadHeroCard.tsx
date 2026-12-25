"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowDownToLine, QrCode, X } from "lucide-react";
import { useSite } from "./SiteProvider";
import { QrCodeCanvas } from "./QrCodeCanvas";
import { PLATFORM_LABELS, t } from "@/lib/i18n";
import { PLATFORM_AVAILABILITY } from "@/lib/platforms";
import { formatBytes, resolveDownloadForPlatform, type ReleasesSnapshot } from "@/lib/releases";

export function SmartDownloadHeroCard({ releases }: { releases: ReleasesSnapshot }) {
  const { lang, platform } = useSite();
  const [showAndroidQr, setShowAndroidQr] = useState(false);

  const labelInfo = PLATFORM_LABELS[platform.platformKey] ?? PLATFORM_LABELS.unknown;
  const resolved = resolveDownloadForPlatform(platform.platformKey, releases);

  const isMac = platform.os === "macos";
  const isAndroid = platform.os === "android";
  const isIos = platform.os === "ios";
  const isDesktopWip = platform.os === "windows" || platform.os === "linux";

  return (
    <div className="flex flex-col items-center text-center space-y-4">
      {resolved.available && resolved.url ? (
        <>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href={`/get?os=${platform.platformKey}`}
              className="veil-btn-primary px-6 py-3 text-[15px]"
            >
              <ArrowDownToLine size={16} />
              <span>{t(labelInfo.cta, lang)}</span>
            </Link>

            {isMac ? (
              <Link
                href={
                  platform.platformKey === "macos-arm64"
                    ? "/get?os=macos-x64"
                    : "/get?os=macos-arm64"
                }
                className="veil-btn-secondary py-2.5"
              >
                {platform.platformKey === "macos-arm64" ? "Intel (x86_64)" : "Apple Silicon"}
              </Link>
            ) : isAndroid ? (
              <Link href="/get?os=android-universal" className="veil-btn-secondary py-2.5">
                Universal APK
              </Link>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[13px] text-[var(--fg-muted)]">
            <span className="font-mono text-[12.5px]">
              {t(labelInfo.short, lang)} · {resolved.version}
              {resolved.size ? ` · ${formatBytes(resolved.size, lang)}` : ""}
            </span>
            <span className="text-[var(--fg-faint)]">/</span>
            <Link href="/download" className="veil-link text-[var(--fg-muted)] hover:text-[var(--fg)]">
              {lang === "ru" ? "Все платформы" : "All platforms"}
            </Link>
            {isMac ? (
              <>
                <span className="text-[var(--fg-faint)]">/</span>
                <button
                  type="button"
                  onClick={() => setShowAndroidQr((v) => !v)}
                  className="inline-flex items-center gap-1 veil-link text-[var(--fg-muted)] hover:text-[var(--fg)] cursor-pointer"
                >
                  <QrCode size={12} />
                  <span>Android QR</span>
                </button>
              </>
            ) : null}
          </div>
        </>
      ) : isIos ? (
        <div className="space-y-4 max-w-lg">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/support#ios-fund" className="veil-btn-primary px-6 py-3 text-[15px]">
              {lang === "ru" ? "Поддержать релиз в App Store" : "Help launch on the App Store"}
            </Link>
            <a
              href={PLATFORM_AVAILABILITY.ios.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="veil-btn-secondary py-2.5"
            >
              {lang === "ru" ? "Собрать в Xcode" : "Build in Xcode"}
            </a>
          </div>
          <p className="text-[13.5px] text-[var(--fg-muted)] leading-relaxed">
            {lang === "ru"
              ? "Определён iPhone / iPad. Приложение уже готово — для выхода в App Store нужен аккаунт Apple Developer ($99/год). "
              : "iPhone / iPad detected. The iOS app is ready and awaits a $99/yr Apple Developer account for the App Store. "}
            <Link href="/download" className="veil-link">
              {lang === "ru" ? "Скачать для Mac или Android" : "Get for Mac or Android"}
            </Link>
          </p>
        </div>
      ) : isDesktopWip ? (
        <div className="space-y-4 max-w-xl">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={PLATFORM_AVAILABILITY.windows.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="veil-btn-primary px-6 py-3 text-[15px]"
            >
              {platform.os === "windows"
                ? lang === "ru"
                  ? "Windows — следить за veil-desktop"
                  : "Windows — follow veil-desktop"
                : lang === "ru"
                  ? "Linux — следить за veil-desktop"
                  : "Linux — follow veil-desktop"}
            </a>
            <button
              type="button"
              onClick={() => setShowAndroidQr((v) => !v)}
              className="veil-btn-secondary py-2.5"
            >
              <QrCode size={14} />
              <span>{lang === "ru" ? "Скачать на Android" : "Get Android APK"}</span>
            </button>
          </div>
          <p className="text-[13.5px] text-[var(--fg-muted)] leading-relaxed">
            {platform.os === "windows"
              ? lang === "ru"
                ? "Определена Windows. Нативный клиент WinUI 3 на ядре veil-core сейчас в разработке. "
                : "Windows detected. A native WinUI 3 client powered by veil-core is in development. "
              : lang === "ru"
                ? "Определён Linux. Нативный клиент GTK4 + libadwaita сейчас в разработке. "
                : "Linux detected. A native GTK4 + libadwaita client is in development. "}
            <Link href="/download" className="veil-link">
              {lang === "ru" ? "Посмотреть все платформы" : "View all platforms"}
            </Link>
          </p>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/get?os=macos-arm64" className="veil-btn-primary px-6 py-3 text-[15px]">
            <ArrowDownToLine size={16} />
            <span>{lang === "ru" ? "Скачать для Mac" : "Download for Mac"}</span>
          </Link>
          <Link href="/get?os=android-arm64" className="veil-btn-secondary py-2.5">
            {lang === "ru" ? "Скачать для Android" : "Download for Android"}
          </Link>
        </div>
      )}

      {showAndroidQr ? (
        <div className="veil-panel rounded-2xl p-4 mt-2 inline-flex flex-col sm:flex-row items-center gap-4 text-left relative">
          <button
            type="button"
            onClick={() => setShowAndroidQr(false)}
            className="absolute top-3 right-3 text-[var(--fg-faint)] hover:text-[var(--fg)] cursor-pointer"
            aria-label="Close QR"
          >
            <X size={15} />
          </button>
          <QrCodeCanvas value={releases.android.arm64Url} size={124} />
          <div className="space-y-1.5 max-w-[230px] pr-4">
            <div className="text-[14px] font-medium">Android {releases.android.tag}</div>
            <p className="text-[12.5px] text-[var(--fg-muted)] leading-relaxed">
              {lang === "ru"
                ? "Наведите камеру телефона, чтобы сразу скачать arm64-v8a APK с GitHub."
                : "Scan with your phone camera to download the arm64-v8a APK directly."}
            </p>
            <a href={releases.android.arm64Url} className="veil-link text-[12.5px]">
              {lang === "ru" ? "Скачать APK здесь" : "Download APK file"}
            </a>
          </div>
        </div>
      ) : null}
    </div>
  );
}
