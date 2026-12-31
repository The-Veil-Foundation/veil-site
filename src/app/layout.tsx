import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "@fontsource-variable/unbounded";
import "@fontsource-variable/noto-serif";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-mono/cyrillic-400.css";
import "@fontsource/ibm-plex-mono/cyrillic-500.css";
import "./globals.css";
import { SiteProvider } from "@/components/SiteProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getServerRequestContext } from "@/lib/server-platform";

export const metadata: Metadata = {
  title: {
    default: "Veil — VPN client for Mac and Android",
    template: "%s — Veil",
  },
  description:
    "Free open-source VPN client powered by veil-core (Rust). Paste a subscription, pick a server, and connect. VLESS, REALITY, Hysteria2, TUIC v5, WireGuard, AnyTLS, Trojan, VMess, Shadowsocks.",
  authors: [{ name: "The Veil Foundation", url: "https://github.com/The-Veil-Foundation" }],
  creator: "The Veil Foundation",
  publisher: "The Veil Foundation",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
  openGraph: {
    title: "Veil — Native VPN client powered by veil-core",
    description:
      "Fast, lightweight open-source VPN client for macOS and Android (iOS, Windows & Linux coming soon). No Electron, no ads, no telemetry.",
    type: "website",
    siteName: "Veil",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050506" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('veil-theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;}else if(window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches){document.documentElement.dataset.theme='light';}else{document.documentElement.dataset.theme='dark';}}catch(e){}})();`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { lang, platform } = await getServerRequestContext();

  return (
    <html lang={lang} data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        <SiteProvider initialLang={lang} initialPlatform={platform}>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <Analytics />
        </SiteProvider>
      </body>
    </html>
  );
}
