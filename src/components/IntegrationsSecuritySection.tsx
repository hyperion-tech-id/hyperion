import {
  ArrowUpRight,
  CheckCircle2,
  Database,
  FileSpreadsheet,
  KeyRound,
  Lock,
  PowerOff,
  ShieldCheck,
} from "lucide-react";
import { BrandLogo } from "./BrandLogos";

type StatusKind = "live" | "ready" | "soon";

interface PlatformItem {
  id: string;
  name: string;
  group: string;
  status: string;
  kind: StatusKind;
}

const GROUPS: { title: string; items: PlatformItem[] }[] = [
  {
    title: "Marketplace & Toko Online",
    items: [
      { id: "shopee", name: "Shopee", group: "Operasional Toko", status: "Siap Dihubungkan", kind: "ready" },
      { id: "tiktok", name: "TikTok Shop", group: "Operasional Toko", status: "Siap Dihubungkan", kind: "ready" },
      { id: "tokopedia", name: "Tokopedia", group: "Marketplace", status: "Coming Soon", kind: "soon" },
      { id: "lazada", name: "Lazada", group: "Marketplace", status: "Coming Soon", kind: "soon" },
    ],
  },
  {
    title: "Data & Pekerjaan Tim",
    items: [
      { id: "database", name: "Database", group: "Penyimpanan Data", status: "Tersedia", kind: "live" },
      { id: "csv", name: "CSV / XLSX", group: "Impor Laporan", status: "Tersedia", kind: "live" },
      { id: "mcp", name: "MCP Client", group: "Koneksi AI", status: "Tersedia", kind: "live" },
      { id: "sheets", name: "Google Sheets", group: "Spreadsheet", status: "Coming Soon", kind: "soon" },
      { id: "drive", name: "Google Drive", group: "Penyimpanan", status: "Coming Soon", kind: "soon" },
      { id: "ga", name: "Google Analytics", group: "Analitik", status: "Coming Soon", kind: "soon" },
      { id: "gsc", name: "Search Console", group: "SEO", status: "Coming Soon", kind: "soon" },
      { id: "notion", name: "Notion", group: "Workspace", status: "Coming Soon", kind: "soon" },
      { id: "slack", name: "Slack", group: "Kolaborasi", status: "Coming Soon", kind: "soon" },
      { id: "telegram", name: "Telegram", group: "Notifikasi", status: "Coming Soon", kind: "soon" },
      { id: "instagram", name: "Instagram", group: "Sosial Media", status: "Coming Soon", kind: "soon" },
      { id: "threads", name: "Threads", group: "Sosial Media", status: "Coming Soon", kind: "soon" },
      { id: "youtube", name: "YouTube", group: "Video", status: "Coming Soon", kind: "soon" },
    ],
  },
  {
    title: "Iklan & Pertumbuhan",
    items: [
      { id: "shopee-ads", name: "Shopee Ads", group: "Periklanan", status: "Coming Soon", kind: "soon" },
      { id: "tiktok-ads", name: "TikTok Ads", group: "Periklanan", status: "Coming Soon", kind: "soon" },
      { id: "meta", name: "Meta Ads", group: "Periklanan", status: "Coming Soon", kind: "soon" },
      { id: "google-ads", name: "Google Ads", group: "Periklanan", status: "Coming Soon", kind: "soon" },
    ],
  },
];

const BADGE_CLASS: Record<StatusKind, string> = {
  live: "bg-[#07152E] text-[#FFFFFF]",
  ready: "bg-[#E9F1FC] text-[#285699] border border-[rgba(40,86,153,0.22)]",
  soon: "bg-[#F4F6FA] text-[#6B7E9D] border border-[rgba(157,173,213,0.3)]",
};

const SECURITY_PILLARS = [
  {
    title: "Tanpa Data Pembeli",
    desc: "Tidak ada nama, nomor telepon, maupun alamat pembeli yang disimpan di database atau dikirim ke AI.",
    Icon: ShieldCheck,
  },
  {
    title: "Presisi Nilai Rupiah",
    desc: "Seluruh perhitungan omzet, biaya platform, HPP, dan estimasi laba dihitung akurat tanpa selisih pembulatan.",
    Icon: Database,
  },
  {
    title: "Cek Sebelum Simpan",
    desc: "Validasi katalog dan unggahan massal selalu diperiksa dulu serta wajib mendapat persetujuan Anda sebelum diubah.",
    Icon: CheckCircle2,
  },
  {
    title: "Kredensial Tetap Milik Anda",
    desc: "Kunci akses dan token disimpan di lingkungan Anda sendiri dan tidak pernah ditampilkan di log maupun respons AI.",
    Icon: KeyRound,
  },
  {
    title: "Koneksi Resmi Saat Aktif",
    desc: "Integrasi Shopee dan TikTok Shop dirancang menggunakan mekanisme autentikasi resmi dari masing-masing platform.",
    Icon: Lock,
  },
  {
    title: "Cabut Akses Kapan Saja",
    desc: "Putuskan koneksi MCP atau nonaktifkan akses platform kapan pun Anda inginkan.",
    Icon: PowerOff,
  },
  {
    title: "Data Tidak Dijual",
    desc: "Data operasional hanya dipakai untuk laporan dan tindakan yang Anda minta secara langsung.",
    Icon: FileSpreadsheet,
  },
  {
    title: "Transparan & Teraudit",
    desc: "Setiap riwayat impor dan unggahan tercatat rapi untuk mencegah pencatatan ganda.",
    Icon: ShieldCheck,
  },
];

