import {
  TROY_OZ_IN_GRAMS,
  buildPuritiesMap,
  calculateSpotIdrPerGram,
  type GoldPriceApiResponse,
} from "@/lib/goldMath";

const GOLD_API_URL = "https://api.gold-api.com/price/XAU";
const FOREX_API_URL = "https://open.er-api.com/v6/latest/USD";

interface GoldApiPayload {
  price?: number;
  updatedAt?: string;
}

interface ForexApiPayload {
  rates?: {
    IDR?: number;
  };
}

/**
 * Fetches live XAU/USD and USD/IDR rates and builds the structured API response.
 */
export async function fetchLiveGoldPrice(
  fetchOptions: RequestInit & { next?: { revalidate?: number } } = {
    cache: "no-store",
  }
): Promise<GoldPriceApiResponse> {
  const [goldRes, forexRes] = await Promise.all([
    fetch(GOLD_API_URL, {
      ...fetchOptions,
      signal: AbortSignal.timeout(8000),
    }),
    fetch(FOREX_API_URL, {
      ...fetchOptions,
      signal: AbortSignal.timeout(8000),
    }),
  ]);

  if (!goldRes.ok || !forexRes.ok) {
    throw new Error(
      `Upstream status: gold=${goldRes.status}, forex=${forexRes.status}`
    );
  }

  const [goldJson, forexJson] = (await Promise.all([
    goldRes.json(),
    forexRes.json(),
  ])) as [GoldApiPayload, ForexApiPayload];

  const xauUsdOz = Number(goldJson?.price);
  const usdIdr = Number(forexJson?.rates?.IDR);

  if (
    !Number.isFinite(xauUsdOz) ||
    xauUsdOz <= 0 ||
    !Number.isFinite(usdIdr) ||
    usdIdr <= 0
  ) {
    throw new Error("Invalid numeric values received from upstream APIs");
  }

  const rawSpotIdrPerGram = calculateSpotIdrPerGram(xauUsdOz, usdIdr);

  return {
    status: "success",
    data: {
      xau_usd_oz: Number(xauUsdOz.toFixed(2)),
      usd_idr: Number(usdIdr.toFixed(2)),
      troy_oz_in_grams: TROY_OZ_IN_GRAMS,
      spot_idr_per_gram: Math.round(rawSpotIdrPerGram),
      purities: buildPuritiesMap(rawSpotIdrPerGram),
    },
    meta: {
      updated_at: goldJson?.updatedAt || new Date().toISOString(),
      sources: {
        gold: "gold-api.com",
        forex: "exchangerate-api.com",
      },
    },
  };
}
