"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

const PRICING_PLANS = [
  {
    name: "Free",
    tagline: "Trial 3 Hari",
    monthlyPrice: "Rp 0",
    yearlyPrice: "Rp 0",
    discountBadge: null,
    yearlyNote: "Gratis 3 hari, tanpa kartu kredit",
    monthlyNote: "Gratis 3 hari, tanpa kartu kredit",
    ctaLabel: "Coba Gratis 3 Hari",
    isFree: true,
    isPopular: false,
    features: [
      "URL MCP saja (tanpa model AI in-app)",
      "2 platform (TikTok Shop & Shopee)",
      "Maks. 300 request MCP",
      "Auto-nonaktif setelah 3 hari",
    ],
  },
  {
    name: "Starter",
    tagline: "MCP Only (BYO-AI)",
    monthlyPrice: "Rp 79rb",
    yearlyPrice: "Rp 59rb",
    discountBadge: "Hemat 25%",
    yearlyNote: "Ditagih Rp 708rb / tahun",
    monthlyNote: "Ditagih bulanan",
    ctaLabel: "Mulai Sekarang",
    isFree: false,
    isPopular: false,
    features: [
      "URL MCP saja (pakai AI klien sendiri)",
      "2 platform (TikTok Shop & Shopee)",
      "Impor laporan CSV / XLSX",
      "Ringkasan pipeline & margin bulanan",
      "Nol biaya token LLM dari platform",
    ],
  },
  {
    name: "Growth",
    tagline: "AI Hemat + BYOK",
    monthlyPrice: "Rp 229rb",
    yearlyPrice: "Rp 179rb",
    discountBadge: "Hemat 22%",
    yearlyNote: "Ditagih Rp 2,15jt / tahun",
    monthlyNote: "Ditagih bulanan",
    ctaLabel: "Mulai Sekarang",
    isFree: false,
    isPopular: true,
    features: [
      "4 platform + Chatbot AI in-app",
      "Model hemat dengan kuota terkelola",
      "Bisa pakai API key sendiri",
      "Akses penuh 5 tool MCP",
      "Kalkulasi HPP & margin akurat",
    ],
  },
  {
    name: "Scale",
    tagline: "Multi-Model + Fallback",
    monthlyPrice: "Rp 499rb",
    yearlyPrice: "Rp 399rb",
    discountBadge: "Hemat 20%",
    yearlyNote: "Ditagih Rp 4,79jt / tahun",
    monthlyNote: "Ditagih bulanan",
    ctaLabel: "Mulai Sekarang",
    isFree: false,
    isPopular: false,
    features: [
      "Semua segmen: Seller, Affiliate & Ads",
      "Akses model Pro + kuota terukur",
      "Auto-fallback ke model hemat",
      "Bisa pakai API key sendiri",
      "Audit riwayat impor & Top-Up Token",
    ],
  },
] as const;

