export interface ProtocolSpec {
  id: string;
  name: string;
  category: "modern" | "quic" | "classic" | "mesh";
  tcp: string;
  udp: string;
  transports: string;
  summary: { en: string; ru: string };
}

export const PROTOCOLS: ProtocolSpec[] = [
  {
    id: "vless",
    name: "VLESS",
    category: "modern",
    tcp: "Full",
    udp: "XUDP",
    transports: "REALITY, TLS, Vision, PQ (ML-KEM-768), XHTTP, gRPC, WS, HTTPUpgrade",
    summary: {
      en: "Zero-overhead protocol with REALITY stealth handshake, XTLS-Vision flow control, and post-quantum key exchange.",
      ru: "Лёгкий протокол с маскировкой REALITY, потоком XTLS-Vision и постквантовым обменом ключами.",
    },
  },
  {
    id: "hysteria2",
    name: "Hysteria2",
    category: "quic",
    tcp: "QUIC",
    udp: "Datagrams + frag",
    transports: "QUIC, HTTP/3 auth, Salamander obfuscation, BBR / Brutal, Port Hopping",
    summary: {
      en: "Built for congested or lossy links with adaptive Brutal congestion control and UDP port hopping.",
      ru: "Создан для нестабильных сетей: управление перегрузкой BBR/Brutal, обфускация Salamander и port hopping.",
    },
  },
  {
    id: "tuic",
    name: "TUIC v5",
    category: "quic",
    tcp: "QUIC",
    udp: "Native & QUIC relay",
    transports: "QUIC, BBR / NewReno, 0-RTT streams, fragmented UDP datagrams",
    summary: {
      en: "Low-latency multiplexed QUIC proxy with native UDP relay for calls and gaming.",
      ru: "Быстрый мультиплексированный QUIC-прокси с нативной передачей UDP для звонков и игр.",
    },
  },
  {
    id: "anytls",
    name: "AnyTLS",
    category: "modern",
    tcp: "Multiplexed",
    udp: "UoT v2",
    transports: "TLS / REALITY, adaptive padding, multiplexed stream framing",
    summary: {
      en: "Next-generation TLS-padded protocol engineered to resist nested TLS fingerprinting.",
      ru: "Современный протокол с паддингом поверх TLS/REALITY, защищающий от фингерпринтинга.",
    },
  },
  {
    id: "wireguard",
    name: "WireGuard",
    category: "modern",
    tcp: "Userspace smoltcp",
    udp: "Full",
    transports: "Pure-Rust Noise_IKpsk2, PSK, reserved bytes, keepalive & rekey",
    summary: {
      en: "Pure-Rust WireGuard implementation with reserved-byte support over an embedded userspace stack.",
      ru: "Реализация WireGuard на чистом Rust с поддержкой reserved-байтов и встроенным сетевым стеком.",
    },
  },
  {
    id: "trojan",
    name: "Trojan",
    category: "classic",
    tcp: "Full",
    udp: "Full",
    transports: "TLS, WebSocket, gRPC",
    summary: {
      en: "Blends proxy traffic into standard HTTPS/TLS sessions with minimal CPU overhead.",
      ru: "Маскирует прокси-трафик под обычные HTTPS/TLS-соединения с минимальной нагрузкой.",
    },
  },
  {
    id: "vmess",
    name: "VMess AEAD",
    category: "classic",
    tcp: "Full",
    udp: "XUDP",
    transports: "TCP, TLS, gRPC, WebSocket, HTTPUpgrade, XHTTP",
    summary: {
      en: "Broadly supported encrypted protocol with AEAD authentication across every major transport.",
      ru: "Широко распространённый зашифрованный протокол с AEAD-аутентификацией и всеми транспортами.",
    },
  },
  {
    id: "shadowsocks",
    name: "Shadowsocks",
    category: "classic",
    tcp: "Full",
    udp: "Full",
    transports: "AEAD (AES-GCM / ChaCha20) & Shadowsocks 2022",
    summary: {
      en: "Fast, stateless cipher tunnel including modern Shadowsocks 2022 specs.",
      ru: "Быстрый шифрованный туннель с поддержкой AEAD и современного стандарта Shadowsocks 2022.",
    },
  },
  {
    id: "yggdrasil",
    name: "Yggdrasil",
    category: "mesh",
    tcp: "200::/7 mesh",
    udp: "Full",
    transports: "v0.5 Ironwood, TCP/TLS/WS/WSS/QUIC peers, dialerProxy",
    summary: {
      en: "End-to-end encrypted IPv6 mesh routing built right into veil-core.",
      ru: "Сквозная зашифрованная IPv6 mesh-сеть, встроенная прямо в ядро veil-core.",
    },
  },
  {
    id: "socks-http",
    name: "SOCKS5 / HTTP",
    category: "classic",
    tcp: "CONNECT / SOCKS",
    udp: "UDP ASSOCIATE",
    transports: "SOCKS4, SOCKS4a, SOCKS5, HTTP/1.1 & HTTPS proxy",
    summary: {
      en: "Standard local or upstream proxy chaining for corporate networks and dev tools.",
      ru: "Стандартные прокси-протоколы для цепочек серверов, корпоративных сетей и разработки.",
    },
  },
];

