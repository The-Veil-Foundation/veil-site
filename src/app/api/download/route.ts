import { NextRequest, NextResponse } from "next/server";
import { detectPlatformFromHeaders, parsePlatformOverride, type PlatformKey } from "@/lib/platforms";
import { getLatestReleases, resolveDownloadForPlatform } from "@/lib/releases";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const requested = searchParams.get("platform") || searchParams.get("os");

  let platformKey: PlatformKey;

  if (requested && requested !== "auto") {
    const parsed = parsePlatformOverride(requested);
    if (parsed) {
      platformKey = parsed.platformKey;
    } else if (
      requested === "macos-arm64" ||
      requested === "macos-x64" ||
      requested === "android-arm64" ||
      requested === "android-armv7" ||
      requested === "android-x86_64" ||
      requested === "android-universal" ||
      requested === "ios"
    ) {
      platformKey = requested;
    } else {
      platformKey = "unknown";
    }
  } else {
    const detected = detectPlatformFromHeaders({
      userAgent: request.headers.get("user-agent"),
      chPlatform: request.headers.get("sec-ch-ua-platform"),
      chArch: request.headers.get("sec-ch-ua-arch"),
      chMobile: request.headers.get("sec-ch-ua-mobile"),
    });
    platformKey = detected.platformKey;
  }

  const releases = await getLatestReleases();
  const resolved = resolveDownloadForPlatform(platformKey, releases);

  if (resolved.available && resolved.url) {
    return NextResponse.redirect(resolved.url, {
      status: 302,
      headers: {
        "Cache-Control": "no-store",
        "X-Veil-Platform": platformKey,
      },
    });
  }

  const fallbackUrl = new URL("/download", request.url);
  if (platformKey !== "unknown") {
    fallbackUrl.searchParams.set("os", platformKey);
  }
  return NextResponse.redirect(fallbackUrl, { status: 302 });
}
