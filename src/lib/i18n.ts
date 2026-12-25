export type Lang = "en" | "ru";

export interface BiText {
  en: string;
  ru: string;
}

export function t(text: BiText, lang: Lang): string {
  return lang === "ru" ? text.ru : text.en;
}

export const NAV_ITEMS = [
  { href: "/", label: { en: "Overview", ru: "Обзор" } },
  { href: "/download", label: { en: "Download", ru: "Скачать" } },
  { href: "/protocols", label: { en: "Core & Tools", ru: "Ядро и инструменты" } },
  { href: "/releases", label: { en: "Releases", ru: "Релизы" } },
  { href: "/support", label: { en: "Support", ru: "Поддержка" } },
] as const;

export const PLATFORM_LABELS: Record<
  "macos-arm64" | "macos-x64" | "android-arm64" | "android-armv7" | "android-x86_64" | "android-universal" | "ios" | "windows" | "linux" | "unknown",
  {
    name: BiText;
    short: BiText;
    detectedBadge: BiText;
    cta: BiText;
    subtitle: BiText;
  }
> = {
  "macos-arm64": {
    name: { en: "macOS (Apple Silicon)", ru: "macOS (Apple Silicon)" },
    short: { en: "Mac · Apple Silicon", ru: "Mac · Apple Silicon" },
    detectedBadge: { en: "macOS · Apple Silicon detected", ru: "Определена macOS · Apple Silicon" },
    cta: { en: "Download for Mac", ru: "Скачать для Mac" },
    subtitle: {
      en: "Universal SwiftUI app with native veil-core for M1–M6 Macs.",
      ru: "Нативное SwiftUI-приложение с Rust-ядром veil-core для Mac M1–M6.",
    },
  },
  "macos-x64": {
    name: { en: "macOS (Intel)", ru: "macOS (Intel)" },
    short: { en: "Mac · Intel", ru: "Mac · Intel" },
    detectedBadge: { en: "macOS · Intel (x86_64) detected", ru: "Определена macOS · Intel (x86_64)" },
    cta: { en: "Download for Intel Mac", ru: "Скачать для Mac (Intel)" },
    subtitle: {
      en: "Native macOS build compiled for Intel x86_64 Macs running macOS 14+.",
      ru: "Нативная сборка для Mac на процессорах Intel x86_64 с macOS 14+.",
    },
  },
  "android-arm64": {
    name: { en: "Android (arm64-v8a)", ru: "Android (arm64-v8a)" },
    short: { en: "Android · arm64", ru: "Android · arm64" },
    detectedBadge: { en: "Android (64-bit) detected", ru: "Определён Android (64-bit)" },
    cta: { en: "Download APK for Android", ru: "Скачать APK для Android" },
    subtitle: {
      en: "Lightweight 64-bit APK for modern Android phones, tablets, and Android TV.",
      ru: "Компактный 64-битный APK для современных смартфонов, планшетов и Android TV.",
    },
  },
  "android-armv7": {
    name: { en: "Android (armeabi-v7a)", ru: "Android (armeabi-v7a)" },
    short: { en: "Android · 32-bit", ru: "Android · 32-bit" },
    detectedBadge: { en: "Android (32-bit ARM) detected", ru: "Определён Android (32-bit ARM)" },
    cta: { en: "Download 32-bit APK", ru: "Скачать APK (32-bit)" },
    subtitle: {
      en: "Built for 32-bit Android phones and older Android TV boxes.",
      ru: "Сборка для 32-битных Android-смартфонов и ТВ-приставок.",
    },
  },
  "android-x86_64": {
    name: { en: "Android (x86_64)", ru: "Android (x86_64)" },
    short: { en: "Android · x86_64", ru: "Android · x86_64" },
    detectedBadge: { en: "Android (x86_64) detected", ru: "Определён Android (x86_64)" },
    cta: { en: "Download x86_64 APK", ru: "Скачать APK (x86_64)" },
    subtitle: {
      en: "For x86_64 Android devices, Chromebooks, and emulators.",
      ru: "Для x86_64 устройств на Android, Chromebook и эмуляторов.",
    },
  },
  "android-universal": {
    name: { en: "Android (Universal)", ru: "Android (Universal)" },
    short: { en: "Android · Universal", ru: "Android · Universal" },
    detectedBadge: { en: "Android detected", ru: "Определён Android" },
    cta: { en: "Download Universal APK", ru: "Скачать Universal APK" },
    subtitle: {
      en: "All-in-one APK containing arm64, armeabi-v7a, and x86_64 binaries.",
      ru: "Универсальный APK со всеми архитектурами внутри.",
    },
  },
  ios: {
    name: { en: "iOS & iPadOS", ru: "iOS и iPadOS" },
    short: { en: "iPhone & iPad", ru: "iPhone и iPad" },
    detectedBadge: { en: "iPhone / iPad detected", ru: "Определён iPhone / iPad" },
    cta: { en: "iOS app — coming to App Store", ru: "Версия для iOS — скоро в App Store" },
    subtitle: {
      en: "The iOS client is built and ready. Publishing on the App Store requires a $99/yr Apple Developer account.",
      ru: "Клиент для iPhone и iPad уже готов. Для публикации в App Store нужен аккаунт разработчика Apple ($99/год).",
    },
  },
  windows: {
    name: { en: "Windows", ru: "Windows" },
    short: { en: "Windows", ru: "Windows" },
    detectedBadge: { en: "Windows detected", ru: "Определена Windows" },
    cta: { en: "Windows client in development", ru: "Версия для Windows в разработке" },
    subtitle: {
      en: "A native WinUI 3 + veil-core client is being built in veil-desktop. Meanwhile, grab Veil for your Mac or Android.",
      ru: "Нативный клиент на WinUI 3 + veil-core сейчас в активной разработке. Пока можно скачать Veil на Mac или Android.",
    },
  },
  linux: {
    name: { en: "Linux", ru: "Linux" },
    short: { en: "Linux", ru: "Linux" },
    detectedBadge: { en: "Linux detected", ru: "Определён Linux" },
    cta: { en: "Linux client in development", ru: "Версия для Linux в разработке" },
    subtitle: {
      en: "A native GTK4 + libadwaita client powered by veil-core is in development in veil-desktop.",
      ru: "Нативный клиент на GTK4 + libadwaita на ядре veil-core сейчас в разработке в репозитории veil-desktop.",
    },
  },
  unknown: {
    name: { en: "Choose your platform", ru: "Выберите платформу" },
    short: { en: "All platforms", ru: "Все платформы" },
    detectedBadge: { en: "macOS & Android available", ru: "Доступно для macOS и Android" },
    cta: { en: "Download Veil", ru: "Скачать Veil" },
    subtitle: {
      en: "Pick your operating system below to get the latest signed release.",
      ru: "Выберите вашу операционную систему, чтобы скачать актуальную сборку.",
    },
  },
};
