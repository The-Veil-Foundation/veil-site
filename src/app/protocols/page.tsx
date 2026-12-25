import React from "react";
import type { Metadata } from "next";
import { getLatestReleases } from "@/lib/releases";
import { ProtocolsClient } from "@/components/ProtocolsClient";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Core, Protocols & Tools",
  description:
    "Explore veil-core Rust architecture, supported protocols (VLESS REALITY, Hysteria2, TUIC v5, AnyTLS, WireGuard), interactive routing tester, and veil:// deep-link QR generator.",
};

export default async function ProtocolsPage() {
  const releases = await getLatestReleases();
  return <ProtocolsClient releases={releases} />;
}
