import React, { Suspense } from "react";
import type { Metadata } from "next";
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
  searchParams: Promise<{ os?: string }>;
}) {
  const [releases, sp] = await Promise.all([getLatestReleases(), searchParams]);
  return (
    <Suspense fallback={<div className="veil-container py-20 text-[var(--fg-muted)]">Detecting OS…</div>}>
      <AutoDownloadClient releases={releases} initialOverride={sp.os ?? null} />
    </Suspense>
  );
}
