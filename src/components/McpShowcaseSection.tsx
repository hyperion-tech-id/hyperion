import { Lock } from "lucide-react";
import { BrandLogo } from "./BrandLogos";
import { HyperionMark } from "./HyperionMark";
import { PlanetCanvas } from "./PlanetCanvas";

const MCP_TOOLS = [
  { name: "get_order_pipeline_summary", mode: "READ", accent: false },
  { name: "get_monthly_sales_report", mode: "READ", accent: false },
  { name: "list_orders_by_status", mode: "READ", accent: false },
  { name: "validate_catalog", mode: "CHECK", accent: false },
  { name: "create_products_batch", mode: "DRYRUN", accent: true },
];

export function McpShowcaseSection() {
  return (
    <section
      className="relative bg-[#FFFFFF] text-[#091834] border-b border-[rgba(157,173,213,0.35)] overflow-hidden"
      id="mcp"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-20 md:pt-24 pb-16 md:pb-24">
        {/* Two-card feature showcase (native HYPERION royal blue, zero purple) */}
        <div className="mb-16 md:mb-20">
          <p className="font-headline bg-gradient-to-r from-[#091834] to-[#4D6EA3] text-transparent bg-clip-text text-3xl md:text-4xl font-medium text-left max-w-2xl">
            Dirancang untuk kejelasan margin dan kendali operasional.
          </p>
          <div className="grid grid-cols-12 gap-2.5 sm:gap-4 md:gap-6 mt-6 items-stretch">
            {/* Left Wide Card: Built to integrate */}
            <div className="col-span-7 md:col-span-8 relative overflow-hidden rounded-xl md:rounded-2xl border border-[rgba(157,173,213,0.42)] bg-gradient-to-br from-[#F3F7FE] via-[#FFFFFF] to-[#EDF3FC] p-3.5 sm:p-6 md:p-9 min-h-[190px] sm:min-h-[250px] md:min-h-[290px] flex flex-col justify-between hover:-translate-y-1 transition-all duration-300">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -left-16 w-48 md:w-64 h-48 md:h-64 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(40,86,153,0.12) 0%, transparent 70%)",
                }}
              />

              {/* Top Row: Center H Emblem Ring + Real Official Brand Tiles */}
              <div className="relative z-10 flex items-center justify-between gap-2 sm:gap-4 md:gap-6 mb-4 md:mb-8">
                <div className="relative flex items-center justify-center w-12 h-12 sm:w-18 sm:h-18 md:w-24 md:h-24 shrink-0">
                  <span className="absolute inset-0 rounded-full bg-[#DCE8FA]/70 border border-[#A9C4EC]" />
                  <span className="absolute inset-1.5 md:inset-2.5 rounded-full bg-[#BBD3F5]/65 border border-[#7DA8E3]" />
                  <div className="relative w-7 h-7 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-[#0E3A82] flex items-center justify-center p-1.5 md:p-2.5 shadow-sm">
                    <HyperionMark
                      leftFill="#FFFFFF"
                      rightFill="#FFFFFF"
                      accentFill="#A3CAF9"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-1 sm:gap-2 md:gap-3">
                  {["shopee", "tiktok", "postgres", "mcp", "sheets", "drive", "notion", "meta"].map(
                    (id) => (
                      <div
                        key={id}
                        className="w-7 h-7 sm:w-11 sm:h-11 md:w-14 md:h-14 rounded-md md:rounded-xl bg-[#FFFFFF] border border-[rgba(157,173,213,0.38)] flex items-center justify-center p-1 md:p-0 shadow-[0_8px_20px_-12px_rgba(7,21,46,0.18)] [&>svg]:w-4 [&>svg]:h-4 sm:[&>svg]:w-6 sm:[&>svg]:h-6 md:[&>svg]:w-8 md:[&>svg]:h-8"
                      >
                        <BrandLogo id={id} />
                      </div>
                    ),
                  )}
                </div>
              </div>

              <div className="relative z-10 max-w-md">
                <h3 className="font-headline text-sm sm:text-xl md:text-2xl font-medium text-[#091834] mb-1 md:mb-2 leading-tight">
                  Dibangun untuk terintegrasi
                </h3>
                <p className="text-[10px] sm:text-xs md:text-sm text-[#0F2B5C]/75 leading-snug md:leading-relaxed">
                  Menghubungkan marketplace, database, dan tools kerja yang sudah
                  Anda pakai tanpa mengubah alur inti.
                </p>
              </div>
            </div>

            {/* Right Card: Deep Royal Navy with 3D Rotating Planet */}
            <div className="col-span-5 md:col-span-4 relative overflow-hidden rounded-xl md:rounded-2xl bg-gradient-to-br from-[#07152E] via-[#0E2B5E] to-[#17468F] text-[#FFFFFF] p-3.5 sm:p-6 md:p-8 min-h-[190px] sm:min-h-[250px] md:min-h-[300px] flex flex-col justify-end border border-[rgba(157,173,213,0.28)] hover:-translate-y-1 transition-all duration-300">
              <PlanetCanvas className="absolute -top-4 -right-4 w-28 h-28 sm:w-44 sm:h-44 md:w-64 md:h-64" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 w-36 md:w-52 h-36 md:h-52 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(163,202,249,0.22) 0%, transparent 70%)",
                }}
              />

              <div className="relative z-10 space-y-2 md:space-y-4 pt-14 sm:pt-20 md:pt-24">
                <h3 className="font-headline text-sm sm:text-xl md:text-[26px] leading-tight md:leading-snug font-medium text-[#FFFFFF]">
                  Satu alur kendali yang tenang &amp; presisi
                </h3>
                <div className="flex flex-wrap gap-1 md:gap-2 text-[8px] sm:text-[10px] md:text-[11px] font-spec text-[#DCE7F7]">
                  <span className="px-1.5 md:px-2.5 py-0.5 md:py-1 rounded-full bg-[#FFFFFF]/10 border border-[#FFFFFF]/15">
                    Tanpa Data Pembeli
                  </span>
                  <span className="px-1.5 md:px-2.5 py-0.5 md:py-1 rounded-full bg-[#FFFFFF]/10 border border-[#FFFFFF]/15">
                    Angka Presisi
                  </span>
                  <span className="px-1.5 md:px-2.5 py-0.5 md:py-1 rounded-full bg-[#FFFFFF]/10 border border-[#FFFFFF]/15">
                    Cek Sebelum Ubah
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-14 md:mb-16">
          <div className="lg:col-span-5">
            <h2 className="font-headline text-4xl md:text-[46px] md:leading-[52px] tracking-[-0.01em] text-[#091834] font-semibold">
              Tidak perlu buka dashboard{" "}
              <span className="font-cormorant italic font-semibold text-[#285699]">
                satu per satu.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 flex flex-col justify-between gap-5 pt-1">
            <p className="text-sm md:text-base text-[#0F2B5C]/78 leading-relaxed">
              <strong className="text-[#091834] font-medium">HYPERION MCP</strong>{" "}
              menghubungkan AI langsung dengan operasional Shopee, TikTok Shop,
              dan laporan margin Anda. AI membaca data <em>real-time</em> lintas
              platform, memvalidasi katalog dengan aman, dan menyajikan angka
              presisi, tanpa unduh laporan atau rekap manual.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-spec tracking-[0.04em] text-[#285699]">
              <span className="px-3 py-1 rounded-full bg-[#F1F5FC] border border-[rgba(157,173,213,0.4)]">
                5 Tool MCP Aktif
              </span>
              <span className="px-3 py-1 rounded-full bg-[#F1F5FC] border border-[rgba(157,173,213,0.4)]">
                Tanpa Data Pembeli
              </span>
              <span className="px-3 py-1 rounded-full bg-[#F1F5FC] border border-[rgba(157,173,213,0.4)]">
                Mode Simulasi Aman
              </span>
            </div>
          </div>
        </div>

        {/* 2x2 Tilted Floating macOS Browser Windows (kept 2x2 compact on mobile too) */}
        <div className="relative max-w-6xl mx-auto grid grid-cols-2 gap-2.5 sm:gap-4 items-start py-4">
          {/* Window 1: Shopee Seller */}
          <div className="group relative z-10 hover:z-30 rounded-xl md:rounded-2xl bg-[#FFFFFF] border border-[rgba(157,173,213,0.45)] shadow-[0_24px_60px_-20px_rgba(7,21,46,0.18)] overflow-hidden transition-all duration-300 -rotate-1 md:-rotate-2 md:translate-y-2 hover:rotate-0 hover:-translate-y-1 hover:scale-[1.02]">
            <div className="flex items-center justify-between px-2 sm:px-3 md:px-4 py-1.5 md:py-2.5 bg-[#F3F6FB] border-b border-[rgba(157,173,213,0.3)]">
              <div className="flex items-center gap-1 md:gap-1.5">
                <span className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full bg-[#FF5F57]" />
                <span className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full bg-[#FEBC2E]" />
                <span className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full bg-[#28C840]" />
              </div>
              <div className="flex items-center gap-1 px-1.5 md:px-3 py-0.5 rounded bg-[#FFFFFF] border border-[rgba(157,173,213,0.28)] text-[8px] sm:text-[10px] md:text-xs font-spec text-[#4B6084] truncate max-w-[100px] sm:max-w-none">
                <Lock className="w-2 h-2 md:w-2.5 md:h-2.5 text-[#7399C6] shrink-0" />
                <span className="truncate">seller.shopee.co.id</span>
              </div>
              <span className="text-[8px] md:text-xs font-spec text-[#7399C6]">S</span>
            </div>
            <div className="p-2.5 sm:p-4 md:p-5 space-y-1.5 md:space-y-3">
              <div className="flex items-center justify-between text-[8px] sm:text-[10px] md:text-xs text-[#4B6084] pb-1 md:pb-2 border-b border-[rgba(157,173,213,0.2)]">
                <span>Status</span>
                <span className="font-spec">Orders / Units</span>
              </div>
              <div className="flex items-center justify-between text-[9px] sm:text-xs md:text-sm">
                <span className="flex items-center gap-1 md:gap-2 font-spec text-[#091834]">
                  <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-[#285699]" />
                  TO_SHIP
                </span>
                <span className="font-spec text-[#091834] font-medium">
                  14 · 28u
                </span>
              </div>
              <div className="flex items-center justify-between text-[9px] sm:text-xs md:text-sm">
                <span className="flex items-center gap-1 md:gap-2 font-spec text-[#091834]">
                  <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-[#7399C6]" />
                  SHIPPED
                </span>
                <span className="font-spec text-[#091834] font-medium">
                  31 · 52u
                </span>
              </div>
              <div className="flex items-center justify-between text-[9px] sm:text-xs md:text-sm">
                <span className="flex items-center gap-1 md:gap-2 font-spec text-[#091834]">
                  <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-[#07152E]" />
                  COMPLETED
                </span>
                <span className="font-spec text-[#091834] font-medium">
                  128 · 214u
                </span>
              </div>
              <div className="pt-1.5 md:pt-3 mt-1 md:mt-2 border-t border-[rgba(157,173,213,0.18)] flex items-center justify-between text-[7px] sm:text-[10px] md:text-xs font-spec text-[#285699]">
                <span className="truncate">get_order_pipeline_summary()</span>
                <span className="shrink-0 ml-1">● OK</span>
              </div>
            </div>
          </div>

          {/* Window 2: TikTok Shop */}
          <div className="group relative z-10 hover:z-30 rounded-xl md:rounded-2xl bg-[#FFFFFF] border border-[rgba(157,173,213,0.45)] shadow-[0_24px_60px_-20px_rgba(7,21,46,0.18)] overflow-hidden transition-all duration-300 rotate-1 md:rotate-2 md:-translate-x-4 translate-y-2 md:translate-y-4 hover:rotate-0 hover:-translate-y-1 hover:scale-[1.02]">
            <div className="flex items-center justify-between px-2 sm:px-3 md:px-4 py-1.5 md:py-2.5 bg-[#F3F6FB] border-b border-[rgba(157,173,213,0.3)]">
              <div className="flex items-center gap-1 md:gap-1.5">
                <span className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full bg-[#FF5F57]" />
                <span className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full bg-[#FEBC2E]" />
                <span className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full bg-[#28C840]" />
              </div>
              <div className="flex items-center gap-1 px-1.5 md:px-3 py-0.5 rounded bg-[#FFFFFF] border border-[rgba(157,173,213,0.28)] text-[8px] sm:text-[10px] md:text-xs font-spec text-[#4B6084] truncate max-w-[100px] sm:max-w-none">
                <Lock className="w-2 h-2 md:w-2.5 md:h-2.5 text-[#7399C6] shrink-0" />
                <span className="truncate">seller-id.tiktok.com</span>
              </div>
              <span className="text-[8px] md:text-xs font-spec text-[#7399C6]">T</span>
            </div>
            <div className="p-2.5 sm:p-4 md:p-5 space-y-2 md:space-y-3.5">
              <div className="grid grid-cols-3 gap-1 md:gap-2.5">
                <div className="rounded md:rounded-lg bg-[#F4F7FC] p-1.5 md:p-2.5">
                  <p className="text-[7px] md:text-[11px] font-spec text-[#7399C6]">Gross</p>
                  <p className="font-spec text-[9px] sm:text-xs md:text-sm font-semibold text-[#091834] mt-0.5">
                    18,4jt
                  </p>
                </div>
                <div className="rounded md:rounded-lg bg-[#F4F7FC] p-1.5 md:p-2.5">
                  <p className="text-[7px] md:text-[11px] font-spec text-[#7399C6]">Fee</p>
                  <p className="font-spec text-[9px] sm:text-xs md:text-sm font-semibold text-[#8D6E3B] mt-0.5">
                    -1,8jt
                  </p>
                </div>
                <div className="rounded md:rounded-lg bg-[#07152E] p-1.5 md:p-2.5">
                  <p className="text-[7px] md:text-[11px] font-spec text-[#A3CAF9]">Net</p>
                  <p className="font-spec text-[9px] sm:text-xs md:text-sm font-semibold text-[#FFFFFF] mt-0.5">
                    16,6jt
                  </p>
                </div>
              </div>
              <div className="h-8 sm:h-12 md:h-14 flex items-end gap-1 md:gap-1.5 px-0.5 md:px-1 pt-1">
                <div className="flex-1 rounded-t bg-[#DCE7F7] h-[42%]" />
                <div className="flex-1 rounded-t bg-[#B9D0EE] h-[64%]" />
                <div className="flex-1 rounded-t bg-[#8FB5E4] h-[55%]" />
                <div className="flex-1 rounded-t bg-[#5689C9] h-[78%]" />
                <div className="flex-1 rounded-t bg-[#285699] h-[70%]" />
                <div className="flex-1 rounded-t bg-[#0F2B5C] h-[94%]" />
              </div>
              <div className="pt-1.5 md:pt-2 border-t border-[rgba(157,173,213,0.18)] flex items-center justify-between text-[7px] sm:text-[10px] md:text-xs font-spec text-[#285699]">
                <span>Presisi Rupiah</span>
                <span>Anti Duplikat</span>
              </div>
            </div>
          </div>

          {/* Window 3: Analytics */}
          <div className="group relative z-20 hover:z-30 rounded-xl md:rounded-2xl bg-[#FFFFFF] border border-[rgba(157,173,213,0.48)] shadow-[0_28px_64px_-22px_rgba(7,21,46,0.22)] overflow-hidden transition-all duration-300 rotate-1 md:rotate-[1.5deg] -translate-y-1 md:-translate-y-4 md:translate-x-2 hover:rotate-0 hover:-translate-y-3 md:hover:-translate-y-6 hover:scale-[1.02]">
            <div className="flex items-center justify-between px-2 sm:px-3 md:px-4 py-1.5 md:py-2.5 bg-[#F3F6FB] border-b border-[rgba(157,173,213,0.3)]">
              <div className="flex items-center gap-1 md:gap-1.5">
                <span className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full bg-[#FF5F57]" />
                <span className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full bg-[#FEBC2E]" />
                <span className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full bg-[#28C840]" />
              </div>
              <div className="flex items-center gap-1 px-1.5 md:px-3 py-0.5 rounded bg-[#FFFFFF] border border-[rgba(157,173,213,0.28)] text-[8px] sm:text-[10px] md:text-xs font-spec text-[#4B6084] truncate max-w-[100px] sm:max-w-none">
                <Lock className="w-2 h-2 md:w-2.5 md:h-2.5 text-[#7399C6] shrink-0" />
                <span className="truncate">hyperion.id/analytics</span>
              </div>
              <span className="text-[8px] md:text-xs font-spec text-[#7399C6]">WIB</span>
            </div>
            <div className="p-2.5 sm:p-4 md:p-5">
              <div className="flex items-baseline justify-between gap-1 mb-1.5 md:mb-3">
                <div>
                  <p className="text-[7px] md:text-[11px] font-spec uppercase tracking-[0.1em] text-[#7399C6]">
                    Laba Bersih
                  </p>
                  <p className="font-headline text-sm sm:text-lg md:text-2xl font-semibold text-[#091834]">
                    Margin Terukur
                  </p>
                </div>
                <span className="hidden sm:inline px-2 py-0.5 rounded-full bg-[#E9F1FC] text-[#285699] font-spec text-[9px] md:text-[11px]">
                  Selesai
                </span>
              </div>
              <svg className="w-full h-9 sm:h-12 md:h-14 my-1 md:my-2" fill="none" viewBox="0 0 280 56">
                <path
                  d="M4 44 L44 38 L84 40 L124 24 L164 28 L204 14 L244 18 L276 6"
                  stroke="#285699"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.2"
                />
                <path
                  d="M4 48 L44 46 L84 44 L124 40 L164 42 L204 35 L244 33 L276 28"
                  stroke="#9DADD5"
                  strokeDasharray="4 4"
                  strokeLinecap="round"
                  strokeWidth="1.6"
                />
              </svg>
              <div className="pt-1.5 md:pt-3 border-t border-[rgba(157,173,213,0.18)] flex items-center justify-between text-[7px] sm:text-[10px] md:text-xs font-spec text-[#285699]">
                <span className="truncate">get_monthly_sales_report()</span>
                <span className="shrink-0 ml-1">Akurat</span>
              </div>
            </div>
          </div>

          {/* Window 4: HYPERION MCP Dark Console */}
          <div className="group relative z-20 hover:z-30 rounded-xl md:rounded-2xl bg-[#07152E] text-[#DCE7F7] border border-[rgba(157,173,213,0.35)] shadow-[0_32px_70px_-20px_rgba(7,21,46,0.42)] overflow-hidden transition-all duration-300 -rotate-1 md:-rotate-[1.5deg] -translate-y-2 md:-translate-y-6 md:-translate-x-2 hover:rotate-0 hover:-translate-y-4 md:hover:-translate-y-8 hover:scale-[1.02]">
            <div className="flex items-center justify-between px-2 sm:px-3 md:px-4 py-1.5 md:py-2.5 bg-[#050E22] border-b border-[rgba(157,173,213,0.22)]">
              <div className="flex items-center gap-1 md:gap-1.5">
                <span className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full bg-[#FF5F57]" />
                <span className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full bg-[#FEBC2E]" />
                <span className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full bg-[#28C840]" />
              </div>
              <div className="flex items-center gap-1 px-1.5 md:px-3 py-0.5 rounded bg-[#0D1E3E] border border-[rgba(157,173,213,0.22)] text-[8px] sm:text-[10px] md:text-xs font-spec text-[#A3CAF9]">
                <span>mcp://hyperion</span>
              </div>
              <span className="font-spec text-[8px] md:text-[11px] text-[#A3CAF9]">5 Aktif</span>
            </div>
            <div className="p-2 sm:p-3.5 md:p-5 font-spec text-[8px] sm:text-[11px] md:text-[13px] space-y-1 md:space-y-2">
              {MCP_TOOLS.map((tool) => (
                <div
                  key={tool.name}
                  className={
                    tool.accent
                      ? "flex items-center justify-between gap-1 px-2 md:px-3 py-1 md:py-1.5 rounded md:rounded-lg bg-[#112A58] border border-[rgba(228,194,133,0.3)]"
                      : "flex items-center justify-between gap-1 px-2 md:px-3 py-1 md:py-1.5 rounded md:rounded-lg bg-[#0D2147]/80 border border-[rgba(157,173,213,0.15)]"
                  }
                >
                  <span className="text-[#FFFFFF] truncate">{tool.name}</span>
                  <span
                    className={
                      tool.accent
                        ? "text-[#E4C285] text-[7px] sm:text-[10px] md:text-xs tracking-[0.08em] shrink-0"
                        : "text-[#A3CAF9] text-[7px] sm:text-[10px] md:text-xs tracking-[0.08em] shrink-0"
                    }
                  >
                    {tool.mode}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
