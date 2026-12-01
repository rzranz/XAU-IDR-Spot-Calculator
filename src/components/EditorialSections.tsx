"use client";

import { useState } from "react";
import {
  ChevronDown,
  Clock,
  Layers,
  Scale,
  SlidersHorizontal,
} from "lucide-react";
import { TROY_OZ_IN_GRAMS, formatIDR, formatUSD } from "@/lib/goldMath";

interface EditorialSectionsProps {
  xauUsdOz: number;
  usdIdr: number;
  spotIdrPerGram: number;
}

const METHODOLOGY_CARDS = [
  {
    icon: Scale,
    title: "Presisi Troy Ounce",
    description:
      "Pasar spot dunia menggunakan 1 Troy Ounce = 31,1034768 gram, bukan avoirdupois ounce (28,35 g).",
  },
  {
    icon: Layers,
    title: "Kadar Karat Fleksibel",
    description:
      "Bandingkan nilai 24K (99,9%), 22K (91,6%), 18K (75%), 14K (58,5%), atau masukkan kadar kustom 1%–100%.",
  },
  {
    icon: Clock,
    title: "Ringan via Edge CDN",
    description:
      "Data spot XAU/USD dan kurs USD/IDR di-cache 15 menit di Vercel Edge CDN agar respons tetap instan.",
  },
  {
    icon: SlidersHorizontal,
    title: "Simulasi & Fallback",
    description:
      "Uji skenario perubahan kurs Rupiah atau harga emas dunia secara manual kapan pun dibutuhkan.",
  },
] as const;

const FAQS = [
  {
    q: "Mengapa pembagi yang digunakan adalah 31,1034768 gram?",
    a: "Perdagangan emas internasional (XAU/USD) memakai satuan Troy Ounce (oz t). Satu troy ounce secara tepat setara dengan 31,1034768 gram, berbeda dengan ounce biasa sebesar 28,3495 gram.",
  },
  {
    q: "Mengapa hasil konversi spot berbeda dari harga Antam, UBS, atau toko emas?",
    a: "Kalkulator ini menghitung nilai dasar emas murni berdasarkan pasar spot global. Produk fisik di Indonesia mencakup biaya cetak/sertifikat, pajak (PPh/PPN), serta margin jual-beli masing-masing gerai.",
  },
  {
    q: "Seberapa sering kurs USD/IDR dan harga XAU/USD diperbarui?",
    a: "API internal kami menyegarkan data setiap 15 menit melalui Vercel Edge Cache (s-maxage=900) sehingga Anda tetap mendapat data terbaru tanpa membebani kuota penyedia data.",
  },
  {
    q: "Kapan sebaiknya menggunakan mode Simulasi Kurs Manual?",
    a: "Gunakan mode manual saat Anda ingin menguji skenario 'bagaimana jika' kurs Rupiah atau harga emas dunia naik/turun, atau sebagai cadangan ketika penyedia API eksternal sedang gangguan.",
  },
] as const;

export function EditorialSections({
  xauUsdOz,
  usdIdr,
  spotIdrPerGram,
}: EditorialSectionsProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* Transparent Formula Callout (Unique to XAU-IDR Spot Calculator) */}
      <section
        aria-label="Transparansi Rumus Perhitungan"
        className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 space-y-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-700">
              Transparansi Perhitungan
            </span>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              Rumus Terbuka, Tanpa Biaya Tersembunyi
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Setiap angka pada kalkulator dihitung langsung dari harga spot
              XAU/USD dibagi konstanta Troy Ounce, lalu dikalikan kurs USD/IDR
              yang aktif saat ini.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Kalkulasi Langsung (1 Gram 24K)
              </div>
              <div className="tabular-nums text-xs sm:text-sm font-mono text-slate-700 break-words leading-relaxed">
                ({formatUSD(xauUsdOz, 2)} ÷ {TROY_OZ_IN_GRAMS}) ×{" "}
                {formatIDR(usdIdr)}
              </div>
              <div className="mt-2 pt-2 border-t border-slate-200/80 flex items-baseline justify-between gap-2">
                <span className="text-xs font-medium text-slate-500">
                  Nilai Dasar / Gram
                </span>
                <span className="tabular-nums text-lg sm:text-xl font-bold text-amber-700">
                  {formatIDR(spotIdrPerGram)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Strip (4 cards) */}
      <section aria-label="Di Balik Angka Konversi">
        <div className="mb-4">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-700">
            Cara Kerja
          </span>
          <h2 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Di Balik Angka Konversi
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {METHODOLOGY_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-amber-300/80"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 border border-amber-200/80 text-amber-700">
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 text-sm font-bold text-slate-900">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" aria-label="Pertanyaan yang Sering Diajukan" className="scroll-mt-20">
        <div className="mb-4">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-700">
            Tanya Jawab
          </span>
          <h2 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Pertanyaan yang Sering Diajukan
          </h2>
        </div>

        <div className="space-y-2.5">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-4 sm:px-5 py-3.5 text-left text-xs sm:text-sm font-semibold text-slate-900 hover:bg-slate-50/80 cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                      isOpen ? "rotate-180 text-amber-700" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 bg-slate-50/50 px-4 sm:px-5 py-3.5 text-xs sm:text-sm leading-relaxed text-slate-600">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
