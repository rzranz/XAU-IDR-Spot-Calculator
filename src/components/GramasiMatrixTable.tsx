"use client";

import { ArrowRight, Table2 } from "lucide-react";
import {
  GRAM_PRESETS,
  KARAT_OPTIONS,
  calculateGoldValueIdr,
  formatGramsLabel,
  formatIDR,
} from "@/lib/goldMath";

interface GramasiMatrixTableProps {
  spotIdrPerGram: number;
}

export function GramasiMatrixTable({
  spotIdrPerGram,
}: GramasiMatrixTableProps) {
  return (
    <section
      id="tabel-gramasi"
      aria-label="Tabel Harga Berdasarkan Gramasi dan Karat"
      className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 border border-amber-200/80 text-amber-700">
            <Table2 className="h-4.5 w-4.5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Referensi Cepat Pecahan Gramasi
            </h2>
            <p className="text-xs text-slate-500">
              Estimasi nilai dasar emas spot untuk pecahan 0,5 gram hingga 100
              gram
            </p>
          </div>
        </div>

        <span className="inline-flex sm:hidden items-center gap-1 text-[11px] font-medium text-slate-400">
          Geser tabel <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </span>
      </div>

      <div className="rounded-xl border border-slate-200/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[580px] text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/90 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="sticky left-0 z-10 bg-slate-50 py-3.5 pl-4 pr-3 border-r border-slate-200/80 shadow-[2px_0_6px_-2px_rgba(15,23,42,0.06)]">
                  Gramasi
                </th>
                {KARAT_OPTIONS.map((karat) => (
                  <th
                    key={karat.key}
                    className={`py-3.5 px-4 text-right whitespace-nowrap ${
                      karat.key === "24k"
                        ? "bg-amber-50 text-amber-900"
                        : ""
                    }`}
                  >
                    {karat.label}{" "}
                    <span className="font-normal text-[11px] opacity-80">
                      ({karat.key === "24k" ? "Murni" : karat.displayPurity})
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
              {GRAM_PRESETS.map((grams) => (
                <tr key={grams} className="group hover:bg-slate-50/80">
                  <td className="sticky left-0 z-10 bg-white group-hover:bg-slate-50 py-3.5 pl-4 pr-3 font-semibold text-slate-900 whitespace-nowrap border-r border-slate-200/80 shadow-[2px_0_6px_-2px_rgba(15,23,42,0.06)] tabular-nums">
                    {formatGramsLabel(grams)}
                  </td>
                  {KARAT_OPTIONS.map((karat) => {
                    const value = calculateGoldValueIdr(
                      spotIdrPerGram,
                      grams,
                      karat.nominalPercent
                    );
                    return (
                      <td
                        key={karat.key}
                        className={`py-3.5 px-4 text-right whitespace-nowrap tabular-nums ${
                          karat.key === "24k"
                            ? "bg-amber-50/50 font-semibold text-slate-900"
                            : "font-medium text-slate-700"
                        }`}
                      >
                        {formatIDR(value)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
