export type OSFamily = "macos" | "android" | "ios" | "windows" | "linux" | "unknown";

export type PlatformKey =
  | "macos-arm64"
  | "macos-x64"
  | "android-arm64"
  | "android-armv7"
  | "android-x86_64"
  | "android-universal"
  | "ios"
  | "windows"
  | "linux"
  | "unknown";

export type PlatformStatus = "available" | "coming_soon" | "in_development";

export interface DetectedPlatform {
  os: OSFamily;
  arch: "arm64" | "x64" | "armv7" | "unknown";
  platformKey: PlatformKey;
  confidence: "high" | "medium" | "low";
  isMobile: boolean;
  isTV: boolean;
  override?: boolean;
}

/**
 * Central platform availability switch.
 *
 * When Veil for iOS launches on App Store / TestFlight, set `status: "available"`
 * and fill in `appStoreUrl` (or `testFlightUrl`) — every smart download CTA,
 * `/get` auto-download page, and `/api/download` redirect updates automatically.
 */
export const PLATFORM_AVAILABILITY = {
  macos: {
    status: "available" as PlatformStatus,
    repoUrl: "https://github.com/The-Veil-Foundation/veil-macos",
    minOs: { en: "macOS 14 Sonoma+", ru: "macOS 14 Sonoma и новее" },
  },
  android: {
    status: "available" as PlatformStatus,
    repoUrl: "https://github.com/The-Veil-Foundation/veil-android",
    minOs: { en: "Android 7.0+ & Android TV", ru: "Android 7.0+ и Android TV" },
  },
  ios: {
    status: "coming_soon" as PlatformStatus,
    appStoreUrl: null as string | null,
    testFlightUrl: null as string | null,
    repoUrl: "https://github.com/The-Veil-Foundation/veil-ios",
    minOs: { en: "iOS 17+ / iPadOS 17+", ru: "iOS 17+ / iPadOS 17+" },
  },
  windows: {
    status: "in_development" as PlatformStatus,
    repoUrl: "https://github.com/The-Veil-Foundation/veil-desktop",
    minOs: { en: "Windows 10 / 11 (WinUI 3)", ru: "Windows 10 / 11 (WinUI 3)" },
  },
  linux: {
    status: "in_development" as PlatformStatus,
    repoUrl: "https://github.com/The-Veil-Foundation/veil-desktop",
    minOs: { en: "Linux (GTK4 + libadwaita)", ru: "Linux (GTK4 + libadwaita)" },
  },
} as const;

export function parsePlatformOverride(value?: string | null): DetectedPlatform | null {
  if (!value) return null;
  const v = value.toLowerCase().trim();
  const map: Record<string, DetectedPlatform> = {
    "macos-arm64": { os: "macos", arch: "arm64", platformKey: "macos-arm64", confidence: "high", isMobile: false, isTV: false, override: true },
    "macos-arm": { os: "macos", arch: "arm64", platformKey: "macos-arm64", confidence: "high", isMobile: false, isTV: false, override: true },
    "mac-arm": { os: "macos", arch: "arm64", platformKey: "macos-arm64", confidence: "high", isMobile: false, isTV: false, override: true },
    "macos-x64": { os: "macos", arch: "x64", platformKey: "macos-x64", confidence: "high", isMobile: false, isTV: false, override: true },
    "macos-intel": { os: "macos", arch: "x64", platformKey: "macos-x64", confidence: "high", isMobile: false, isTV: false, override: true },
    "mac-intel": { os: "macos", arch: "x64", platformKey: "macos-x64", confidence: "high", isMobile: false, isTV: false, override: true },
    "android": { os: "android", arch: "arm64", platformKey: "android-arm64", confidence: "high", isMobile: true, isTV: false, override: true },
    "android-arm64": { os: "android", arch: "arm64", platformKey: "android-arm64", confidence: "high", isMobile: true, isTV: false, override: true },
    "android-armv7": { os: "android", arch: "armv7", platformKey: "android-armv7", confidence: "high", isMobile: true, isTV: false, override: true },
    "android-universal": { os: "android", arch: "unknown", platformKey: "android-universal", confidence: "high", isMobile: true, isTV: false, override: true },
    "ios": { os: "ios", arch: "arm64", platformKey: "ios", confidence: "high", isMobile: true, isTV: false, override: true },
    "iphone": { os: "ios", arch: "arm64", platformKey: "ios", confidence: "high", isMobile: true, isTV: false, override: true },
    "ipad": { os: "ios", arch: "arm64", platformKey: "ios", confidence: "high", isMobile: true, isTV: false, override: true },
    "windows": { os: "windows", arch: "x64", platformKey: "windows", confidence: "high", isMobile: false, isTV: false, override: true },
    "win": { os: "windows", arch: "x64", platformKey: "windows", confidence: "high", isMobile: false, isTV: false, override: true },
    "linux": { os: "linux", arch: "x64", platformKey: "linux", confidence: "high", isMobile: false, isTV: false, override: true },
  };
  return map[v] ?? null;
}

