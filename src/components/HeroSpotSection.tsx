"use client";

import { Calculator, Coins, DollarSign, Globe2, Table2 } from "lucide-react";
import {
  KARAT_OPTIONS,
  TROY_OZ_IN_GRAMS,
  calculateGoldValueIdr,
  formatIDR,
  formatUSD,
} from "@/lib/goldMath";

interface HeroSpotSectionProps {
  xauUsdOz: number;
  usdIdr: number;
  spotIdrPerGram: number;
  updatedLabel: string;
  isManualMode: boolean;
}

export function HeroSpotSection({
  xauUsdOz,
  usdIdr,
  spotIdrPerGram,
  updatedLabel,
  isManualMode,
}: HeroSpotSectionProps) {
  const usdPerGram = xauUsdOz / TROY_OZ_IN_GRAMS;
  const idrPerTroyOz = xauUsdOz * usdIdr;
  const usdPerKg = usdPerGram * 1000;
  const idrPerKg = spotIdrPerGram * 1000;

  const globalUnits = [
    {
      label: "Per Gram",
      usd: formatUSD(usdPerGram, 2),
      idr: formatIDR(spotIdrPerGram),
    },
    {
      label: "Per Troy Oz",
      usd: formatUSD(xauUsdOz, 2),
      idr: formatIDR(idrPerTroyOz),
    },
    {
      label: "Per Kilogram",
      usd: formatUSD(usdPerKg, 2),
      idr: formatIDR(idrPerKg),
    },
  ];

  const secondaryKarats = KARAT_OPTIONS.filter((k) => k.key !== "24k");

  return (
    <section
      aria-label="Harga Emas Spot Dunia"
      className="relative overflow-hidden bg-slate-900 text-white"
    >
      {/* Subtle architectural grid & warm champagne glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:36px_36px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-10 h-[360px] w-[420px] rounded-full bg-amber-500/15 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Copy + CTAs + Global Unit Matrix */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                <Coins className="h-3.5 w-3.5" aria-hidden="true" />
                {isManualMode
                  ? "Mode Simulasi Kurs Manual"
                  : "Konverter Spot XAU/USD → IDR"}
              </span>

              <h1 className="mt-4 text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.15] text-white">
                Konversi Harga Emas Dunia{" "}
                <span className="text-amber-400">ke Rupiah Secara Instan</span>
              </h1>

              <p className="mt-3 max-w-xl text-sm sm:text-base text-slate-300 leading-relaxed">
                Hitung nilai wajar emas murni dari pasar global (Troy Ounce) ke
                satuan gram dalam Rupiah—lengkap dengan simulasi kadar karat dan
                kurs manual.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href="#kalkulator"
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-sm transition-colors hover:bg-amber-400"
                >
                  <Calculator className="h-4 w-4" aria-hidden="true" />
                  Buka Kalkulator
                </a>
                <a
                  href="#tabel-gramasi"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <Table2
                    className="h-4 w-4 text-amber-300"
                    aria-hidden="true"
                  />
                  Pecahan Gramasi
                </a>
              </div>
            </div>

            {/* Global Unit Table & Live Reference Cards */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 pt-1">
              <div className="md:col-span-7 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                    Konversi Satuan Global
                  </span>
                  <span className="text-[11px] text-slate-400 tabular-nums">
                    24K / Murni
                  </span>
                </div>
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      <th className="pb-2 pr-2">Satuan</th>
                      <th className="pb-2 px-2 text-right">USD</th>
                      <th className="pb-2 pl-2 text-right">IDR</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-xs sm:text-[13px]">
                    {globalUnits.map((unit) => (
                      <tr key={unit.label}>
                        <td className="py-2.5 pr-2 font-medium text-slate-200 whitespace-nowrap">
                          {unit.label}
                        </td>
                        <td className="py-2.5 px-2 text-right text-slate-300 tabular-nums whitespace-nowrap">
                          {unit.usd}
                        </td>
                        <td className="py-2.5 pl-2 text-right font-semibold text-white tabular-nums whitespace-nowrap">
                          {unit.idr}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="md:col-span-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 backdrop-blur-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Spot XAU / USD
                    </span>
                    <Globe2
                      className="h-3.5 w-3.5 text-amber-400"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="tabular-nums text-lg sm:text-xl font-bold text-white">
                      {formatUSD(xauUsdOz, 2)}
                    </span>
                    <span className="text-[11px] text-slate-400">/ oz t</span>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 backdrop-blur-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Kurs USD / IDR
                    </span>
                    <DollarSign
                      className="h-3.5 w-3.5 text-emerald-400"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="tabular-nums text-lg sm:text-xl font-bold text-white">
                      {formatIDR(usdIdr)}
                    </span>
                    <span className="text-[11px] text-slate-400">/ USD</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Original Featured 24K + 3-Col Karat Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-5 text-slate-900 shadow-2xl">
              <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-slate-100">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Nilai Wajar per 1 Gram
                  </div>
                  <div className="text-xs font-semibold text-slate-700 mt-0.5 tabular-nums">
                    {isManualMode ? "Simulasi Kurs Manual" : updatedLabel}
                  </div>
                </div>

                {isManualMode ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-1 text-[11px] font-semibold text-amber-800">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                    Manual
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Live Spot
                  </span>
                )}
              </div>

              {/* Featured 24K Pure Gold Block */}
              <div className="mt-4 rounded-xl border border-amber-200 bg-gradient-to-br from-amber-50 to-amber-50/40 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-amber-700 px-2 py-0.5 text-xs font-bold text-white">
                    24K • Emas Murni
                  </span>
                  <span className="tabular-nums text-xs font-semibold text-amber-800">
                    99,9%
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap items-baseline gap-x-1.5">
                  <span className="tabular-nums text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                    {formatIDR(spotIdrPerGram)}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    / gram
                  </span>
                </div>
              </div>

              {/* 3-Column Secondary Karat Strip */}
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {secondaryKarats.map((karat) => {
                  const perGram = calculateGoldValueIdr(
                    spotIdrPerGram,
                    1,
                    karat.nominalPercent
                  );
                  return (
                    <div
                      key={karat.key}
                      className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-3 flex sm:block items-center justify-between"
                    >
                      <div className="flex items-center gap-1.5 sm:justify-between">
                        <span className="text-xs font-bold text-slate-800">
                          {karat.label}
                        </span>
                        <span className="tabular-nums text-[11px] text-slate-400">
                          {karat.displayPurity}
                        </span>
                      </div>
                      <div className="sm:mt-1.5 tabular-nums text-sm font-bold text-slate-900">
                        {formatIDR(perGram)}
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="mt-3.5 text-[11px] text-slate-400 leading-relaxed">
                *Acuan pasar spot internasional sebelum biaya cetak, pajak, dan
                spread toko lokal.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
