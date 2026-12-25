import React from "react";
import type { Metadata } from "next";
import { Bus55Client } from "@/components/Bus55Client";

export const metadata: Metadata = {
  title: "Автобус № 55 · Крым",
  description: "Расписание 55 автобуса в Крыму (Симферополь: п. Битумное — АС «Западная»).",
};

export default function Bus55Page() {
  return <Bus55Client />;
}
