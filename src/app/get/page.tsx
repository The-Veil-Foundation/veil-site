import React, { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { parsePlatformOverride } from "@/lib/platforms";
import { getLatestReleases } from "@/lib/releases";
import { AutoDownloadClient } from "@/components/AutoDownloadClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Auto Download",
  description: "Automatic OS-detecting download for Veil VPN client.",
};

export default async function GetPage({
  searchParams,
}: {
  searchParams: Promise<{ os?: string; nodl?: string }>;
}) {
  const sp = await searchParams;
  if (sp.os) {
    const parsed = parsePlatformOverride(sp.os);
    if (parsed) {
      const suffix = sp.nodl === "1" ? "?nodl=1" : "";
      redirect(`/get/${parsed.platformKey}${suffix}`);
    }
  }

  const releases = await getLatestReleases();
  return (
    <Suspense fallback={<div className="veil-container py-20 text-[var(--fg-muted)]">Detecting OS…</div>}>
      <AutoDownloadClient releases={releases} initialOverride={sp.os ?? null} />
    </Suspense>
  );
}