export function IntegrationsSecuritySection() {
  return (
    <>
      {/* Terhubung dengan bisnis Anda */}
      <section
        className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-22 border-b border-[rgba(157,173,213,0.35)]"
        id="integrations"
      >
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-headline text-3xl md:text-[42px] md:leading-[48px] text-[#091834] font-medium mb-3">
            Iklan, marketplace, toko, dan{" "}
            <span className="font-cormorant italic font-semibold text-[#285699]">
              tools kerja.
            </span>
          </h2>
          <p className="text-sm md:text-base text-[#0F2B5C]/75 leading-relaxed">
            Lihat mana yang sudah bisa digunakan dan mana yang akan segera hadir.
          </p>
        </div>

        <div className="space-y-10">
          {GROUPS.map(({ title, items }) => (
            <div key={title}>
              <h3 className="font-headline text-lg font-medium text-[#091834] mb-4">
                {title}
              </h3>

              {/* Mobile: smooth right-to-left infinite marquee */}
              <div className="md:hidden marquee-wrap overflow-hidden -mx-6 px-6">
                <div
                  className="marquee-track gap-3"
                  style={{ animationDuration: `${Math.max(16, items.length * 4)}s` }}
                >
                  {[...items, ...items].map((item, idx) => (
                    <div
                      key={`${item.id}-${idx}`}
                      className="w-[152px] shrink-0 border border-[rgba(157,173,213,0.42)] bg-[#FFFFFF] rounded-xl p-2.5 flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className={`font-spec text-[9px] px-2 py-0.5 rounded-full whitespace-nowrap ${BADGE_CLASS[item.kind]}`}
                        >
                          {item.status}
                        </span>
                        <div className="size-6 rounded-full border border-[rgba(157,173,213,0.45)] flex items-center justify-center text-[#7399C6]">
                          <ArrowUpRight className="w-3 h-3" strokeWidth={1.7} />
                        </div>
                      </div>
                      <div className="flex items-center justify-center h-14 mb-1.5">
                        <BrandLogo id={item.id} />
                      </div>
                      <div className="px-1">
                        <p className="text-xs font-semibold text-[#091834] leading-snug truncate">
                          {item.name}
                        </p>
                        <p className="text-[10px] text-[#4B6084] truncate">
                          {item.group}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Desktop / Tablet: static multi-column grid */}
              <div className="hidden md:grid md:grid-cols-4 lg:grid-cols-5 gap-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="group border border-[rgba(157,173,213,0.42)] hover:border-[#285699]/60 bg-[#FFFFFF] transition-all rounded-xl p-3 flex flex-col justify-between"
                  >
                    {/* Top row: status badge + arrow indicator */}
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`font-spec text-[11px] px-2.5 py-0.5 rounded-full whitespace-nowrap ${BADGE_CLASS[item.kind]}`}
                      >
                        {item.status}
                      </span>
                      <div className="size-7 rounded-full border border-[rgba(157,173,213,0.45)] flex items-center justify-center text-[#7399C6] group-hover:text-[#091834] group-hover:border-[#285699]/60 transition-colors">
                        <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.7} />
                      </div>
                    </div>

                    {/* Centered Logo */}
                    <div className="flex items-center justify-center h-20 mb-2">
                      <BrandLogo id={item.id} />
                    </div>

                    {/* Name & Category */}
                    <div className="px-1.5 pb-1">
                      <p className="text-sm font-semibold text-[#091834] leading-snug">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#4B6084] mt-0.5">{item.group}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="font-spec text-xs text-[#4B6084] mt-10 text-center">
          Status dan fitur dapat berbeda di tiap platform. Koneksi langsung
          aktif setelah izin resmi tiap platform dihubungkan pada akun Anda.
        </p>
      </section>

      {/* Aman dan terkontrol (Quiet Luxury Hairline Layout) */}
      <section
        className="bg-[#07152E] text-[#DCE7F7] border-b border-[rgba(157,173,213,0.18)]"
        id="security"
      >
        <div className="max-w-6xl mx-auto px-5 md:px-12 py-14 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 md:gap-6 mb-9 md:mb-14">
            <h2 className="font-headline text-3xl md:text-4xl text-[#FFFFFF] font-medium">
              Aman dan{" "}
              <span className="font-cormorant italic font-semibold text-[#A3CAF9]">
                terkontrol
              </span>
            </h2>
            <p className="text-xs md:text-sm text-[#B7C9E6]/80 max-w-sm leading-relaxed">
              Anda yang memberi izin, menentukan batas akses, dan bisa
              mencabutnya kapan saja.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 sm:gap-x-8 lg:gap-x-10 gap-y-6 lg:gap-y-10">
            {SECURITY_PILLARS.map(({ title, desc, Icon }) => (
              <div
                key={title}
                className="pt-4 border-t border-[rgba(157,173,213,0.2)] space-y-1.5 sm:space-y-2.5"
              >
                <div className="flex items-center gap-2">
                  <Icon
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#A3CAF9]/90 shrink-0"
                    strokeWidth={1.6}
                  />
                  <h3 className="font-headline text-[15px] sm:text-base md:text-lg leading-snug font-medium text-[#FFFFFF]">
                    {title}
                  </h3>
                </div>
                <p className="text-[11px] sm:text-xs md:text-[13px] text-[#B7C9E6]/75 leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