function cleanHint(val?: string | null): string {
  return (val ?? "").replace(/^"|"$/g, "").trim().toLowerCase();
}

export function detectPlatformFromHeaders(opts: {
  userAgent?: string | null;
  chPlatform?: string | null;
  chArch?: string | null;
  chMobile?: string | null;
}): DetectedPlatform {
  const ua = (opts.userAgent ?? "").toLowerCase();
  const chPlatform = cleanHint(opts.chPlatform);
  const chArch = cleanHint(opts.chArch);
  const isTV = /android tv|googletv|aftb|aftt|aftm|afts|bravia|shield|mibox|smarttv/.test(ua);

  // 1. iOS / iPadOS (check before macOS because iOS UA includes "like Mac OS X")
  if (
    chPlatform === "ios" ||
    /iphone|ipad|ipod/.test(ua) ||
    (/macintosh/.test(ua) && /mobile/.test(ua))
  ) {
    return {
      os: "ios",
      arch: "arm64",
      platformKey: "ios",
      confidence: "high",
      isMobile: true,
      isTV: false,
    };
  }

  // 2. Android (check before Linux because Android UA contains "Linux")
  if (chPlatform === "android" || /android/.test(ua)) {
    let arch: DetectedPlatform["arch"] = "arm64";
    let platformKey: PlatformKey = "android-arm64";
    if (chArch === "x86" || /x86_64|x86;/.test(ua)) {
      arch = "x64";
      platformKey = "android-x86_64";
    } else if (/armeabi|armv7|arm;/.test(ua) && !/aarch64|arm64/.test(ua)) {
      arch = "armv7";
      platformKey = "android-armv7";
    }
    return {
      os: "android",
      arch,
      platformKey,
      confidence: chArch ? "high" : "medium",
      isMobile: !isTV,
      isTV,
    };
  }

  // 3. macOS
  if (chPlatform === "macos" || /macintosh|mac os x/.test(ua)) {
    // Note: Safari & Chrome UA strings freeze "Intel Mac OS X" even on Apple Silicon.
    // Only trust Sec-CH-UA-Arch when explicitly present; default to Apple Silicon
    // (majority of macOS 14+ machines) with medium confidence until client refines it.
    if (chArch === "arm" || chArch === "arm64") {
      return {
        os: "macos",
        arch: "arm64",
        platformKey: "macos-arm64",
        confidence: "high",
        isMobile: false,
        isTV: false,
      };
    }
    if (chArch === "x86" || chArch === "x86_64") {
      return {
        os: "macos",
        arch: "x64",
        platformKey: "macos-x64",
        confidence: "high",
        isMobile: false,
        isTV: false,
      };
    }
    return {
      os: "macos",
      arch: "arm64",
      platformKey: "macos-arm64",
      confidence: "medium",
      isMobile: false,
      isTV: false,
    };
  }

  // 4. Windows
  if (chPlatform === "windows" || /windows|win32|win64|wow64/.test(ua)) {
    const arch = chArch === "arm" || /arm64/.test(ua) ? "arm64" : "x64";
    return {
      os: "windows",
      arch,
      platformKey: "windows",
      confidence: "high",
      isMobile: false,
      isTV: false,
    };
  }

  // 5. Linux / ChromeOS
  if (chPlatform === "linux" || chPlatform === "chromeos" || /linux|x11|ubuntu|fedora|arch|cros/.test(ua)) {
    const arch = chArch === "arm" || /aarch64|arm64/.test(ua) ? "arm64" : "x64";
    return {
      os: "linux",
      arch,
      platformKey: "linux",
      confidence: "high",
      isMobile: false,
      isTV: false,
    };
  }

  return {
    os: "unknown",
    arch: "unknown",
    platformKey: "unknown",
    confidence: "low",
    isMobile: opts.chMobile === "?1",
    isTV: false,
  };
}

