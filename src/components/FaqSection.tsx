"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

const FAQS = [
  {
    q: "Apakah HYPERION menyimpan data pribadi pembeli (nama, telepon, atau alamat)?",
    a: "Tidak. Sistem dan seluruh keluaran MCP dirancang tanpa data pribadi pembeli. Hanya data operasional produk, status pesanan, nilai transaksi, dan pencairan yang diproses untuk kebutuhan analitik.",
  },
  {
    q: "Platform marketplace apa saja yang sudah siap digunakan saat ini?",
    a: "Impor laporan CSV / XLSX, database operasional terpusat, dan 5 tool MCP sudah aktif berjalan. Koneksi langsung Shopee dan TikTok Shop sudah disiapkan dan aktif segera setelah izin resmi akun Anda dihubungkan.",
  },
  {
    q: "Bagaimana cara kerja HYPERION MCP dengan AI client?",
    a: "MCP menghubungkan aplikasi AI pilihan Anda (seperti Claude, ChatGPT, atau Cursor) langsung ke data operasional toko. Anda cukup bertanya dalam bahasa sehari-hari untuk mengecek ringkasan pesanan, laporan margin bulanan WIB, atau validasi katalog.",
  },
  {
    q: "Apakah AI bisa langsung mengunggah atau mengubah produk tanpa izin saya?",
    a: "Tidak. Setiap aksi unggah massal berjalan dalam mode simulasi terlebih dahulu. Perubahan baru dijalankan setelah pemeriksaan lolos dan Anda menyetujuinya secara eksplisit.",
  },
  {
    q: "Bagaimana akurasi perhitungan omzet, biaya platform, dan estimasi laba?",
    a: "Seluruh angka uang dihitung akurat hingga satuan rupiah tanpa selisih pembulatan. Laporan bulanan mengikuti batas bulan WIB (Asia/Jakarta), hanya menghitung pesanan yang sudah selesai, dan memisahkan data item serta pencairan agar tidak terjadi hitungan ganda.",
  },
  {
    q: "Apakah HYPERION hanya menyediakan layanan MCP saja?",
    a: "Tidak. Selain HYPERION MCP yang berbasis langganan, kami juga dapat mengerjakan Custom Web sesuai alur bisnis serta paket Custom Web + MCP privat yang berjalan di infrastruktur Anda sendiri. Modul HYPERION ERP terpadu saat ini berstatus Coming Soon dan masih dalam tahap pengembangan.",
  },
  {
    q: "Bisakah saya memutus koneksi atau mencabut akses kapan saja?",
    a: "Bisa. Anda dapat menonaktifkan koneksi MCP di pengaturan aplikasi AI atau mencabut kunci akses langsung dari portal platform kapan pun Anda inginkan.",
  },
] as const;

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      className="w-full bg-[#F6F8FC] py-20 px-6 md:px-12 border-b border-[rgba(14,58,130,0.12)]"
      id="faq"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl text-[#07152E] font-medium mb-3">
            Pertanyaan yang{" "}
            <span className="font-cormorant italic font-semibold text-[#1E56B0]">
              sering diajukan
            </span>
          </h2>
          <p className="text-sm text-[#2C4F8A]/80">
            Ringkasan singkat seputar keamanan, integrasi, dan cara kerja
            HYPERION.
          </p>
        </div>

        <div className="divide-y divide-[rgba(14,58,130,0.16)] border-y border-[rgba(14,58,130,0.16)]">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer group"
                >
                  <span className="font-headline text-lg md:text-xl font-medium text-[#07152E] group-hover:text-[#0E3A82] transition-colors">
                    {item.q}
                  </span>
                  <Plus
                    className={`w-5 h-5 text-[#0E3A82] shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                    strokeWidth={1.6}
                  />
                </button>
                {isOpen && (
                  <p className="pb-6 pr-10 text-sm text-[#1B3F7A]/80 leading-relaxed">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
