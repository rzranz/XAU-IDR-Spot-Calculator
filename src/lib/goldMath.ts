export const TROY_OZ_IN_GRAMS = 31.1034768;

export type KaratKey = "24k" | "22k" | "18k" | "14k" | "custom";

export interface KaratOption {
  key: Exclude<KaratKey, "custom">;
  label: string;
  displayPurity: string;
  /** Multiplier used in spot reference calculations (24K = 1.0 of pure 24K spot). */
  multiplier: number;
  /** Nominal percentage shown in UI and custom-equivalent display. */
  nominalPercent: number;
}

export const KARAT_OPTIONS: readonly KaratOption[] = [
  {
    key: "24k",
    label: "24K",
    displayPurity: "99.9%",
    multiplier: 1.0,
    nominalPercent: 100,
  },
  {
    key: "22k",
    label: "22K",
    displayPurity: "91.6%",
    multiplier: 0.916,
    nominalPercent: 91.6,
  },
  {
    key: "18k",
    label: "18K",
    displayPurity: "75.0%",
    multiplier: 0.75,
    nominalPercent: 75.0,
  },
  {
    key: "14k",
    label: "14K",
    displayPurity: "58.5%",
    multiplier: 0.585,
    nominalPercent: 58.5,
  },
] as const;

export const GRAM_PRESETS: readonly number[] = [
  0.5, 1, 2, 5, 10, 25, 50, 100,
];

export const DEFAULT_FALLBACK_RATES = {
  xauUsdOz: 3636.6,
  usdIdr: 18373,
} as const;

export interface GoldPriceData {
  xau_usd_oz: number;
  usd_idr: number;
  troy_oz_in_grams: number;
  spot_idr_per_gram: number;
  purities: {
    "24k": number;
    "22k": number;
    "18k": number;
    "14k": number;
  };
}

export interface GoldPriceApiResponse {
  status: "success";
  data: GoldPriceData;
  meta: {
    updated_at: string;
    sources: {
      gold: string;
      forex: string;
    };
  };
}

/**
 * Converts XAU/USD per troy ounce and USD/IDR exchange rate into pure 24K IDR per gram.
 * Uses exact troy ounce constant: 31.1034768 grams.
 */
export function calculateSpotIdrPerGram(
  xauUsdOz: number,
  usdIdr: number
): number {
  if (!Number.isFinite(xauUsdOz) || !Number.isFinite(usdIdr)) return 0;
  if (xauUsdOz <= 0 || usdIdr <= 0) return 0;
  return (xauUsdOz / TROY_OZ_IN_GRAMS) * usdIdr;
}

/**
 * Calculates total estimated IDR value for a given weight in grams and purity percentage (0-100).
 */
export function calculateGoldValueIdr(
  spotIdrPerGram: number,
  grams: number,
  purityPercent: number
): number {
  if (
    !Number.isFinite(spotIdrPerGram) ||
    !Number.isFinite(grams) ||
    !Number.isFinite(purityPercent)
  ) {
    return 0;
  }
  if (spotIdrPerGram <= 0 || grams <= 0 || purityPercent <= 0) return 0;
  const clampedPurity = Math.min(100, Math.max(0, purityPercent));
  return spotIdrPerGram * grams * (clampedPurity / 100);
}

/**
 * Builds rounded purity prices per 1 gram matching the API payload contract.
 */
export function buildPuritiesMap(spotIdrPerGram: number): GoldPriceData["purities"] {
  const safeSpot = Number.isFinite(spotIdrPerGram) && spotIdrPerGram > 0 ? spotIdrPerGram : 0;
  return {
    "24k": Math.round(safeSpot),
    "22k": Math.round(safeSpot * 0.916),
    "18k": Math.round(safeSpot * 0.75),
    "14k": Math.round(safeSpot * 0.585),
  };
}

/**
 * Formats a numeric value as Indonesian Rupiah (e.g., "Rp 2.148.177").
 */
export function formatIDR(amount: number, maximumFractionDigits = 0): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: maximumFractionDigits,
    maximumFractionDigits,
  })
    .format(safe)
    .replace(/^Rp\s*/, "Rp ");
}

/**
 * Formats a numeric value as US Dollars (e.g., "$3,636.60").
 */
export function formatUSD(amount: number, fractionDigits = 2): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(safe);
}

/**
 * Formats gram weight cleanly for Indonesian locale (e.g., 0.5 -> "0,5 gram").
 */
export function formatGramsLabel(grams: number): string {
  const formatted = new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 4,
  }).format(grams);
  return `${formatted} gram`;
}

/**
 * Parses user decimal input supporting both "." and "," without returning NaN.
 */
export function parseDecimalInput(raw: string): number {
  const normalized = raw.trim().replace(",", ".");
  if (!normalized) return 0;
  const parsed = Number(normalized);
  if (!Number.isFinite(parsed) || parsed < 0) return 0;
  return parsed;
}

/**
 * Formats an ISO timestamp into a compact Indonesian date/time label (e.g., "1 Des, 16:00 WIB").
 */
export function formatTimestampId(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "Baru saja";
  const formatted = new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
  return formatted.replace(".", ":");
}
