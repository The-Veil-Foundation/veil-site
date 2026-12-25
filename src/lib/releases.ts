import { PLATFORM_AVAILABILITY, type PlatformKey } from "./platforms";
import fallbackEntriesRaw from "@/data/releases-fallback.json";

export interface ReleaseAsset {
  name: string;
  url: string;
  size: number;
}

export interface ReleasesSnapshot {
  macos: {
    version: string;
    tag: string;
    publishedAt: string;
    htmlUrl: string;
    arm64Url: string;
    arm64Size: number;
    x64Url: string;
    x64Size: number;
  };
  android: {
    version: string;
    tag: string;
    publishedAt: string;
    htmlUrl: string;
    arm64Url: string;
    arm64Size: number;
    armv7Url: string;
    armv7Size: number;
    x86_64Url: string;
    x86_64Size: number;
    universalUrl: string;
    universalSize: number;
    fdroidUrl: string | null;
    checksumsUrl: string | null;
  };
  core: {
    version: string;
    tag: string;
    publishedAt: string;
    htmlUrl: string;
  };
  fetchedAt: string;
}

export interface ChangelogEntry {
  id: string;
  repo: "macos" | "android" | "core";
  repoName: string;
  tag: string;
  version: string;
  name: string;
  publishedAt: string;
  htmlUrl: string;
  body: string;
  prerelease: boolean;
  assets: ReleaseAsset[];
}

const FALLBACK_ENTRIES = fallbackEntriesRaw as ChangelogEntry[];

const FALLBACK_SNAPSHOT: ReleasesSnapshot = {
  macos: {
    version: "1.25.0",
    tag: "v1.25.0",
    publishedAt: "2026-12-25T18:00:00Z",
    htmlUrl: "https://github.com/The-Veil-Foundation/veil-macos/releases/tag/v1.25.0",
    arm64Url: "https://github.com/The-Veil-Foundation/veil-macos/releases/latest/download/Veil.app.zip",
    arm64Size: 12227433,
    x64Url: "https://github.com/The-Veil-Foundation/veil-macos/releases/latest/download/Veil-x86_64.app.zip",
    x64Size: 13263969,
  },
  android: {
    version: "0.5.0",
    tag: "v0.5.0",
    publishedAt: "2026-12-23T21:10:17Z",
    htmlUrl: "https://github.com/The-Veil-Foundation/veil-android/releases/tag/v0.5.0",
    arm64Url: "https://github.com/The-Veil-Foundation/veil-android/releases/download/v0.5.0/veil-0.5.0-arm64-v8a.apk",
    arm64Size: 6023228,
    armv7Url: "https://github.com/The-Veil-Foundation/veil-android/releases/download/v0.5.0/veil-0.5.0-armeabi-v7a.apk",
    armv7Size: 5581844,
    x86_64Url: "https://github.com/The-Veil-Foundation/veil-android/releases/download/v0.5.0/veil-0.5.0-x86_64.apk",
    x86_64Size: 6214538,
    universalUrl: "https://github.com/The-Veil-Foundation/veil-android/releases/download/v0.5.0/veil-0.5.0-universal.apk",
    universalSize: 13079528,
    fdroidUrl: "https://github.com/The-Veil-Foundation/veil-android/releases/download/v0.5.0/veil-0.5.0-fdroid-universal.apk",
    checksumsUrl: "https://github.com/The-Veil-Foundation/veil-android/releases/download/v0.5.0/SHA256SUMS",
  },
  core: {
    version: "0.2.7",
    tag: "v0.2.7",
    publishedAt: "2026-12-20T00:00:00Z",
    htmlUrl: "https://github.com/The-Veil-Foundation/veil-core/releases/tag/v0.2.7",
  },
  fetchedAt: new Date(0).toISOString(),
};

interface GitHubAsset {
  name: string;
  browser_download_url: string;
  size: number;
}

interface GitHubRelease {
  id: number;
  tag_name: string;
  name?: string;
  published_at?: string;
  html_url: string;
  body?: string;
  draft?: boolean;
  prerelease?: boolean;
  assets?: GitHubAsset[];
}

function githubHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "veil-site/2.0",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

