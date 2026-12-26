"use client";

import React, { useEffect, useState } from "react";
import { useSite } from "./SiteProvider";
import { StageImage } from "./DeviceMockup";

type StageDevice = "macos" | "android" | "ios";

export function AppShowcaseStage() {
  const { lang, theme, platform } = useSite();
  const [device, setDevice] = useState<StageDevice>("macos");

  useEffect(() => {
    if (platform.os === "android") setDevice("android");
    else if (platform.os === "ios") setDevice("ios");
    else setDevice("macos");
  }, [platform.os]);

  const macSrc = lang === "ru" ? "/images/banner-macos-ru.webp" : "/images/banner-macos-en.webp";
  const androidSrc = lang === "ru" ? "/images/banner-android-ru.webp" : "/images/banner-android-en.webp";
  const iosSrc = lang === "ru" ? "/images/banner-ios-ru.webp" : "/images/banner-ios-en.webp";

  useEffect(() => {
    for (const url of [macSrc, androidSrc, iosSrc]) {
      const img = new window.Image();
      img.src = url;
    }
  }, [macSrc, androidSrc, iosSrc]);

  const currentSrc =
    device === "macos" ? macSrc : device === "android" ? androidSrc : iosSrc;

  const currentAlt =
    device === "macos"
      ? lang === "ru"
        ? "Veil для macOS"
        : "Veil for macOS"
      : device === "android"
        ? lang === "ru"
          ? "Veil для Android"
          : "Veil for Android"
        : lang === "ru"
          ? "Veil для iOS"
          : "Veil for iOS";

  const tabs: { id: StageDevice; label: string }[] = [
    { id: "macos", label: "macOS" },
    { id: "android", label: "Android" },
    { id: "ios", label: lang === "ru" ? "iOS (скоро)" : "iOS (soon)" },
  ];

  return (
    <div className="space-y-6">
      <div className="w-full max-w-[1040px] mx-auto">
        <div
          className="rounded-[22px] sm:rounded-[28px] overflow-hidden"
          style={{
            boxShadow:
              theme === "light"
                ? "0 28px 64px -20px rgba(10, 14, 28, 0.24), 0 8px 20px -8px rgba(10, 14, 28, 0.12)"
                : "0 32px 80px -20px rgba(0, 0, 0, 0.8)",
          }}
        >
          <StageImage
            src={currentSrc}
            alt={currentAlt}
            theme="dark"
            aspectClass="aspect-[2400/980]"
            surfaceClass="bg-[#0b0d14]"
            imgClass="w-full h-full object-cover block"
          />
        </div>
      </div>

      {/* Minimal switcher below */}
      <div
        className="flex items-center justify-center gap-6 text-[13.5px]"
        role="tablist"
        aria-label="Platform preview"
      >
        {tabs.map((tab) => {
          const active = device === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setDevice(tab.id)}
              className={`pb-1.5 border-b transition-colors cursor-pointer ${
                active
                  ? "border-[var(--fg)] text-[var(--fg)] font-medium"
                  : "border-transparent text-[var(--fg-faint)] hover:text-[var(--fg-muted)]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