export function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section
      className="w-full bg-[#FFFFFF] py-16 md:py-18 px-6 md:px-12 flex flex-col items-center border-b border-[rgba(14,58,130,0.12)] overflow-x-clip"
      id="pricing"
    >
      <h2 className="font-headline text-4xl md:text-5xl font-medium text-[#07152E] text-center">
        Harga{" "}
        <span className="font-cormorant italic font-semibold text-[#1E56B0]">
          transparan
        </span>
      </h2>
      <p className="text-sm md:text-base text-[#2C4F8A]/85 mt-3 text-center max-w-lg">
        Mulai dengan uji coba gratis 3 hari (URL MCP saja, 2 platform, batas
        kuota). Harga tahunan sudah termasuk diskon arus kas.
      </p>

      {/* Navy Toggle Pill */}
      <div
        className="mt-8 flex items-center bg-[#0E3A82] rounded-full p-1 w-fit mx-auto cursor-pointer select-none"
        onClick={() => setIsYearly(!isYearly)}
        role="group"
        aria-label="Pilih periode tagihan"
      >
        <button
          type="button"
          className={`px-5 py-1.5 rounded-full text-sm font-medium transition-colors duration-300 cursor-pointer ${
            !isYearly ? "bg-[#FFFFFF] text-[#0E3A82]" : "text-[#E8F1FF]"
          }`}
          onClick={(e) => {
            e.stopPropagation();
            setIsYearly(false);
          }}
        >
          Bulanan
        </button>
        <button
          type="button"
          className={`px-5 py-1.5 rounded-full text-sm font-medium transition-colors duration-300 cursor-pointer inline-flex items-center gap-2 ${
            isYearly ? "bg-[#FFFFFF] text-[#0E3A82]" : "text-[#E8F1FF]"
          }`}
          onClick={(e) => {
            e.stopPropagation();
            setIsYearly(true);
          }}
        >
          <span>Tahunan</span>
          <span
            className={`text-[10px] font-semibold px-2 py-0.5 rounded-full transition-colors ${
              isYearly
                ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
                : "bg-emerald-500 text-white"
            }`}
          >
            Hemat s/d 25%
          </span>
        </button>
      </div>

      <div className="max-w-[1200px] mx-auto w-full mt-10 md:mt-12 flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-3 md:pb-0 -mx-6 px-6 md:mx-auto md:px-0">
        {PRICING_PLANS.map((plan) => (
          <div
            key={plan.name}
            className={`w-[80vw] max-w-[300px] md:w-auto md:max-w-none shrink-0 snap-center flex flex-col border-[2px] ${
              plan.isPopular
                ? "border-[#0E3A82] hover:border-[#07152E]"
                : "border-[rgba(14,58,130,0.18)] hover:border-[rgba(14,58,130,0.38)]"
            } rounded-2xl p-6 bg-[#FFFFFF] transition-colors relative`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-headline text-2xl font-medium text-[#07152E]">
                  {plan.name}
                </h3>
                <p className="text-[11px] font-medium text-[#4B6084] mt-0.5">
                  {plan.tagline}
                </p>
              </div>
              {plan.isPopular && (
                <span className="font-spec text-[10px] bg-[#E9F1FC] border border-[#0E3A82]/35 rounded-full px-2.5 py-0.5 text-[#0E3A82] whitespace-nowrap">
                  Populer
                </span>
              )}
            </div>

            <div className="mt-5 min-h-[60px]">
              {isYearly && plan.discountBadge && (
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium text-red-600/85 line-through decoration-red-500 decoration-[1.5px]">
                    {plan.monthlyPrice}
                  </span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {plan.discountBadge}
                  </span>
                </div>
              )}
              <div className="flex items-baseline gap-1.5">
                <span className="font-headline text-4xl font-semibold text-[#0E3A82]">
                  {isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                </span>
                {!plan.isFree && (
                  <span className="text-xs text-[#4B6084]">/ bulan</span>
                )}
              </div>
            </div>
            <p className="text-[#4B6084] text-xs mt-1">
              {isYearly ? plan.yearlyNote : plan.monthlyNote}
            </p>

            <hr className="border-t border-[rgba(14,58,130,0.14)] w-full my-5" />

            <ul className="flex flex-col gap-2.5 grow">
              {plan.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-xs text-[#0F2B5C]/85 leading-relaxed"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#0E3A82] shrink-0 mt-0.5"
                    strokeWidth={1.75}
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/daftar"
              className={`mt-8 w-full text-center text-xs font-medium py-2.5 rounded-full transition-colors ${
                plan.isFree
                  ? "border border-[#0E3A82] text-[#0E3A82] hover:bg-[#E9F1FC]"
                  : "bg-[#0E3A82] text-[#FFFFFF] hover:bg-[#174E9E]"
              }`}
            >
              {plan.ctaLabel}
            </Link>
          </div>
        ))}
      </div>

      {/* Clean 2-Column Add-On & Custom Services Footer */}
      <div className="max-w-[1200px] mx-auto w-full mt-10 pt-7 border-t border-[rgba(14,58,130,0.14)] grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#07152E]">
            Add-On Top-Up Kredit Token
          </p>
          <p className="text-xs text-[#4B6084] leading-relaxed">
            Butuh kuota ekstra untuk Chatbot Analisis Data? Tersedia pilihan{" "}
            <span className="font-medium text-[#0E3A82]">
              Rp 50rb / Rp 100rb
            </span>
            .
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#07152E]">
              Custom Web &amp; Custom Web + MCP Privat
            </p>
            <p className="text-xs text-[#4B6084] leading-relaxed">
              Biaya mengikuti ruang lingkup proyek.{" "}
              <span className="text-[#6B7E9D]">HYPERION ERP: Coming Soon.</span>
            </p>
          </div>
          <Link
            href="#newsletter"
            className="text-xs font-medium text-[#0E3A82] hover:underline underline-offset-4 shrink-0"
          >
            Diskusi Proyek →
          </Link>
        </div>
      </div>

      <p className="mt-6 text-[11px] text-[#6B7E9D] text-center">
        Harga di atas merupakan rencana estimasi prototype.
      </p>
    </section>
  );
}