export type RuleAction = "direct" | "proxy" | "block";

export interface RoutingRule {
  id: string;
  action: RuleAction;
  matcher: string;
  note: { en: string; ru: string };
}

export interface RoutingPreset {
  id: "bypass-ru" | "bypass-cn" | "bypass-lan" | "global";
  label: { en: string; ru: string };
  description: { en: string; ru: string };
  rules: RoutingRule[];
}

export const ROUTING_PRESETS: RoutingPreset[] = [
  {
    id: "bypass-ru",
    label: { en: "Bypass Russia", ru: "Без российских сайтов" },
    description: {
      en: "Russian services and LAN stay direct; ads are blocked; everything else goes through VPN.",
      ru: "Российские сервисы и домашняя сеть идут напрямую, реклама режется, остальное — через VPN.",
    },
    rules: [
      { id: "r1", action: "block", matcher: "geosite:category-ads-all", note: { en: "Ad & tracker networks", ru: "Реклама и трекеры" } },
      { id: "r2", action: "direct", matcher: "geoip:private", note: { en: "Local network & router", ru: "Локальная сеть и роутер" } },
      { id: "r3", action: "direct", matcher: "geosite:category-gov-ru", note: { en: "Government portals", ru: "Государственные сервисы" } },
      { id: "r4", action: "direct", matcher: "geosite:category-ru", note: { en: "Russian domains (.ru, .рф, banks)", ru: "Российские домены (.ru, .рф, банки)" } },
      { id: "r5", action: "direct", matcher: "geoip:ru", note: { en: "Russian IP ranges", ru: "Российские IP-адреса" } },
      { id: "r6", action: "proxy", matcher: "match:all", note: { en: "Everything else via VPN", ru: "Всё остальное через VPN" } },
    ],
  },
  {
    id: "bypass-cn",
    label: { en: "Bypass China", ru: "Без китайских сайтов" },
    description: {
      en: "Mainland China sites and local devices stay direct; global web routes through VPN.",
      ru: "Китайские сайты и локальная сеть идут напрямую, остальной интернет — через VPN.",
    },
    rules: [
      { id: "c1", action: "block", matcher: "geosite:category-ads-all", note: { en: "Ad & tracker networks", ru: "Реклама и трекеры" } },
      { id: "c2", action: "direct", matcher: "geoip:private", note: { en: "Local network", ru: "Локальная сеть" } },
      { id: "c3", action: "direct", matcher: "geosite:cn", note: { en: "Chinese domains (.cn, qq, baidu)", ru: "Китайские домены (.cn, qq, baidu)" } },
      { id: "c4", action: "direct", matcher: "geoip:cn", note: { en: "Mainland China IPs", ru: "Китайские IP-диапазоны" } },
      { id: "c5", action: "proxy", matcher: "match:all", note: { en: "Everything else via VPN", ru: "Всё остальное через VPN" } },
    ],
  },
  {
    id: "bypass-lan",
    label: { en: "Bypass LAN", ru: "Кроме домашней сети" },
    description: {
      en: "Keep AirDrop, NAS, printers, and local dev servers reachable while tunneling all internet traffic.",
      ru: "AirDrop, роутер, NAS и локальные серверы работают напрямую, весь интернет — через VPN.",
    },
    rules: [
      { id: "l1", action: "block", matcher: "geosite:category-ads-all", note: { en: "Ad & tracker networks", ru: "Реклама и трекеры" } },
      { id: "l2", action: "direct", matcher: "geoip:private", note: { en: "10.0.0.0/8, 192.168.0.0/16, .local", ru: "10.0.0.0/8, 192.168.0.0/16, .local" } },
      { id: "l3", action: "proxy", matcher: "match:all", note: { en: "All internet traffic via VPN", ru: "Весь интернет через VPN" } },
    ],
  },
  {
    id: "global",
    label: { en: "Global VPN", ru: "Весь трафик" },
    description: {
      en: "Every single packet leaves through your selected VPN server with ad blocking optional.",
      ru: "Абсолютно весь трафик уходит через выбранный VPN-сервер.",
    },
    rules: [
      { id: "g1", action: "block", matcher: "geosite:category-ads-all", note: { en: "Ad & tracker networks", ru: "Реклама и трекеры" } },
      { id: "g2", action: "proxy", matcher: "match:all", note: { en: "Route everything via VPN", ru: "Всё через VPN" } },
    ],
  },
];

