"use client";

import React, { useEffect, useState } from "react";
import { useSite } from "./SiteProvider";
import { IPhone17Mockup, PixelMockup, StageImage } from "./DeviceMockup";

type StageDevice = "macos" | "android" | "ios";

export function AppShowcaseStage() {
  const { lang, theme, platform } = useSite();
  const [device, setDevice] = useState<StageDevice>("macos");

  useEffect(() => {
    if (platform.os === "android") setDevice("android");
    else if (platform.os === "ios") setDevice("ios");
    else setDevice("macos");
  }, [platform.os]);

  const macSrc =
    theme === "light"
      ? lang === "ru"
        ? "/images/macos-light-ru.png"
        : "/images/macos-light-en.png"
      : lang === "ru"
        ? "/images/macos-ru.png"
        : "/images/macos-en.png";
  const androidSrc =
    theme === "light"
      ? lang === "ru"
        ? "/images/android-light.png"
        : "/images/android-light-en.png"
      : lang === "ru"
        ? "/images/android-dark.png"
        : "/images/android-dark-en.png";
  const iosSrc =
    theme === "light"
      ? lang === "ru"
        ? "/images/ios-light-ru.webp"
        : "/images/ios-light-en.webp"
      : lang === "ru"
        ? "/images/ios-ru.webp"
        : "/images/ios-en.webp";

  useEffect(() => {
    for (const url of [macSrc, androidSrc, iosSrc]) {
      const img = new window.Image();
      img.src = url;
    }
  }, [macSrc, androidSrc, iosSrc]);

  const tabs: { id: StageDevice; label: string }[] = [
    { id: "macos", label: "macOS" },
    { id: "android", label: "Android" },
    { id: "ios", label: lang === "ru" ? "iOS (скоро)" : "iOS (soon)" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-center min-h-[380px] sm:min-h-[560px]">
        {device === "macos" ? (
          <div className="w-full max-w-[900px] mx-auto">
            <StageImage
              src={macSrc}
              alt={lang === "ru" ? "Окно Veil на macOS" : "Veil macOS app window"}
              theme={theme}
              aspectClass="aspect-[1954/1468]"
              surfaceClass="bg-transparent"
              imgClass="w-full h-full object-contain block mx-auto"
            />
          </div>
        ) : device === "android" ? (
          <div className="py-2 flex justify-center">
            <PixelMockup
              src={androidSrc}
              theme={theme}
              alt={
                lang === "ru"
                  ? "Veil для Android на Google Pixel"
                  : "Veil for Android on Google Pixel"
              }
            />
          </div>
        ) : (
          <div className="py-2 flex justify-center">
            <IPhone17Mockup
              src={iosSrc}
              theme={theme}
              alt={
                lang === "ru"
                  ? "Veil для iOS на iPhone 17"
                  : "Veil for iOS on iPhone 17"
              }
            />
          </div>
        )}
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
