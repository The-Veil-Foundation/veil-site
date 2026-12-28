import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Bus55Client } from "@/components/Bus55Client";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Расписание автобусов · 55, е143 (503), 67, 101 и 96 (Магнитошахтинск)",
  description:
    "Расписание автобусов № 55 (Крым), е143 / бывш. 503 (Тёплый Стан), № 67 (Самара), а также № 101 и № 96 (Магнитошахтинск).",
};

export default async function Bus55Page({
  searchParams,
}: {
  searchParams: Promise<{ route?: string }>;
}) {
  const sp = await searchParams;
  return (
    <Suspense fallback={<div className="veil-container py-20 text-[var(--fg-muted)]">Загрузка расписания…</div>}>
      <Bus55Client initialRoute={sp.route ?? null} />
    </Suspense>
  );
}