const AD_DOMAINS = [
  "doubleclick.net",
  "googlesyndication.com",
  "googleadservices.com",
  "adservice.google.com",
  "ads.tiktok.com",
  "mc.yandex.ru",
  "an.yandex.ru",
  "app-measurement.com",
  "ads.instagram.com",
];

const GOV_RU_DOMAINS = ["gosuslugi.ru", "nalog.gov.ru", "mos.ru", "kremlin.ru", "cbr.ru"];

const RU_DOMAINS = [
  "yandex.ru",
  "ya.ru",
  "vk.com",
  "ozon.ru",
  "wildberries.ru",
  "sberbank.ru",
  "tbank.ru",
  "avito.ru",
  "kinopoisk.ru",
  "2gis.ru",
  "mail.ru",
];

const CN_DOMAINS = [
  "baidu.com",
  "qq.com",
  "taobao.com",
  "tmall.com",
  "bilibili.com",
  "weixin.qq.com",
  "alipay.com",
  "zhihu.com",
];

function isPrivateTarget(host: string): boolean {
  if (host === "localhost" || host.endsWith(".local") || host.endsWith(".lan")) return true;
  if (/^127\./.test(host) || /^10\./.test(host) || /^192\.168\./.test(host)) return true;
  if (/^172\.(1[6-9]|2\d|3[01])\./.test(host)) return true;
  if (host === "::1" || host.startsWith("fe80:") || host.startsWith("fc") || host.startsWith("fd")) return true;
  return false;
}

function hostMatchesList(host: string, list: string[]): boolean {
  return list.some((d) => host === d || host.endsWith(`.${d}`));
}

export function evaluateRoutingRules(
  rawInput: string,
  rules: RoutingRule[],
  adBlockEnabled: boolean,
): { host: string; matchedRule: RoutingRule; matchedIndex: number } {
  let host = rawInput.trim().toLowerCase();
  host = host.replace(/^https?:\/\//, "").split("/")[0].split(":")[0] || "youtube.com";

  for (let i = 0; i < rules.length; i++) {
    const rule = rules[i];
    if (rule.matcher === "geosite:category-ads-all") {
      if (adBlockEnabled && (hostMatchesList(host, AD_DOMAINS) || /(^|\.)(ads?|tracker|telemetry|analytics)\./.test(host))) {
        return { host, matchedRule: rule, matchedIndex: i };
      }
      continue;
    }
    if (rule.matcher === "geoip:private") {
      if (isPrivateTarget(host)) return { host, matchedRule: rule, matchedIndex: i };
      continue;
    }
    if (rule.matcher === "geosite:category-gov-ru") {
      if (hostMatchesList(host, GOV_RU_DOMAINS) || host.endsWith(".gov.ru")) {
        return { host, matchedRule: rule, matchedIndex: i };
      }
      continue;
    }
    if (rule.matcher === "geosite:category-ru" || rule.matcher === "geoip:ru") {
      if (
        host.endsWith(".ru") ||
        host.endsWith(".su") ||
        host.endsWith(".рф") ||
        host.endsWith(".xn--p1ai") ||
        hostMatchesList(host, RU_DOMAINS)
      ) {
        return { host, matchedRule: rule, matchedIndex: i };
      }
      continue;
    }
    if (rule.matcher === "geosite:cn" || rule.matcher === "geoip:cn") {
      if (host.endsWith(".cn") || hostMatchesList(host, CN_DOMAINS)) {
        return { host, matchedRule: rule, matchedIndex: i };
      }
      continue;
    }
    if (rule.matcher === "match:all") {
      return { host, matchedRule: rule, matchedIndex: i };
    }
  }

  const fallback = rules[rules.length - 1];
  return { host, matchedRule: fallback, matchedIndex: rules.length - 1 };
}
