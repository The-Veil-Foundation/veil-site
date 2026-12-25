import { NextResponse } from "next/server";
import { getLatestReleases } from "@/lib/releases";

export const revalidate = 300;

export async function GET() {
  const releases = await getLatestReleases();
  return NextResponse.json(releases, {
    headers: {
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
