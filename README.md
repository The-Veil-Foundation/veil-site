# veil-site

The website for [Veil](https://veil.faustyu.xyz) — built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, designed for **Vercel**.

## Highlights

- **Smart OS & CPU Architecture Detection** — combines server-side `User-Agent` + Client Hints (`Sec-CH-UA-Platform`, `Sec-CH-UA-Arch`) with client-side high-entropy UA-CH, iPadOS touch detection, and WebGL GPU detection (Apple Silicon vs Intel).
- **Auto-Download Flow (`/get` & `/api/download`)** — detects macOS (Apple Silicon / Intel) and Android (arm64 / armv7 / x86_64) and triggers the right download automatically with tailored install steps; shows clear, helpful status screens for iOS (coming soon to App Store) and Windows/Linux (`veil-desktop` in development).
- **Future-ready Platform Switch** — update `PLATFORM_AVAILABILITY.ios` in `src/lib/platforms.ts` to enable App Store / TestFlight downloads site-wide in one line.
- **Live GitHub Releases Feed (`/api/releases` & `/releases`)** — server-cached (5 min ISR) latest releases and changelog across `veil-macos`, `veil-android`, and `veil-core`.
- **Interactive Tools (`/protocols`)** — live routing rule tester (Bypass Russia / China / LAN / Global) and 100% client-side `veil://add/` deep-link & QR builder.
- **Bilingual Self-Hosted Typography** — EN / RU (`Unbounded` display + `Noto Serif` body + `IBM Plex Mono` bundled locally), dark/light theme, and cookie-less Vercel Web Analytics.

## Local Development

```bash
bun install
bun dev
```

## Production Build & Deploy on Vercel

```bash
bun run typecheck
bun run build
vercel --prod
```

Optional environment variable on Vercel: `GITHUB_TOKEN` (increases GitHub Releases API rate limits).

## App Repositories

- [veil-macos](https://github.com/The-Veil-Foundation/veil-macos)
- [veil-android](https://github.com/The-Veil-Foundation/veil-android)
- [veil-ios](https://github.com/The-Veil-Foundation/veil-ios)
- [veil-desktop](https://github.com/The-Veil-Foundation/veil-desktop)
- [veil-core](https://github.com/The-Veil-Foundation/veil-core)

## License

Copyright (C) 2026 The Veil Foundation.

This website is licensed under **GNU Affero General Public License v3.0 or later (`AGPL-3.0-or-later`)** — see [LICENSE](LICENSE).
Veil client applications and `veil-core` are licensed under **GNU General Public License v3.0 or later (`GPL-3.0-or-later`)**.
Brand and logo usage is governed by [TRADEMARKS.md](TRADEMARKS.md).
