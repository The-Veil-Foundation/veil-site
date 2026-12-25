import { cookies, headers } from "next/headers";
import { detectPlatformFromHeaders, parsePlatformOverride, type DetectedPlatform } from "./platforms";
import type { Lang } from "./i18n";

export async function getServerRequestContext(overrideOs?: string | null): Promise<{
  platform: DetectedPlatform;
  lang: Lang;
}> {
  const [hdrs, cookieStore] = await Promise.all([headers(), cookies()]);

  const forced = parsePlatformOverride(overrideOs);
  const platform =
    forced ??
    detectPlatformFromHeaders({
      userAgent: hdrs.get("user-agent"),
      chPlatform: hdrs.get("sec-ch-ua-platform"),
      chArch: hdrs.get("sec-ch-ua-arch"),
      chMobile: hdrs.get("sec-ch-ua-mobile"),
    });

  const cookieLang = cookieStore.get("veil-lang")?.value;
  let lang: Lang = "en";
  if (cookieLang === "ru" || cookieLang === "en") {
    lang = cookieLang;
  } else {
    const acceptLang = (hdrs.get("accept-language") ?? "").toLowerCase();
    if (acceptLang.startsWith("ru") || acceptLang.includes(",ru")) {
      lang = "ru";
    }
  }

  return { platform, lang };
}
