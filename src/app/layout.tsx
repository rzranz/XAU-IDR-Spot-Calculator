import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "XAU-IDR Spot Calculator | Harga Emas Dunia per Gram (Rupiah)",
  description:
    "Konversi otomatis harga emas spot dunia (XAU/USD) ke harga per gram dalam Rupiah (IDR), lengkap dengan kalkulator gramasi, kadar karat (24K, 22K, 18K, 14K), dan simulasi kurs manual.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakartaSans.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#F8FAFC] text-[#0F172A] font-sans">
        {children}
      </body>
    </html>
  );
}
