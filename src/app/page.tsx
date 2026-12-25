import React from "react";
import { getLatestReleases } from "@/lib/releases";
import { HomeClient } from "@/components/HomeClient";

export const revalidate = 300;

export default async function HomePage() {
  const releases = await getLatestReleases();
  return <HomeClient releases={releases} />;
}
