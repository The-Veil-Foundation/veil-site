import React, { Suspense } from "react";
import type { Metadata } from "next";
import { getLatestReleases } from "@/lib/releases";
import { DownloadHubClient } from "@/components/DownloadHubClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Download",
  description:
    "Smart OS-detecting download center for Veil on macOS (Apple Silicon & Intel), Android & Android TV, plus iOS, Windows, and Linux status.",
};

export default async function DownloadPage({
  searchParams,
}: {
  searchParams: Promise<{ os?: string }>;
}) {
  const [releases, sp] = await Promise.all([getLatestReleases(), searchParams]);
  return (
    <Suspense fallback={<div className="veil-container py-20 text-[var(--fg-muted)]">Loading…</div>}>
      <DownloadHubClient releases={releases} initialOsOverride={sp.os ?? null} />
    </Suspense>
  );
}
