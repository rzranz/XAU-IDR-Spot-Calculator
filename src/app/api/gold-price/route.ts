import { NextResponse } from "next/server";
import { fetchLiveGoldPrice } from "@/lib/goldService";

const EDGE_CACHE_HEADERS = {
  "Content-Type": "application/json",
  "Cache-Control":
    "public, s-maxage=900, stale-while-revalidate=300, stale-if-error=86400",
};

export async function GET() {
  try {
    const payload = await fetchLiveGoldPrice({ cache: "no-store" });
    return NextResponse.json(payload, {
      status: 200,
      headers: EDGE_CACHE_HEADERS,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch live rates";
    return NextResponse.json(
      {
        status: "error",
        message,
      },
      {
        status: 502,
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "no-store",
        },
      }
    );
  }
}
