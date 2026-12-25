import React from "react";
import type { Metadata } from "next";
import { SupportClient } from "@/components/SupportClient";

export const metadata: Metadata = {
  title: "Support & FAQ",
  description: "Frequently asked questions, installation help, and support for Veil on iOS App Store.",
};

export default function SupportPage() {
  return <SupportClient />;
}
