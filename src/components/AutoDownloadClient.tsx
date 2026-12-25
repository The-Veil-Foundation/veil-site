"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowDownToLine, ArrowLeft, ExternalLink } from "lucide-react";
import { useSite } from "./SiteProvider";
import { QrCodeCanvas } from "./QrCodeCanvas";
import { PLATFORM_LABELS, t } from "@/lib/i18n";
import { PLATFORM_AVAILABILITY, parsePlatformOverride, type DetectedPlatform } from "@/lib/platforms";
import { formatBytes, resolveDownloadForPlatform, type ReleasesSnapshot } from "@/lib/releases";

export function AutoDownloadClient({
  releases,
  initialOverride,
}: {
  releases: ReleasesSnapshot;
  initialOverride?: string | null;
}) {
  const { lang, platform } = useSite();
  const searchParams = useSearchParams();
  const queryOverride = searchParams.get("os") || initialOverride;
  const activePlatform: DetectedPlatform =
    parsePlatformOverride(queryOverride) ?? platform;

  const resolved = resolveDownloadForPlatform(activePlatform.platformKey, releases);
  const labelInfo = PLATFORM_LABELS[activePlatform.platformKey] ?? PLATFORM_LABELS.unknown;

  const [countdown, setCountdown] = useState(2);
  const [triggered, setTriggered] = useState(false);
  const hasTriggeredRef = useRef(false);

  const triggerDownload = (url: string) => {
    const a = document.createElement("a");
    a.href = url;
    a.rel = "noopener noreferrer";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTriggered(true);
  };

  useEffect(() => {
    if (!resolved.available || !resolved.url || searchParams.get("nodl") === "1") return;
    if (hasTriggeredRef.current) return;

    const tick = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 650);

    const timer = setTimeout(() => {
      if (!hasTriggeredRef.current && resolved.url) {
        hasTriggeredRef.current = true;
        triggerDownload(resolved.url);
      }
    }, 1300);

    return () => {
      clearInterval(tick);
      clearTimeout(timer);
    };
  }, [resolved.available, resolved.url, searchParams]);

  const macSteps =
    lang === "ru"
      ? [
          { title: "Распакуйте архив", desc: "Откройте скачанный ZIP — внутри будет Veil.app." },
          { title: "Перенесите в «Программы»", desc: "Перетащите Veil.app в папку Applications, чтобы работали обновления." },
          { title: "Разрешите первый запуск", desc: "Правый клик по Veil → «Открыть» или разрешите в Системных настройках → Конфиденциальность и безопасность." },
        ]
      : [
          { title: "Unzip the archive", desc: "Double-click the downloaded ZIP to extract Veil.app." },
          { title: "Move to Applications", desc: "Drag Veil.app into /Applications so in-app updates work cleanly." },
          { title: "Allow first launch", desc: "Right-click Veil → Open, or allow it in System Settings → Privacy & Security." },
        ];

  const androidSteps =
    lang === "ru"
      ? [
          { title: "Откройте скачанный APK", desc: "Нажмите на файл в шторке уведомлений или в «Загрузках»." },
          { title: "Разрешите установку", desc: "Android один раз попросит разрешить установку приложений из браузера." },
          { title: "Добавьте подписку", desc: "Откройте Veil, нажмите «+» и вставьте ссылку на подписку или отсканируйте QR." },
        ]
      : [
          { title: "Open the downloaded APK", desc: "Tap the file in your notification shade or Downloads folder." },
          { title: "Allow browser installs", desc: "Android asks once to allow installing apps from your browser." },
          { title: "Add your subscription", desc: "Open Veil, tap +, and paste a subscription link or scan a QR code." },
        ];

  const steps = activePlatform.os === "android" ? androidSteps : macSteps;

  return (
    <div className="veil-container py-14 sm:py-20 max-w-3xl space-y-10">
      <Link
        href="/download"
        className="inline-flex items-center gap-1.5 text-[13.5px] text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
      >
        <ArrowLeft size={14} />
        <span>{lang === "ru" ? "Все платформы" : "All platforms"}</span>
      </Link>

      {resolved.available && resolved.url ? (
        <>
          <div className="space-y-5">
            <div className="font-mono text-[12.5px] text-[var(--fg-muted)]">
              {t(labelInfo.detectedBadge, lang)}
            </div>
            <h1 className="text-[30px] sm:text-[40px] font-semibold tracking-[-0.035em] leading-[1.08]">
              {triggered
                ? lang === "ru"
                  ? `Загрузка ${resolved.filename} началась`
                  : `Downloading ${resolved.filename}`
                : lang === "ru"
                  ? `Автозагрузка начнётся через ${Math.max(1, countdown)} сек…`
                  : `Starting download in ${Math.max(1, countdown)}s…`}
            </h1>
            <p className="text-[15px] text-[var(--fg-muted)]">
              {t(labelInfo.name, lang)} · {resolved.version}
              {resolved.size ? ` · ${formatBytes(resolved.size, lang)}` : ""}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={resolved.url}
                onClick={() => setTriggered(true)}
                className="veil-btn-primary"
              >
                <ArrowDownToLine size={15} />
                <span>
                  {lang === "ru"
                    ? "Не скачалось? Скачать вручную"
                    : "Didn’t start? Download manually"}
                </span>
              </a>

              {activePlatform.os === "macos" ? (
                <Link
                  href={
                    activePlatform.platformKey === "macos-arm64"
                      ? "/get?os=macos-x64"
                      : "/get?os=macos-arm64"
                  }
                  className="veil-btn-secondary"
                >
                  {activePlatform.platformKey === "macos-arm64"
                    ? "Intel (x86_64)"
                    : "Apple Silicon"}
                </Link>
              ) : activePlatform.os === "android" ? (
                <Link href="/get?os=android-universal" className="veil-btn-secondary">
                  Universal APK
                </Link>
              ) : null}
            </div>
          </div>

          <div className="border-t border-[var(--border)] pt-10 space-y-6">
            <h2 className="text-[16px] font-medium">
              {lang === "ru" ? "Установка" : "Installation"}
            </h2>
            <ol className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {steps.map((s, idx) => (
                <li key={s.title} className="space-y-2">
                  <div className="font-mono text-[12px] text-[var(--fg-faint)]">{idx + 1}.</div>
                  <div className="font-medium text-[15px]">{s.title}</div>
                  <p className="text-[13.5px] text-[var(--fg-muted)] leading-relaxed">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </>
      ) : activePlatform.os === "ios" ? (
        <div className="space-y-6">
          <div className="font-mono text-[12.5px] text-[var(--fg-muted)]">
            {t(labelInfo.detectedBadge, lang)}
          </div>
          <h1 className="text-[30px] sm:text-[40px] font-semibold tracking-[-0.035em] leading-[1.08]">
            {lang === "ru"
              ? "Veil для iOS готов — ждём выход в App Store."
              : "Veil for iOS is built — awaiting App Store launch."}
          </h1>
          <p className="text-[15.5px] text-[var(--fg-muted)] leading-relaxed max-w-2xl">
            {lang === "ru"
              ? "Мы определили iPhone или iPad. Приложение уже написано на NetworkExtension, но Apple требует платный аккаунт разработчика ($99/год) для публикации VPN. Как только Veil появится в App Store, ссылка /get сразу перенаправит на установку."
              : "We detected an iPhone or iPad. The app is built on Apple NetworkExtension, and needs a $99/yr Apple Developer account to publish on the App Store. Once live, /get will route directly to the App Store."}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link href="/support#ios-fund" className="veil-btn-primary">
              {lang === "ru" ? "Помочь оплатить Apple Developer" : "Help fund Apple Developer account"}
            </Link>
            <a
              href={PLATFORM_AVAILABILITY.ios.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="veil-btn-secondary"
            >
              <span>{lang === "ru" ? "Собрать через Xcode" : "Build in Xcode"}</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="font-mono text-[12.5px] text-[var(--fg-muted)]">
              {t(labelInfo.detectedBadge, lang)}
            </div>
            <h1 className="text-[30px] sm:text-[40px] font-semibold tracking-[-0.035em] leading-[1.08]">
              {activePlatform.os === "windows"
                ? lang === "ru"
                  ? "Сборка для Windows в разработке."
                  : "Veil for Windows is in development."
                : activePlatform.os === "linux"
                  ? lang === "ru"
                    ? "Сборка для Linux в разработке."
                    : "Veil for Linux is in development."
                  : lang === "ru"
                    ? "Выберите платформу для загрузки."
                    : "Choose your platform."}
            </h1>
            <p className="text-[15.5px] text-[var(--fg-muted)] leading-relaxed max-w-2xl">
              {lang === "ru"
                ? "Нативные десктопные клиенты (WinUI 3 для Windows и GTK4 для Linux) разрабатываются в veil-desktop на общем Rust-ядре veil-core. Прямо сейчас Veil доступен для macOS и Android."
                : "Native desktop apps (WinUI 3 for Windows and GTK4 for Linux) are being built in veil-desktop on veil-core. Veil is available right now for macOS and Android."}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={PLATFORM_AVAILABILITY.windows.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="veil-btn-primary"
              >
                <span>{lang === "ru" ? "Следить за veil-desktop" : "Follow veil-desktop"}</span>
                <ExternalLink size={13} />
              </a>
              <Link href="/get?os=macos-arm64" className="veil-btn-secondary">
                macOS
              </Link>
              <Link href="/get?os=android-arm64" className="veil-btn-secondary">
                Android APK
              </Link>
            </div>
          </div>

          <div className="border-t border-[var(--border)] pt-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <QrCodeCanvas value={releases.android.arm64Url} size={118} />
            <div className="space-y-1.5 max-w-sm">
              <div className="font-medium text-[15px]">
                {lang === "ru"
                  ? `Установить на Android (${releases.android.tag})`
                  : `Install on Android (${releases.android.tag})`}
              </div>
              <p className="text-[13.5px] text-[var(--fg-muted)] leading-relaxed">
                {lang === "ru"
                  ? "Наведите камеру телефона на QR-код, чтобы сразу скачать arm64-v8a APK."
                  : "Point your phone camera at the QR code to download the arm64-v8a APK directly."}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