async function fetchGithubJson<T>(url: string, revalidate = 300): Promise<T | null> {
  try {
    const res = await fetch(url, {
      headers: githubHeaders(),
      next: { revalidate },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

function decodeXmlEntities(str: string): string {
  return str
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");
}

function htmlToSimpleMarkdown(html: string): string {
  return decodeXmlEntities(
    html
      .replace(/<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/gi, "\n### $1\n")
      .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, "\n- $1")
      .replace(/<strong[^>]*>([\s\S]*?)<\/strong>/gi, "**$1**")
      .replace(/<b[^>]*>([\s\S]*?)<\/b>/gi, "**$1**")
      .replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, "`$1`")
      .replace(/<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, "[$2]($1)")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/p>/gi, "\n")
      .replace(/<[^>]+>/g, ""),
  )
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function defaultAssetsForTag(repo: "macos" | "android" | "core", tag: string): ReleaseAsset[] {
  const fallbackMatch = FALLBACK_ENTRIES.find((e) => e.repo === repo && e.tag === tag);
  if (fallbackMatch && fallbackMatch.assets.length > 0) return fallbackMatch.assets;
  const ver = tag.replace(/^v/, "");
  if (repo === "macos") {
    return [
      {
        name: "Veil.app.zip",
        url: `https://github.com/The-Veil-Foundation/veil-macos/releases/download/${tag}/Veil.app.zip`,
        size: 0,
      },
      {
        name: "Veil-x86_64.app.zip",
        url: `https://github.com/The-Veil-Foundation/veil-macos/releases/download/${tag}/Veil-x86_64.app.zip`,
        size: 0,
      },
    ];
  }
  if (repo === "android") {
    return [
      {
        name: `veil-${ver}-arm64-v8a.apk`,
        url: `https://github.com/The-Veil-Foundation/veil-android/releases/download/${tag}/veil-${ver}-arm64-v8a.apk`,
        size: 0,
      },
      {
        name: `veil-${ver}-universal.apk`,
        url: `https://github.com/The-Veil-Foundation/veil-android/releases/download/${tag}/veil-${ver}-universal.apk`,
        size: 0,
      },
    ];
  }
  return [];
}

/**
 * Fallback Tier 2: GitHub's public `releases.atom` feed has no 60 req/hr API rate limit,
 * so even on shared serverless IPs without GITHUB_TOKEN we still get fresh releases & changelogs.
 */
async function fetchAtomReleases(
  repo: "macos" | "android" | "core",
  repoName: string,
  slug: string,
  limit: number,
): Promise<ChangelogEntry[] | null> {
  try {
    const res = await fetch(`https://github.com/${slug}/releases.atom`, {
      headers: { "User-Agent": "veil-site/2.0" },
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const xml = await res.text();
    const entryMatches = Array.from(xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)).slice(0, limit);
    if (entryMatches.length === 0) return null;

    return entryMatches
      .map((m, idx) => {
        const block = m[1];
        const linkMatch = block.match(/<link[^>]*href="([^"]+)"/);
        const htmlUrl = linkMatch?.[1] ?? `https://github.com/${slug}/releases`;
        const tagMatch = htmlUrl.match(/\/releases\/tag\/([^/?#]+)/);
        const titleMatch = block.match(/<title[^>]*>([\s\S]*?)<\/title>/);
        const updatedMatch = block.match(/<updated>([^<]+)<\/updated>/);
        const contentMatch = block.match(/<content[^>]*>([\s\S]*?)<\/content>/);

        const tag = decodeURIComponent(tagMatch?.[1] ?? decodeXmlEntities(titleMatch?.[1] ?? "").trim());
        if (!tag) return null;
        const name = decodeXmlEntities(titleMatch?.[1] ?? `${repoName} ${tag}`).trim();
        const rawHtml = decodeXmlEntities(contentMatch?.[1] ?? "");
        const body = htmlToSimpleMarkdown(rawHtml);

        return {
          id: `${repo}-atom-${tag}-${idx}`,
          repo,
          repoName,
          tag,
          version: tag.replace(/^v/, ""),
          name,
          publishedAt: updatedMatch?.[1] ?? "",
          htmlUrl,
          body,
          prerelease: /-(alpha|beta|rc)/i.test(tag),
          assets: defaultAssetsForTag(repo, tag),
        } satisfies ChangelogEntry;
      })
      .filter((x): x is ChangelogEntry => x !== null);
  } catch {
    return null;
  }
}

function findAsset(assets: GitHubAsset[], pattern: RegExp): GitHubAsset | undefined {
  return assets.find((a) => pattern.test(a.name));
}

export function formatBytes(bytes: number, lang: "en" | "ru" = "en"): string {
  if (!bytes || bytes <= 0) return "";
  const mb = bytes / 1_000_000;
  const formatted = mb >= 10 ? mb.toFixed(1).replace(/\.0$/, "") : mb.toFixed(1);
  return lang === "ru" ? `${formatted} МБ` : `${formatted} MB`;
}

let memLatestCache: { ts: number; data: ReleasesSnapshot } | null = null;
let memAllCache: { ts: number; data: ChangelogEntry[] } | null = null;
const MEM_TTL_MS = 5 * 60 * 1000;

export async function getLatestReleases(): Promise<ReleasesSnapshot> {
  if (memLatestCache && Date.now() - memLatestCache.ts < MEM_TTL_MS) {
    return memLatestCache.data;
  }

  const [macRel, androidLatest, coreRel] = await Promise.all([
    fetchGithubJson<GitHubRelease>(
      "https://api.github.com/repos/The-Veil-Foundation/veil-macos/releases/latest",
      300,
    ),
    fetchGithubJson<GitHubRelease>(
      "https://api.github.com/repos/The-Veil-Foundation/veil-android/releases/latest",
      300,
    ),
    fetchGithubJson<GitHubRelease>(
      "https://api.github.com/repos/The-Veil-Foundation/veil-core/releases/latest",
      300,
    ),
  ]);

  let androidRel = androidLatest;
  if (!androidRel) {
    const list = await fetchGithubJson<GitHubRelease[]>(
      "https://api.github.com/repos/The-Veil-Foundation/veil-android/releases?per_page=5",
      300,
    );
    androidRel = list?.find((r) => !r.draft && (r.assets?.length ?? 0) > 0) ?? null;
  }

  const macos = (() => {
    if (!macRel?.tag_name) return FALLBACK_SNAPSHOT.macos;
    const assets = macRel.assets ?? [];
    const arm = assets.find((a) => a.name === "Veil.app.zip");
    const x64 = assets.find((a) => a.name === "Veil-x86_64.app.zip");
    return {
      version: macRel.tag_name.replace(/^v/, ""),
      tag: macRel.tag_name,
      publishedAt: macRel.published_at ?? FALLBACK_SNAPSHOT.macos.publishedAt,
      htmlUrl: macRel.html_url || FALLBACK_SNAPSHOT.macos.htmlUrl,
      arm64Url: arm?.browser_download_url ?? FALLBACK_SNAPSHOT.macos.arm64Url,
      arm64Size: arm?.size ?? FALLBACK_SNAPSHOT.macos.arm64Size,
      x64Url: x64?.browser_download_url ?? FALLBACK_SNAPSHOT.macos.x64Url,
      x64Size: x64?.size ?? FALLBACK_SNAPSHOT.macos.x64Size,
    };
  })();

  const android = (() => {
    if (!androidRel?.tag_name) return FALLBACK_SNAPSHOT.android;
    const assets = androidRel.assets ?? [];
    const arm64 = findAsset(assets, /arm64-v8a\.apk$/);
    const armv7 = findAsset(assets, /armeabi-v7a\.apk$/);
    const x86 = findAsset(assets, /x86_64\.apk$/);
    const universal = findAsset(assets, /(?<!fdroid-)universal\.apk$/);
    const fdroid = findAsset(assets, /fdroid-universal\.apk$/);
    const sums = assets.find((a) => a.name === "SHA256SUMS");
    return {
      version: androidRel.tag_name.replace(/^v/, ""),
      tag: androidRel.tag_name,
      publishedAt: androidRel.published_at ?? FALLBACK_SNAPSHOT.android.publishedAt,
      htmlUrl: androidRel.html_url || FALLBACK_SNAPSHOT.android.htmlUrl,
      arm64Url: arm64?.browser_download_url ?? FALLBACK_SNAPSHOT.android.arm64Url,
      arm64Size: arm64?.size ?? FALLBACK_SNAPSHOT.android.arm64Size,
      armv7Url: armv7?.browser_download_url ?? FALLBACK_SNAPSHOT.android.armv7Url,
      armv7Size: armv7?.size ?? FALLBACK_SNAPSHOT.android.armv7Size,
      x86_64Url: x86?.browser_download_url ?? FALLBACK_SNAPSHOT.android.x86_64Url,
      x86_64Size: x86?.size ?? FALLBACK_SNAPSHOT.android.x86_64Size,
      universalUrl: universal?.browser_download_url ?? FALLBACK_SNAPSHOT.android.universalUrl,
      universalSize: universal?.size ?? FALLBACK_SNAPSHOT.android.universalSize,
      fdroidUrl: fdroid?.browser_download_url ?? FALLBACK_SNAPSHOT.android.fdroidUrl,
      checksumsUrl: sums?.browser_download_url ?? FALLBACK_SNAPSHOT.android.checksumsUrl,
    };
  })();

  const core = (() => {
    if (!coreRel?.tag_name) return FALLBACK_SNAPSHOT.core;
    return {
      version: coreRel.tag_name.replace(/^v/, ""),
      tag: coreRel.tag_name,
      publishedAt: coreRel.published_at ?? FALLBACK_SNAPSHOT.core.publishedAt,
      htmlUrl: coreRel.html_url || FALLBACK_SNAPSHOT.core.htmlUrl,
    };
  })();

  const snapshot: ReleasesSnapshot = {
    macos,
    android,
    core,
    fetchedAt: new Date().toISOString(),
  };

  if (macRel || androidRel || coreRel) {
    memLatestCache = { ts: Date.now(), data: snapshot };
  }

  return snapshot;
}

export async function getAllReleases(): Promise<ChangelogEntry[]> {
  if (memAllCache && Date.now() - memAllCache.ts < MEM_TTL_MS) {
    return memAllCache.data;
  }

  const [macList, androidList, coreList] = await Promise.all([
    fetchGithubJson<GitHubRelease[]>(
      "https://api.github.com/repos/The-Veil-Foundation/veil-macos/releases?per_page=10",
      300,
    ),
    fetchGithubJson<GitHubRelease[]>(
      "https://api.github.com/repos/The-Veil-Foundation/veil-android/releases?per_page=10",
      300,
    ),
    fetchGithubJson<GitHubRelease[]>(
      "https://api.github.com/repos/The-Veil-Foundation/veil-core/releases?per_page=8",
      300,
    ),
  ]);

  const normalize = (
    list: GitHubRelease[] | null,
    repo: "macos" | "android" | "core",
    repoName: string,
  ): ChangelogEntry[] =>
    (list ?? [])
      .filter((r) => !r.draft)
      .map((r) => ({
        id: `${repo}-${r.id}`,
        repo,
        repoName,
        tag: r.tag_name,
        version: r.tag_name.replace(/^v/, ""),
        name: r.name || `${repoName} ${r.tag_name}`,
        publishedAt: r.published_at ?? "",
        htmlUrl: r.html_url,
        body: (r.body ?? "").trim(),
        prerelease: Boolean(r.prerelease),
        assets: (r.assets ?? []).map((a) => ({
          name: a.name,
          url: a.browser_download_url,
          size: a.size,
        })),
      }));

  // If GitHub REST API was rate-limited (403), transparently fall back to public Atom feeds!
  const [macEntries, androidEntries, coreEntries] = await Promise.all([
    macList
      ? Promise.resolve(normalize(macList, "macos", "Veil for macOS"))
      : fetchAtomReleases("macos", "Veil for macOS", "The-Veil-Foundation/veil-macos", 8),
    androidList
      ? Promise.resolve(normalize(androidList, "android", "Veil for Android"))
      : fetchAtomReleases("android", "Veil for Android", "The-Veil-Foundation/veil-android", 8),
    coreList
      ? Promise.resolve(normalize(coreList, "core", "veil-core"))
      : fetchAtomReleases("core", "veil-core", "The-Veil-Foundation/veil-core", 6),
  ]);

  const combined = [
    ...(macEntries ?? []),
    ...(androidEntries ?? []),
    ...(coreEntries ?? []),
  ];

  if (combined.length === 0) {
    return FALLBACK_ENTRIES;
  }

  const sorted = combined.sort((a, b) => (b.publishedAt || "").localeCompare(a.publishedAt || ""));
  memAllCache = { ts: Date.now(), data: sorted };
  return sorted;
}

export function resolveDownloadForPlatform(
  platformKey: PlatformKey,
  releases: ReleasesSnapshot,
): {
  available: boolean;
  url: string | null;
  filename: string | null;
  version: string | null;
  size: number | null;
} {
  switch (platformKey) {
    case "macos-arm64":
      return {
        available: true,
        url: releases.macos.arm64Url,
        filename: "Veil.app.zip",
        version: releases.macos.tag,
        size: releases.macos.arm64Size,
      };
    case "macos-x64":
      return {
        available: true,
        url: releases.macos.x64Url,
        filename: "Veil-x86_64.app.zip",
        version: releases.macos.tag,
        size: releases.macos.x64Size,
      };
    case "android-arm64":
      return {
        available: true,
        url: releases.android.arm64Url,
        filename: `veil-${releases.android.version}-arm64-v8a.apk`,
        version: releases.android.tag,
        size: releases.android.arm64Size,
      };
    case "android-armv7":
      return {
        available: true,
        url: releases.android.armv7Url,
        filename: `veil-${releases.android.version}-armeabi-v7a.apk`,
        version: releases.android.tag,
        size: releases.android.armv7Size,
      };
    case "android-x86_64":
      return {
        available: true,
        url: releases.android.x86_64Url,
        filename: `veil-${releases.android.version}-x86_64.apk`,
        version: releases.android.tag,
        size: releases.android.x86_64Size,
      };
    case "android-universal":
      return {
        available: true,
        url: releases.android.universalUrl,
        filename: `veil-${releases.android.version}-universal.apk`,
        version: releases.android.tag,
        size: releases.android.universalSize,
      };
    case "ios":
      if (PLATFORM_AVAILABILITY.ios.status === "available") {
        const url = PLATFORM_AVAILABILITY.ios.appStoreUrl || PLATFORM_AVAILABILITY.ios.testFlightUrl;
        return { available: Boolean(url), url, filename: null, version: null, size: null };
      }
      return { available: false, url: null, filename: null, version: null, size: null };
    default:
      return { available: false, url: null, filename: null, version: null, size: null };
  }
}
