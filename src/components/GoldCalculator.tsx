"use client";

import { useState } from "react";
import {
  Calculator,
  ChevronDown,
  RotateCcw,
  SlidersHorizontal,
} from "lucide-react";
import {
  GRAM_PRESETS,
  KARAT_OPTIONS,
  type KaratKey,
  calculateGoldValueIdr,
  formatIDR,
  parseDecimalInput,
} from "@/lib/goldMath";

interface GoldCalculatorProps {
  spotIdrPerGram: number;
  xauUsdOz: number;
  usdIdr: number;
  isManualMode: boolean;
  onManualChange: (xauUsdOz: number, usdIdr: number) => void;
  onResetToLive: () => void;
}

export function GoldCalculator({
  spotIdrPerGram,
  xauUsdOz,
  usdIdr,
  isManualMode,
  onManualChange,
  onResetToLive,
}: GoldCalculatorProps) {
  const [gramsInput, setGramsInput] = useState<string>("1");
  const [selectedKarat, setSelectedKarat] = useState<KaratKey>("24k");
  const [customPurityInput, setCustomPurityInput] = useState<string>("85");
  const [isOverrideOpen, setIsOverrideOpen] = useState<boolean>(isManualMode);

  const [manualXauInput, setManualXauInput] = useState<string>(
    xauUsdOz.toFixed(2)
  );
  const [manualIdrInput, setManualIdrInput] = useState<string>(
    Math.round(usdIdr).toString()
  );

  const handleToggleOverride = () => {
    const nextOpen = !isOverrideOpen;
    if (nextOpen && !isManualMode) {
      setManualXauInput(xauUsdOz.toFixed(2));
      setManualIdrInput(Math.round(usdIdr).toString());
    }
    setIsOverrideOpen(nextOpen);
  };

  const handleManualXauChange = (value: string) => {
    setManualXauInput(value);
    const parsedXau = parseDecimalInput(value);
    const parsedIdr = parseDecimalInput(manualIdrInput) || usdIdr;
    if (parsedXau > 0 && parsedIdr > 0) {
      onManualChange(parsedXau, parsedIdr);
    }
  };

  const handleManualIdrChange = (value: string) => {
    setManualIdrInput(value);
    const parsedIdr = parseDecimalInput(value);
    const parsedXau = parseDecimalInput(manualXauInput) || xauUsdOz;
    if (parsedXau > 0 && parsedIdr > 0) {
      onManualChange(parsedXau, parsedIdr);
    }
  };

  const grams = parseDecimalInput(gramsInput);
  const activeOption = KARAT_OPTIONS.find((k) => k.key === selectedKarat);
  const activePurityPercent =
    selectedKarat === "custom"
      ? Math.min(100, Math.max(1, parseDecimalInput(customPurityInput) || 0))
      : activeOption?.nominalPercent ?? 100;

  const estimatedTotal = calculateGoldValueIdr(
    spotIdrPerGram,
    grams,
    activePurityPercent
  );

  const activeKaratLabel =
    selectedKarat === "custom"
      ? `Custom (${activePurityPercent}%)`
      : `${activeOption?.label} (${activeOption?.displayPurity})`;

  return (
    <section
      id="kalkulator"
      aria-label="Kalkulator Konversi Emas"
      className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm"
    >
      <div className="flex items-center gap-3 mb-5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 border border-amber-200/80 text-amber-700">
          <Calculator className="h-4.5 w-4.5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-sm sm:text-base font-bold text-slate-900">
            Simulasi Berat & Kadar Kemurnian
          </h2>
          <p className="text-xs text-slate-500">
            Ubah gramasi atau persentase karat untuk melihat estimasi nilai
            secara real-time
          </p>
        </div>
      </div>

      {/* Weight Input + Quick-Select Chips */}
      <div className="space-y-3">
        <label
          htmlFor="gold-grams-input"
          className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-500"
        >
          Berat Emas (Gram)
        </label>
        <div className="relative">
          <input
            id="gold-grams-input"
            type="text"
            inputMode="decimal"
            value={gramsInput}
            onChange={(e) => setGramsInput(e.target.value)}
            placeholder="0.5"
            className="tabular-nums w-full min-h-[48px] rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 pr-16 text-lg font-bold text-slate-900 placeholder:text-slate-400 transition-colors focus:border-amber-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-600/15"
          />
          <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm font-semibold text-slate-400">
            gram
          </span>
        </div>

        {/* Quick-Select Pills: balanced 4x2 grid on mobile, 8-col row on sm+ */}
        <div
          className="grid grid-cols-4 sm:grid-cols-8 gap-2"
          role="group"
          aria-label="Pilih cepat berat gram"
        >
          {GRAM_PRESETS.map((preset) => {
            const isSelected = grams === preset;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => setGramsInput(preset.toString())}
                className={`tabular-nums min-h-[38px] rounded-lg px-2 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? "bg-amber-700 text-white shadow-xs"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200/80"
                }`}
              >
                {preset}g
              </button>
            );
          })}
        </div>
      </div>

      {/* Karat Segmented Control */}
      <div className="mt-6 space-y-3">
        <span className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-500">
          Kadar Kemurnian (Karat)
        </span>
        <div
          className="grid grid-cols-2 sm:grid-cols-5 gap-2.5"
          role="group"
          aria-label="Pilih kadar karat emas"
        >
          {KARAT_OPTIONS.map((option) => {
            const isActive = selectedKarat === option.key;
            return (
              <button
                key={option.key}
                type="button"
                onClick={() => setSelectedKarat(option.key)}
                className={`flex flex-col items-center justify-center min-h-[56px] rounded-xl border px-3 py-2 text-center transition-all cursor-pointer ${
                  isActive
                    ? "border-amber-700 bg-amber-50 text-amber-900 shadow-xs ring-1 ring-amber-700/20"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <span className="text-sm font-bold">{option.label}</span>
                <span className="tabular-nums text-[11px] font-medium text-slate-500">
                  {option.displayPurity}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setSelectedKarat("custom")}
            className={`col-span-2 sm:col-span-1 flex flex-row sm:flex-col items-center justify-center gap-1.5 sm:gap-0 min-h-[46px] sm:min-h-[56px] rounded-xl border px-3 py-2 text-center transition-all cursor-pointer ${
              selectedKarat === "custom"
                ? "border-amber-700 bg-amber-50 text-amber-900 shadow-xs ring-1 ring-amber-700/20"
                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            <span className="text-sm font-bold">Custom</span>
            <span className="text-[11px] font-medium text-slate-500">
              (1% – 100%)
            </span>
          </button>
        </div>

        {selectedKarat === "custom" && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/60 p-3.5">
            <label
              htmlFor="custom-purity-input"
              className="text-xs font-semibold text-amber-900"
            >
              Persentase Kemurnian
            </label>
            <div className="relative w-32">
              <input
                id="custom-purity-input"
                type="text"
                inputMode="decimal"
                value={customPurityInput}
                onChange={(e) => setCustomPurityInput(e.target.value)}
                placeholder="85"
                className="tabular-nums w-full min-h-[38px] rounded-lg border border-amber-300 bg-white px-3 py-1.5 pr-7 text-sm font-bold text-slate-900 focus:border-amber-700 focus:outline-none"
              />
              <span className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center text-xs font-semibold text-slate-500">
                %
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Output Box */}
      <div className="mt-6 rounded-xl border border-amber-200/90 bg-gradient-to-br from-amber-50/90 to-amber-50/40 p-4 sm:p-5">
        <div className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-amber-800">
          Estimasi Total Nilai
        </div>
        <div className="mt-1 tabular-nums text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 break-words">
          {formatIDR(estimatedTotal)}
        </div>
        <div className="mt-1.5 text-xs text-slate-600 tabular-nums leading-relaxed">
          {grams} gram × {activeKaratLabel} • {formatIDR(spotIdrPerGram)}/gr
        </div>
      </div>

      {/* Mode Override Manual Accordion */}
      <div className="mt-5 border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={handleToggleOverride}
          aria-expanded={isOverrideOpen}
          className="flex w-full min-h-[40px] items-center justify-between gap-2 text-left text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-900 cursor-pointer"
        >
          <span className="inline-flex items-center gap-2">
            <SlidersHorizontal
              className="h-4 w-4 text-amber-700 shrink-0"
              aria-hidden="true"
            />
            <span>Simulasi Kurs & Spot Manual</span>
          </span>
          <ChevronDown
            className={`h-4 w-4 text-slate-400 shrink-0 transition-transform ${
              isOverrideOpen ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {isOverrideOpen && (
          <div className="mt-3 space-y-4 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
            <p className="text-xs text-slate-500 leading-relaxed">
              Ubah nilai di bawah untuk menyimulasikan skenario harga spot atau
              kurs USD/IDR. Seluruh kalkulator dan tabel ikut diperbarui.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="manual-xau-input"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  Spot XAU/USD ($ / oz t)
                </label>
                <input
                  id="manual-xau-input"
                  type="text"
                  inputMode="decimal"
                  value={isManualMode ? manualXauInput : xauUsdOz.toFixed(2)}
                  onChange={(e) => handleManualXauChange(e.target.value)}
                  className="tabular-nums w-full min-h-[42px] rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-900 focus:border-amber-600 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="manual-idr-input"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  Kurs USD/IDR (Rp)
                </label>
                <input
                  id="manual-idr-input"
                  type="text"
                  inputMode="decimal"
                  value={
                    isManualMode ? manualIdrInput : Math.round(usdIdr).toString()
                  }
                  onChange={(e) => handleManualIdrChange(e.target.value)}
                  className="tabular-nums w-full min-h-[42px] rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-900 focus:border-amber-600 focus:outline-none"
                />
              </div>
            </div>

            {isManualMode && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onResetToLive}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset ke Data Live
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
