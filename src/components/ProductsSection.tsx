import Link from "next/link";
import { ArrowRight, Database, Lock } from "lucide-react";
import { BrandLogo } from "./BrandLogos";
import { HyperionMark } from "./HyperionMark";

const ERP_MODULES = [
  { name: "Inventori & Stok Gudang", state: "Dalam desain" },
  { name: "Pembelian & Supplier", state: "Dalam desain" },
  { name: "HPP & Jurnal Otomatis", state: "Direncanakan" },
  { name: "Rekonsiliasi Multi-Channel", state: "Direncanakan" },
] as const;

export function ProductsSection() {
  return (
    <section
      id="produk"
      className="bg-[#F6F8FC] text-[#07152E] py-16 md:py-22 px-6 md:px-12 border-b border-[rgba(14,58,130,0.12)]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
          <div>
            <h2 className="font-headline text-4xl md:text-5xl font-medium tracking-[-0.015em] text-[#07152E]">
              Produk &amp;{" "}
              <span className="font-cormorant italic font-semibold text-[#1E56B0]">
                layanan
              </span>
            </h2>
          </div>
          <p className="text-sm md:text-base text-[#2C4F8A]/85 max-w-md leading-relaxed">
            Dari konektor MCP siap pakai, pengembangan Custom Web dan server MCP
            privat, hingga sistem ERP yang sedang disiapkan.
          </p>
        </div>

        {/* Asymmetric 2x2 Bento Grid with bespoke mini UI previews */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5">
          {/* Card 1: HYPERION MCP (7 cols, crisp white) */}
          <div className="lg:col-span-7 rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.14)] p-6 md:p-8 flex flex-col justify-between gap-6">
            {/* Visual: Live Marketplace → MCP → Tool preview */}
            <div className="rounded-xl bg-[#F4F7FC] border border-[rgba(14,58,130,0.1)] p-4 md:p-5 flex-1 flex items-center">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-2 items-center w-full">
                <div className="sm:col-span-4 flex flex-wrap justify-center sm:flex-col gap-1.5 sm:gap-2">
                  {[
                    { id: "shopee", label: "Shopee" },
                    { id: "tiktok", label: "TikTok Shop" },
                    { id: "database", label: "Database" },
                  ].map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 rounded-lg bg-[#FFFFFF] border border-[rgba(14,58,130,0.12)] px-2.5 py-1.5 sm:py-2"
                    >
                      {item.id === "database" ? (
                        <Database
                          className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-[#0E3A82]"
                          strokeWidth={1.8}
                        />
                      ) : (
                        <BrandLogo
                          id={item.id}
                          className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0"
                        />
                      )}
                      <span className="text-[10.5px] sm:text-[11px] font-medium text-[#07152E] whitespace-nowrap">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="hidden sm:flex sm:col-span-1 items-center justify-center">
                  <div className="w-full h-px bg-[rgba(14,58,130,0.3)]" />
                </div>

                <div className="sm:col-span-7 rounded-lg bg-[#FFFFFF] border border-[rgba(14,58,130,0.14)] p-3.5 space-y-2">
                  <div className="flex items-center justify-between pb-2 border-b border-[rgba(14,58,130,0.08)]">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-md bg-[#0E3A82] flex items-center justify-center p-1">
                        <HyperionMark
                          leftFill="#FFFFFF"
                          rightFill="#FFFFFF"
                          accentFill="#A3CAF9"
                        />
                      </div>
                      <span className="font-spec text-[11px] text-[#07152E] font-medium">
                        hyperion-mcp
                      </span>
                    </div>
                    <span className="font-spec text-[10px] text-emerald-700">
                      5 tools aktif
                    </span>
                  </div>
                  <div className="space-y-1.5 font-spec text-[10.5px] text-[#2C4F8A]">
                    <div className="flex items-center justify-between">
                      <span className="truncate">get_order_pipeline_summary</span>
                      <span className="text-[#6B7E9D] ml-2">READ</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="truncate">get_monthly_sales_report</span>
                      <span className="text-[#6B7E9D] ml-2">READ</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="truncate">create_products_batch</span>
                      <span className="text-[#0E3A82] font-medium ml-2">
                        DRYRUN
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="max-w-md">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <h3 className="font-headline text-2xl md:text-[28px] font-medium text-[#07152E] leading-tight">
                    HYPERION MCP
                  </h3>
                  <span className="text-[11px] font-medium text-emerald-700">
                    • Tersedia
                  </span>
                </div>
                <p className="text-xs md:text-sm text-[#2C4F8A]/85 leading-relaxed">
                  Konektor AI siap pakai untuk Shopee, TikTok Shop, dan laporan
                  margin presisi tanpa rekap manual.
                </p>
              </div>
              <Link
                href="#mcp"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0E3A82] hover:underline underline-offset-4 shrink-0"
              >
                Lihat detail
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} />
              </Link>
            </div>
          </div>

          {/* Card 2: Custom Web (5 cols, crisp soft frame) */}
          <div className="lg:col-span-5 rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.14)] p-6 md:p-8 flex flex-col justify-between gap-6">
            {/* Visual: Minimalist custom web wireframe */}
            <div className="rounded-xl bg-[#F4F7FC] border border-[rgba(14,58,130,0.1)] p-4 flex-1 flex flex-col justify-between min-h-[164px]">
              <div className="rounded-lg bg-[#FFFFFF] border border-[rgba(14,58,130,0.14)] overflow-hidden">
                <div className="flex items-center gap-1.5 px-3 py-2 bg-[#F8FAFE] border-b border-[rgba(14,58,130,0.08)]">
                  <span className="w-2 h-2 rounded-full bg-[#CBD5E1]" />
                  <span className="w-2 h-2 rounded-full bg-[#CBD5E1]" />
                  <span className="w-2 h-2 rounded-full bg-[#CBD5E1]" />
                  <span className="ml-2 flex items-center gap-1 text-[9.5px] font-spec text-[#6B7E9D]">
                    <Lock className="w-2.5 h-2.5" />
                    app.bisnisanda.id
                  </span>
                </div>
                <div className="p-3 grid grid-cols-12 gap-2.5">
                  <div className="col-span-3 space-y-1.5">
                    <div className="h-2 w-full rounded bg-[#0E3A82]/20" />
                    <div className="h-1.5 w-4/5 rounded bg-[#CBD5E1]/70" />
                    <div className="h-1.5 w-3/4 rounded bg-[#CBD5E1]/70" />
                    <div className="h-1.5 w-5/6 rounded bg-[#CBD5E1]/70" />
                  </div>
                  <div className="col-span-9 space-y-2">
                    <div className="grid grid-cols-3 gap-1.5">
                      <div className="h-9 rounded bg-[#E9F1FC] border border-[rgba(14,58,130,0.08)]" />
                      <div className="h-9 rounded bg-[#F4F7FC] border border-[rgba(14,58,130,0.08)]" />
                      <div className="h-9 rounded bg-[#F4F7FC] border border-[rgba(14,58,130,0.08)]" />
                    </div>
                    <div className="h-10 rounded bg-[#F8FAFE] border border-[rgba(14,58,130,0.08)] flex items-end gap-1 px-2 pb-1.5">
                      <span className="flex-1 h-3 rounded-t bg-[#BFD4F2]" />
                      <span className="flex-1 h-5 rounded-t bg-[#8DB2E6]" />
                      <span className="flex-1 h-4 rounded-t bg-[#BFD4F2]" />
                      <span className="flex-1 h-7 rounded-t bg-[#0E3A82]/85" />
                      <span className="flex-1 h-5 rounded-t bg-[#5A8DD4]" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 mt-3 text-[10.5px] font-spec text-[#4B6084]">
                <span>Dashboard</span>
                <span className="text-[#CBD5E1]">/</span>
                <span>Portal Mitra</span>
                <span className="text-[#CBD5E1]">/</span>
                <span>Storefront</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5 mb-1.5">
                  <h3 className="font-headline text-2xl md:text-[28px] font-medium text-[#07152E] leading-tight">
                    Custom Web
                  </h3>
                  <span className="text-[11px] font-medium text-emerald-700">
                    • Tersedia
                  </span>
                </div>
                <p className="text-xs md:text-sm text-[#2C4F8A]/85 leading-relaxed">
                  Website operasional, dashboard internal, atau portal bisnis
                  sesuai alur kerja tim Anda.
                </p>
              </div>
              <Link
                href="#newsletter"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0E3A82] hover:underline underline-offset-4 shrink-0"
              >
                Diskusi
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} />
              </Link>
            </div>
          </div>

          {/* Card 3: Custom Web + MCP (7 cols, deep royal navy feature card) */}
          <div className="lg:col-span-7 rounded-2xl bg-[#07152E] text-[#FFFFFF] border border-[#0E3A82] p-6 md:p-8 flex flex-col justify-between gap-6">
            {/* Visual: Private Web + Database + MCP + AI architecture strip */}
            <div className="rounded-xl bg-[#0C2147] border border-[rgba(163,202,249,0.18)] p-4 md:p-5">
              <div className="flex items-center justify-between text-[10px] font-spec uppercase tracking-[0.14em] text-[#A3CAF9] mb-4">
                <span>Infrastruktur Privat Anda</span>
                <span className="text-[#DCE7F7]/80">Satu Basis Data</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { step: "01", title: "Web App", sub: "Operasional tim" },
                  { step: "02", title: "Database", sub: "Milik klien" },
                  { step: "03", title: "MCP Privat", sub: "Akses terkontrol" },
                  { step: "04", title: "AI Client", sub: "BYOK / Hemat" },
                ].map((node) => (
                  <div
                    key={node.step}
                    className="rounded-lg bg-[#112B59] border border-[rgba(163,202,249,0.18)] px-3 py-3"
                  >
                    <span className="font-spec text-[9.5px] text-[#A3CAF9]/80 block">
                      {node.step}
                    </span>
                    <p className="text-xs font-medium text-[#FFFFFF] mt-1">
                      {node.title}
                    </p>
                    <p className="text-[10.5px] text-[#DCE7F7]/70 mt-0.5">
                      {node.sub}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="max-w-md">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <h3 className="font-headline text-2xl md:text-[28px] font-medium text-[#FFFFFF] leading-tight">
                    Custom Web + MCP
                  </h3>
                  <span className="text-[11px] font-medium text-[#A3CAF9]">
                    • Terpadu
                  </span>
                </div>
                <p className="text-xs md:text-sm text-[#DCE7F7]/80 leading-relaxed">
                  Paket penuh aplikasi web custom lengkap dengan server MCP
                  privat di VPS atau server bisnis Anda sendiri.
                </p>
              </div>
              <Link
                href="#newsletter"
                className="h-9 px-4 rounded-full bg-[#FFFFFF] hover:bg-[#E9F1FC] text-[#07152E] text-xs font-medium inline-flex items-center gap-1.5 transition-colors shrink-0 w-fit"
              >
                Konsultasi proyek
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} />
              </Link>
            </div>
          </div>

          {/* Card 4: HYPERION ERP (5 cols, restrained roadmap card) */}
          <div className="lg:col-span-5 rounded-2xl bg-[#EEF3FA]/75 border border-[rgba(14,58,130,0.16)] p-6 md:p-8 flex flex-col justify-between gap-6">
            {/* Visual: Quiet module roadmap preview */}
            <div className="rounded-xl bg-[#FFFFFF]/80 border border-[rgba(14,58,130,0.1)] divide-y divide-[rgba(14,58,130,0.08)]">
              {ERP_MODULES.map((mod) => (
                <div
                  key={mod.name}
                  className="px-3.5 py-2.5 flex items-center justify-between gap-3"
                >
                  <span className="text-xs text-[#3D5275]">{mod.name}</span>
                  <span className="font-spec text-[10px] text-[#7D90AE] shrink-0">
                    {mod.state}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5 mb-1.5">
                  <h3 className="font-headline text-2xl md:text-[28px] font-medium text-[#2A3F63] leading-tight">
                    HYPERION ERP
                  </h3>
                  <span className="text-[11px] font-medium text-[#6B7E9D]">
                    • Coming Soon
                  </span>
                </div>
                <p className="text-xs md:text-sm text-[#4B6084] leading-relaxed">
                  Inventori, pembelian, HPP otomatis, dan jurnal akuntansi
                  terpadu dalam satu sistem.
                </p>
              </div>
              <Link
                href="#newsletter"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3D5275] hover:text-[#0E3A82] hover:underline underline-offset-4 shrink-0"
              >
                Waitlist
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
