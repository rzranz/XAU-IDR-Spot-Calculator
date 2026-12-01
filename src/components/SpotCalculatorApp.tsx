"use client";

import { useState } from "react";
import { AlertTriangle, Coins, RefreshCw } from "lucide-react";
import {
  DEFAULT_FALLBACK_RATES,
  type GoldPriceApiResponse,
  calculateSpotIdrPerGram,
  formatTimestampId,
} from "@/lib/goldMath";
import { HeroSpotSection } from "@/components/HeroSpotSection";
import { GoldCalculator } from "@/components/GoldCalculator";
import { GramasiMatrixTable } from "@/components/GramasiMatrixTable";
import { EditorialSections } from "@/components/EditorialSections";

interface SpotCalculatorAppProps {
  initialData: GoldPriceApiResponse | null;
}

export function SpotCalculatorApp({ initialData }: SpotCalculatorAppProps) {
  const [liveData, setLiveData] = useState<GoldPriceApiResponse | null>(
    initialData
  );
  const [isFetching, setIsFetching] = useState<boolean>(false);
  const [fetchError, setFetchError] = useState<boolean>(!initialData);

  const [isManualMode, setIsManualMode] = useState<boolean>(!initialData);
  const [manualRates, setManualRates] = useState<{
    xauUsdOz: number;
    usdIdr: number;
  }>({
    xauUsdOz:
      initialData?.data.xau_usd_oz ?? DEFAULT_FALLBACK_RATES.xauUsdOz,
    usdIdr: initialData?.data.usd_idr ?? DEFAULT_FALLBACK_RATES.usdIdr,
  });

  const activeXauUsdOz = isManualMode
    ? manualRates.xauUsdOz
    : liveData?.data.xau_usd_oz ?? DEFAULT_FALLBACK_RATES.xauUsdOz;

  const activeUsdIdr = isManualMode
    ? manualRates.usdIdr
    : liveData?.data.usd_idr ?? DEFAULT_FALLBACK_RATES.usdIdr;

  const activeSpotIdrPerGram = calculateSpotIdrPerGram(
    activeXauUsdOz,
    activeUsdIdr
  );

  const handleManualChange = (xauUsdOz: number, usdIdr: number) => {
    setIsManualMode(true);
    setManualRates({ xauUsdOz, usdIdr });
  };

  const handleRefreshLive = async () => {
    setIsFetching(true);
    try {
      const res = await fetch("/api/gold-price");
      if (!res.ok) throw new Error("Failed to refresh");
      const json = (await res.json()) as GoldPriceApiResponse;
      if (json.status === "success") {
        setLiveData(json);
        setFetchError(false);
        setIsManualMode(false);
      } else {
        setFetchError(true);
      }
    } catch {
      setFetchError(true);
    } finally {
      setIsFetching(false);
    }
  };

  const handleResetToLive = () => {
    if (liveData) {
      setIsManualMode(false);
      setFetchError(false);
    } else {
      void handleRefreshLive();
    }
  };

  const updatedLabel = liveData?.meta.updated_at
    ? formatTimestampId(liveData.meta.updated_at)
    : "Fallback";

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-[#F8FAFC] text-[#0F172A]">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-600 text-white shadow-xs">
              <Coins className="h-4.5 w-4.5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <span className="block truncate text-base font-bold tracking-tight text-slate-900">
                XAU-IDR <span className="text-amber-700">Spot</span>
              </span>
              <span className="hidden sm:block text-[11px] font-medium text-slate-500">
                Konverter Emas Spot Global
              </span>
            </div>
          </a>

          <nav
            aria-label="Navigasi Utama"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#kalkulator"
              className="hover:text-amber-700 transition-colors"
            >
              Kalkulator
            </a>
            <a
              href="#tabel-gramasi"
              className="hover:text-amber-700 transition-colors"
            >
              Tabel Gramasi
            </a>
            <a href="#faq" className="hover:text-amber-700 transition-colors">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            {isManualMode ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] sm:text-xs font-semibold text-amber-800 whitespace-nowrap">
                <span className="h-2 w-2 rounded-full bg-amber-500 shrink-0" />
                MANUAL
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] sm:text-xs font-semibold text-emerald-800 whitespace-nowrap tabular-nums">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <span>LIVE</span>
                <span className="hidden sm:inline text-emerald-700/80 font-medium">
                  • {updatedLabel}
                </span>
              </span>
            )}

            <button
              type="button"
              onClick={handleRefreshLive}
              disabled={isFetching}
              title="Perbarui harga live"
              aria-label="Perbarui harga live"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw
                className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
            </button>

            <a
              href="#kalkulator"
              className="hidden sm:inline-flex items-center rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-amber-700 transition-colors"
            >
              Buka Kalkulator
            </a>
          </div>
        </div>
      </header>

      {/* Dark Charcoal-Slate Hero Section */}
      <HeroSpotSection
        xauUsdOz={activeXauUsdOz}
        usdIdr={activeUsdIdr}
        spotIdrPerGram={activeSpotIdrPerGram}
        updatedLabel={updatedLabel}
        isManualMode={isManualMode}
      />

      {/* Main Content: Calculator-First Flow */}
      <main className="mx-auto w-full max-w-6xl flex-1 space-y-10 sm:space-y-12 px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        {fetchError && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3.5 text-xs sm:text-sm text-amber-900"
          >
            <AlertTriangle
              className="h-4 w-4 shrink-0 text-amber-700 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <span className="font-semibold">
                Koneksi ke penyedia data live sedang terganggu.
              </span>{" "}
              Aplikasi otomatis beralih ke <strong>Mode Manual</strong> dengan
              nilai referensi default. Anda dapat mengubah kurs atau mencoba
              muat ulang kapan saja.
            </div>
          </div>
        )}

        {/* 1. Interactive Calculator */}
        <GoldCalculator
          spotIdrPerGram={activeSpotIdrPerGram}
          xauUsdOz={activeXauUsdOz}
          usdIdr={activeUsdIdr}
          isManualMode={isManualMode}
          onManualChange={handleManualChange}
          onResetToLive={handleResetToLive}
        />

        {/* 2. Quick Reference Matrix Table */}
        <GramasiMatrixTable spotIdrPerGram={activeSpotIdrPerGram} />

        {/* 3. Formula Transparency, Methodology, & FAQ */}
        <EditorialSections
          xauUsdOz={activeXauUsdOz}
          usdIdr={activeUsdIdr}
          spotIdrPerGram={activeSpotIdrPerGram}
        />
      </main>

      {/* Clean Light Editorial Footer */}
      <footer className="border-t border-slate-200 bg-white text-slate-600">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-600 text-white">
                <Coins className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <span className="text-sm font-bold text-slate-900">
                  XAU-IDR <span className="text-amber-700">Spot</span>
                </span>
                <span className="block text-[11px] text-slate-400">
                  Konverter Emas Spot Global ke Rupiah
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
              <span>
                Kurs mata uang oleh{" "}
                <a
                  href="https://www.exchangerate-api.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-slate-800 underline decoration-slate-300 underline-offset-2 hover:text-amber-700"
                >
                  Exchange Rate API
                </a>
              </span>
              <span>
                Data spot emas oleh{" "}
                <a
                  href="https://gold-api.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-slate-800 underline decoration-slate-300 underline-offset-2 hover:text-amber-700"
                >
                  Gold-API
                </a>
              </span>
            </div>
          </div>

          <div className="pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-slate-400">
            <p className="leading-relaxed max-w-3xl">
              Disclaimer: Harga yang ditampilkan adalah harga acuan pasar spot
              dunia untuk emas murni (tanpa biaya cetak, PPh/PPN, maupun margin
              toko) dan dapat berbeda dengan harga jual/buyback di Indonesia.
            </p>
            <p className="shrink-0 text-slate-500">© 2026 XAU-IDR Spot</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
