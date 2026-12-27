"use client";

import { useState } from "react";
import {
  Factory,
  Lock,
  Maximize2,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import { HyperionMark } from "./HyperionMark";

const PANELS = [
  {
    id: 0,
    tab: "Arus Kas",
    badge: "Arus Kas & Skala",
    titleStart: "Penghasilan naik, tapi",
    titleAccent: "pengeluaran ikut naik.",
    desc: "Omzet dan pemasukan bertumbuh, tetapi biaya operasional, iklan, dan gaya hidup ikut membengkak, sehingga Anda bingung ke mana uang yang dikerjakan dengan keras itu mengalir.",
    image: "/images/arus-kas.jpg",
    imageAlt: "Timbangan presisi, prisma kristal, dan buku kas biru navy di atas meja marmer",
    topLabel: "Kebocoran Biaya",
    topValue: "+86%",
    topTag: "Perlu Pemisahan Pos",
    bottomLabel: "Sisa Bersih",
    bottomValue: "14%",
    pillText: "Tanpa Kendali Kas",
    PillIcon: ShieldCheck,
    ctaLabel: "Masalah Berikutnya",
    nextId: 1,
  },
  {
    id: 1,
    tab: "Eksekusi",
    badge: "Peluang & Eksekusi",
    titleStart: "Melihat peluang, tapi",
    titleAccent: "buntu saat eksekusi.",
    desc: "Anda tajam membaca celah pasar dan momentum produk lebih dulu, tetapi tanpa data pendukung, SOP, dan sistem kerja yang rapi, peluang berhenti di rencana.",
    image: "/images/eksekusi.jpg",
    imageAlt: "Blok kaca biru bertingkat, bidak ksatria catur perak, pena, dan penggaris baja di atas alas kulit biru navy",
    topLabel: "Tahap Kritis",
    topValue: "Ide → Eksekusi",
    topTag: "SOP Data Terukur",
    bottomLabel: "Status Alur",
    bottomValue: "Tertunda",
    pillText: "Butuh Arsitektur Eksekusi",
    PillIcon: Factory,
    ctaLabel: "Masalah Berikutnya",
    nextId: 2,
  },
  {
    id: 2,
    tab: "Emosi",
    badge: "Emosi & Modal",
    titleStart: "Ingin berinvestasi, tapi",
    titleAccent: "dikuasai emosi.",
    desc: "Dorongan membangun aset sudah ada, namun keputusan alokasi modal masih mudah goyah oleh FOMO, euforia tren, atau kepanikan, bukan disiplin risiko dan angka.",
    image: "/images/emosi.jpg",
    imageAlt: "Jam pasir kristal biru-perak, bandul Newton, dan jurnal kulit biru navy di atas meja marmer",
    topLabel: "Prinsip Utama",
    topValue: "Data > Emosi",
    topTag: "Terukur Secara Angka",
    bottomLabel: "Pendekatan",
    bottomValue: "Rasional",
    pillText: "Disiplin Mengalahkan Emosi",
    PillIcon: TrendingUp,
    ctaLabel: "Masalah Berikutnya",
    nextId: 3,
  },
  {
    id: 3,
    tab: "Lingkaran",
    badge: "Lingkungan & Standar",
    titleStart: "Ingin berkembang, tanpa",
    titleAccent: "lingkaran yang serius.",
    desc: "Ambisi bertumbuh sudah besar, namun lingkungan sekitar belum membahas bisnis, margin, dan strategi modal secara mendalam, membuat perspektif Anda terbatas.",
    image: "/images/lingkaran.jpg",
    imageAlt: "Ruang diskusi privat bernuansa biru navy dan meja marmer di Manhattan",
    topLabel: "Standar Diskusi",
    topValue: "Privat & Tajam",
    topTag: "Berbasis Data Nyata",
    bottomLabel: "Format",
    bottomValue: "Roundtable",
    pillText: "Lingkaran Tanpa Kebisingan",
    PillIcon: Users,
    ctaLabel: "Kembali ke Awal",
    nextId: 0,
  },
] as const;

export function RealitySection() {
  const [activeTab, setActiveTab] = useState(0);
  const current = PANELS[activeTab] ?? PANELS[0];
  const PillIcon = current.PillIcon;

  return (
    <section
      className="max-w-7xl mx-auto px-6 md:px-12 pt-10 pb-16 md:pt-12 md:pb-20 border-b border-[rgba(157,173,213,0.35)]"
      id="reality"
    >
      <div className="text-center max-w-2xl mx-auto mb-8">
        <h2 className="font-headline text-3xl md:text-4xl text-[#0E3A82] font-medium">
          Empat kebocoran utama di balik{" "}
          <span className="font-cormorant italic font-semibold text-[#1E56B0]">
            kerja keras
          </span>
        </h2>
      </div>

      {/* macOS Browser Window (No Laptop Hardware) */}
      <div className="max-w-6xl mx-auto rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[rgba(14,58,130,0.18)] shadow-[0_32px_70px_-24px_rgba(14,58,130,0.22)]">
        {/* macOS Title Bar */}
        <div className="flex items-center justify-between px-4 md:px-5 py-3 bg-[#F3F6FB] border-b border-[rgba(14,58,130,0.12)]">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#FF5F57] inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#FEBC2E] inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#28C840] inline-block" />
          </div>
          <div className="flex items-center gap-2 px-4 md:px-16 py-1 rounded-md bg-[#FFFFFF] border border-[rgba(14,58,130,0.14)] text-xs font-spec text-[#2C4F8A]">
            <Lock className="w-3 h-3 text-[#4A78B8]" />
            <span>hyperion.id/diagnostik</span>
          </div>
          <Maximize2 className="w-3.5 h-3.5 text-[#4A78B8]" />
        </div>

        {/* Window Content */}
        <div className="relative p-3 sm:p-5 md:p-10 bg-gradient-to-br from-[#F8FAFE] via-[#F2F6FC] to-[#E9F0FA]">
          {/* Window Inner Top Header */}
          <div className="flex items-center justify-between gap-2 md:gap-4 mb-4 md:mb-10">
            <div className="flex items-center gap-1.5 md:gap-2.5 shrink-0">
              <div className="w-5 h-5 md:w-7 md:h-7 rounded-md md:rounded-lg bg-[#0E3A82] flex items-center justify-center p-0.5 md:p-1">
                <HyperionMark
                  leftFill="#FFFFFF"
                  rightFill="#FFFFFF"
                  accentFill="#A3CAF9"
                />
              </div>
              <span className="hidden sm:inline font-cinzel text-xs md:text-sm tracking-[0.22em] text-[#0E3A82] font-semibold">
                HYPERION
              </span>
            </div>

            <div className="flex items-center gap-0.5 md:gap-1 p-0.5 md:p-1 rounded-full bg-[#FFFFFF] border border-[rgba(14,58,130,0.18)] shadow-sm overflow-x-auto">
              {PANELS.map((panel) => {
                const active = activeTab === panel.id;
                return (
                  <button
                    key={panel.id}
                    type="button"
                    onClick={() => setActiveTab(panel.id)}
                    className={
                      active
                        ? "px-2 sm:px-3 md:px-4 py-1 md:py-1.5 rounded-full text-[9px] sm:text-[11px] md:text-xs font-medium transition-all bg-[#0E3A82] text-[#FFFFFF] cursor-pointer whitespace-nowrap"
                        : "px-2 sm:px-3 md:px-4 py-1 md:py-1.5 rounded-full text-[9px] sm:text-[11px] md:text-xs font-medium transition-all text-[#2C4F8A] hover:text-[#0E3A82] cursor-pointer whitespace-nowrap"
                    }
                  >
                    {panel.tab}
                  </button>
                );
              })}
            </div>

            <a
              className="hidden sm:inline-flex items-center px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-[#0E3A82] text-[#FFFFFF] text-[10px] md:text-xs font-medium tracking-[0.06em] hover:bg-[#174E9E] transition-colors shrink-0"
              href="#pricing"
            >
              Lihat Solusi
            </a>
          </div>

          <div className="grid grid-cols-12 gap-3 sm:gap-5 lg:gap-10 items-center">
            <div className="col-span-6 space-y-2 sm:space-y-3.5 md:space-y-6">
              <span className="inline-flex items-center gap-1.5 px-2 sm:px-3.5 py-0.5 sm:py-1.5 rounded-full bg-[#FFFFFF] border border-[rgba(14,58,130,0.18)] text-[9px] sm:text-[11px] font-medium text-[#0E3A82]">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#1E56B0] shrink-0" />
                {current.badge}
              </span>
              <h3 className="font-headline text-base sm:text-2xl md:text-[38px] lg:text-[46px] leading-tight lg:leading-[52px] tracking-[0.01em] text-[#0E3A82] font-medium">
                {current.titleStart}{" "}
                <span className="font-cormorant italic font-semibold text-[#1E56B0]">
                  {current.titleAccent}
                </span>
              </h3>
              <p className="text-[10px] sm:text-xs md:text-sm lg:text-base text-[#1B3F7A]/80 leading-relaxed max-w-lg">
                {current.desc}
              </p>
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-3 pt-0.5">
                <button
                  type="button"
                  onClick={() => setActiveTab(current.nextId)}
                  className="inline-flex items-center gap-1.5 sm:gap-3 pl-2.5 sm:pl-5 pr-1 sm:pr-2 py-1 sm:py-2 rounded-full bg-[#0E3A82] text-[#FFFFFF] text-[9px] sm:text-xs font-medium tracking-[0.04em] hover:bg-[#174E9E] transition-colors cursor-pointer"
                >
                  {current.ctaLabel}
                  <span className="w-4 h-4 sm:w-7 sm:h-7 rounded-full bg-[#A3CAF9] text-[#0E3A82] flex items-center justify-center text-[10px] sm:text-sm">
                    {current.nextId === 0 ? "↻" : "→"}
                  </span>
                </button>
                <a
                  className="hidden sm:inline-flex items-center px-4 md:px-5 py-2 md:py-3 rounded-full bg-[#FFFFFF] border border-[rgba(14,58,130,0.2)] text-[#0E3A82] text-[11px] md:text-xs font-medium hover:border-[#0E3A82] transition-colors"
                  href="#mcp"
                >
                  Cara Kerja Sistem
                </a>
              </div>
            </div>

            {/* Right Relevant Luxury Image Card with Floating Callouts */}
            <div className="col-span-6 relative px-0 sm:px-2 md:px-6 py-2 md:py-4">
              <div className="relative rounded-2xl md:rounded-[24px] overflow-hidden border border-[rgba(14,58,130,0.22)] shadow-[0_24px_56px_-18px_rgba(14,58,130,0.32)] aspect-[4/3] bg-[#0E3A82]">
                <img
                  src={current.image}
                  alt={current.imageAlt}
                  className="w-full h-full object-cover"
                />
                {/* Soft navy vignette along bottom edge so white pill badge reads cleanly */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 md:h-28 bg-gradient-to-t from-[#0E3A82]/65 to-transparent"
                />
                <div className="absolute bottom-2 right-2 md:bottom-4 md:right-4 inline-flex items-center gap-1 md:gap-2 px-2 md:px-3.5 py-1 md:py-2 rounded-lg md:rounded-xl bg-[#FFFFFF] text-[#0E3A82] text-[8px] sm:text-[10px] md:text-xs font-medium shadow-lg">
                  <PillIcon className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 text-[#1E56B0] shrink-0" />
                  <span>{current.pillText}</span>
                </div>
              </div>

              {/* Floating Top-Right Callout */}
              <div className="hidden sm:block absolute -top-2 right-0 md:right-2 rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.16)] p-2.5 md:p-4 shadow-[0_18px_40px_-14px_rgba(14,58,130,0.22)] min-w-[120px] md:min-w-[168px]">
                <p className="text-[9px] md:text-[11px] font-spec uppercase tracking-[0.1em] text-[#4A78B8]">
                  {current.topLabel}
                </p>
                <p className="font-headline text-sm md:text-xl text-[#0E3A82] font-semibold mt-0.5">
                  {current.topValue}
                </p>
                <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-[#E9F1FC] text-[#0E3A82] text-[8px] md:text-[10px] font-medium">
                  {current.topTag}
                </span>
              </div>

              {/* Floating Bottom-Left Callout */}
              <div className="hidden sm:block absolute -bottom-2 left-0 rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.16)] p-2.5 md:p-4 shadow-[0_18px_40px_-14px_rgba(14,58,130,0.22)] min-w-[110px] md:min-w-[150px]">
                <p className="text-[9px] md:text-[11px] font-spec uppercase tracking-[0.1em] text-[#4A78B8]">
                  {current.bottomLabel}
                </p>
                <p className="font-headline text-sm md:text-xl text-[#0E3A82] font-semibold mt-0.5">
                  {current.bottomValue}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
