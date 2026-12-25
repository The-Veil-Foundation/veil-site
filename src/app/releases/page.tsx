import React from "react";
import type { Metadata } from "next";
import { getAllReleases } from "@/lib/releases";
import { ReleasesClient } from "@/components/ReleasesClient";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Releases",
  description: "Live release history and downloads for Veil on macOS, Android, and veil-core.",
};

export default async function ReleasesPage() {
  const entries = await getAllReleases();
  return <ReleasesClient entries={entries} />;
}