interface NavigatorUAData {
  platform?: string;
  mobile?: boolean;
  getHighEntropyValues?: (hints: string[]) => Promise<{
    architecture?: string;
    bitness?: string;
    platform?: string;
  }>;
}

/**
 * Refines server-detected OS/architecture in the browser:
 * - Distinguishes iPadOS masquerading as MacIntel via touch points
 * - Reads Chromium UA-CH high-entropy architecture hints
 * - Uses WebGL GPU renderer on macOS Safari/Firefox to detect Apple Silicon vs Intel
 */
export async function refinePlatformOnClient(initial: DetectedPlatform): Promise<DetectedPlatform> {
  if (typeof window === "undefined" || initial.override) return initial;

  const nav = navigator as Navigator & { userAgentData?: NavigatorUAData };

  // Detect iPadOS 13+ reporting as Macintosh
  if (
    initial.os === "macos" &&
    navigator.platform === "MacIntel" &&
    typeof navigator.maxTouchPoints === "number" &&
    navigator.maxTouchPoints > 1
  ) {
    return {
      os: "ios",
      arch: "arm64",
      platformKey: "ios",
      confidence: "high",
      isMobile: true,
      isTV: false,
    };
  }

  // Chromium High-Entropy Client Hints (accurate on Chrome/Edge/Arc/Brave/Opera)
  if (nav.userAgentData?.getHighEntropyValues) {
    try {
      const hints = await nav.userAgentData.getHighEntropyValues([
        "architecture",
        "bitness",
        "platform",
      ]);
      const plat = (hints.platform ?? "").toLowerCase();
      const arch = (hints.architecture ?? "").toLowerCase();
      const bitness = hints.bitness ?? "";

      if (plat === "macos") {
        if (arch === "arm") {
          return { os: "macos", arch: "arm64", platformKey: "macos-arm64", confidence: "high", isMobile: false, isTV: false };
        }
        if (arch === "x86") {
          return { os: "macos", arch: "x64", platformKey: "macos-x64", confidence: "high", isMobile: false, isTV: false };
        }
      }
      if (plat === "android") {
        if (arch === "x86") {
          return { ...initial, os: "android", arch: "x64", platformKey: "android-x86_64", confidence: "high" };
        }
        if (arch === "arm" && bitness === "32") {
          return { ...initial, os: "android", arch: "armv7", platformKey: "android-armv7", confidence: "high" };
        }
        if (arch === "arm") {
          return { ...initial, os: "android", arch: "arm64", platformKey: "android-arm64", confidence: "high" };
        }
      }
    } catch {
      // Ignore permission/sandbox errors
    }
  }

  // WebGL GPU heuristic for macOS Safari / Firefox
  if (initial.os === "macos" && initial.confidence !== "high") {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (gl && "getParameter" in gl) {
        const webgl = gl as WebGLRenderingContext;
        const dbg = webgl.getExtension("WEBGL_debug_renderer_info");
        const renderer = dbg
          ? String(webgl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) ?? "")
          : String(webgl.getParameter(webgl.RENDERER) ?? "");
        const lower = renderer.toLowerCase();
        if (/apple m\d|apple gpu/.test(lower)) {
          return { os: "macos", arch: "arm64", platformKey: "macos-arm64", confidence: "high", isMobile: false, isTV: false };
        }
        if (/intel|amd|radeon|nvidia/.test(lower)) {
          return { os: "macos", arch: "x64", platformKey: "macos-x64", confidence: "high", isMobile: false, isTV: false };
        }
      }
    } catch {
      // Ignore WebGL unavailability
    }
  }

  return initial;
}

export function getPlatformStatus(os: OSFamily): PlatformStatus {
  if (os === "macos") return PLATFORM_AVAILABILITY.macos.status;
  if (os === "android") return PLATFORM_AVAILABILITY.android.status;
  if (os === "ios") return PLATFORM_AVAILABILITY.ios.status;
  if (os === "windows") return PLATFORM_AVAILABILITY.windows.status;
  if (os === "linux") return PLATFORM_AVAILABILITY.linux.status;
  return "available";
}
