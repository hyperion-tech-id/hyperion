"use client";

import { useMemo, useState, type FormEvent } from "react";
import { ArrowLeft, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import { BrandLogo } from "./BrandLogos";

export type SegmentId = "seller" | "affiliate" | "ads";

interface SellerProduct {
  id: string;
  name: string;
  sku: string;
  platform: "TikTok Seller" | "Shopee Seller" | "Lazada Seller" | "Tokopedia Seller";
  price: number;
  stock: number;
  status: "Aktif" | "Draf" | "Arsip";
}

interface AffiliateCampaign {
  id: string;
  name: string;
  platform: "Shopee Affiliate" | "TikTok Affiliate";
  commissionPct: number;
  target: string;
  status: "Aktif" | "Dijeda" | "Selesai";
}

interface AdCampaign {
  id: string;
  name: string;
  platform: "Meta Ads" | "TikTok Ads" | "Shopee Ads";
  dailyBudget: number;
  objective: "GMV Max" | "Konversi" | "Traffic";
  status: "Aktif" | "Dijeda" | "Draf";
}

const INITIAL_PRODUCTS: SellerProduct[] = [
  {
    id: "p-1",
    name: "Kemeja Linen Classic White (Contoh)",
    sku: "DC-KML-WHT-M",
    platform: "Shopee Seller",
    price: 189000,
    stock: 42,
    status: "Aktif",
  },
  {
    id: "p-2",
    name: "Celana Kulot Navy Tailored (Contoh)",
    sku: "DC-KLN-NVY-L",
    platform: "TikTok Seller",
    price: 215000,
    stock: 18,
    status: "Aktif",
  },
  {
    id: "p-3",
    name: "Outer Knit Sand Minimal (Contoh)",
    sku: "DC-OTR-SND-ALL",
    platform: "Tokopedia Seller",
    price: 249000,
    stock: 0,
    status: "Draf",
  },
];

const INITIAL_AFFILIATES: AffiliateCampaign[] = [
  {
    id: "af-1",
    name: "Komisi Kreator Koleksi Q4 (Contoh)",
    platform: "TikTok Affiliate",
    commissionPct: 12,
    target: "Kreator Fashion",
    status: "Aktif",
  },
  {
    id: "af-2",
    name: "Program AMS Payday (Contoh)",
    platform: "Shopee Affiliate",
    commissionPct: 8,
    target: "Semua Affiliate",
    status: "Dijeda",
  },
];

const INITIAL_ADS: AdCampaign[] = [
  {
    id: "ad-1",
    name: "GMV Max Hero Kemeja Linen (Contoh)",
    platform: "TikTok Ads",
    dailyBudget: 350000,
    objective: "GMV Max",
    status: "Aktif",
  },
  {
    id: "ad-2",
    name: "Retargeting Katalog IG & FB (Contoh)",
    platform: "Meta Ads",
    dailyBudget: 250000,
    objective: "Konversi",
    status: "Draf",
  },
];

const PLATFORM_LOGO: Record<string, string> = {
  "TikTok Seller": "tiktok",
  "Shopee Seller": "shopee",
  "Lazada Seller": "lazada",
  "Tokopedia Seller": "tokopedia",
  "Shopee Affiliate": "shopee",
  "TikTok Affiliate": "tiktok",
  "Meta Ads": "meta",
  "TikTok Ads": "tiktok-ads",
  "Shopee Ads": "shopee-ads",
};

function formatRupiah(value: number): string {
  return `Rp ${value.toLocaleString("id-ID")}`;
}

function statusClass(status: string): string {
  if (status === "Aktif") return "bg-[#E9F1FC] text-[#0E3A82]";
  if (status === "Dijeda" || status === "Draf")
    return "bg-[#F1F5F9] text-[#4B6084]";
  return "bg-[#FEF2F2] text-[#9B2C2C]";
}

interface SegmentWorkspaceProps {
  segment: SegmentId;
  onChangeSegment: (seg: SegmentId) => void;
  onBack: () => void;
  embedded?: boolean;
}

export function SegmentWorkspace({
  segment,
  onChangeSegment,
  onBack,
  embedded = false,
}: SegmentWorkspaceProps) {
  const [products, setProducts] = useState<SellerProduct[]>(INITIAL_PRODUCTS);
  const [affiliates, setAffiliates] =
    useState<AffiliateCampaign[]>(INITIAL_AFFILIATES);
  const [ads, setAds] = useState<AdCampaign[]>(INITIAL_ADS);

  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Shared form states
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [platform, setPlatform] = useState("");
  const [numA, setNumA] = useState("");
  const [numB, setNumB] = useState("");
  const [textExtra, setTextExtra] = useState("");
  const [status, setStatus] = useState("Aktif");

  const meta = {
    seller: {
      title: "CRUD Produk (Seller)",
      subtitle: "Tambah, ubah, dan hapus data produk contoh lintas toko seller.",
      addLabel: "Tambah Produk",
      platforms: [
        "Shopee Seller",
        "TikTok Seller",
        "Lazada Seller",
        "Tokopedia Seller",
      ],
      statuses: ["Aktif", "Draf", "Arsip"],
    },
    affiliate: {
      title: "Manajemen Affiliate",
      subtitle: "Atur kampanye dan persentase komisi kreator contoh.",
      addLabel: "Tambah Kampanye",
      platforms: ["Shopee Affiliate", "TikTok Affiliate"],
      statuses: ["Aktif", "Dijeda", "Selesai"],
    },
    ads: {
      title: "Manajemen Ads",
      subtitle: "Kelola kampanye iklan dan anggaran harian contoh.",
      addLabel: "Tambah Iklan",
      platforms: ["Meta Ads", "TikTok Ads", "Shopee Ads"],
      statuses: ["Aktif", "Dijeda", "Draf"],
    },
  }[segment];

  const openCreate = () => {
    setEditingId(null);
    setName("");
    setSku("");
    setPlatform(meta.platforms[0]);
    setNumA("");
    setNumB("");
    setTextExtra(segment === "ads" ? "GMV Max" : "");
    setStatus("Aktif");
    setModalOpen(true);
  };

  const openEditProduct = (item: SellerProduct) => {
    setEditingId(item.id);
    setName(item.name);
    setSku(item.sku);
    setPlatform(item.platform);
    setNumA(String(item.price));
    setNumB(String(item.stock));
    setStatus(item.status);
    setModalOpen(true);
  };

  const openEditAffiliate = (item: AffiliateCampaign) => {
    setEditingId(item.id);
    setName(item.name);
    setPlatform(item.platform);
    setNumA(String(item.commissionPct));
    setTextExtra(item.target);
    setStatus(item.status);
    setModalOpen(true);
  };

  const openEditAd = (item: AdCampaign) => {
    setEditingId(item.id);
    setName(item.name);
    setPlatform(item.platform);
    setNumA(String(item.dailyBudget));
    setTextExtra(item.objective);
    setStatus(item.status);
    setModalOpen(true);
  };

  const handleSave = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;

    if (segment === "seller") {
      const next: SellerProduct = {
        id: editingId ?? `p-${Date.now()}`,
        name: trimmedName,
        sku: sku.trim() || `DC-${Date.now().toString().slice(-4)}`,
        platform: platform as SellerProduct["platform"],
        price: Math.max(0, Number(numA) || 0),
        stock: Math.max(0, Number(numB) || 0),
        status: status as SellerProduct["status"],
      };
      setProducts((prev) =>
        editingId
          ? prev.map((it) => (it.id === editingId ? next : it))
          : [next, ...prev],
      );
    } else if (segment === "affiliate") {
      const next: AffiliateCampaign = {
        id: editingId ?? `af-${Date.now()}`,
        name: trimmedName,
        platform: platform as AffiliateCampaign["platform"],
        commissionPct: Math.min(100, Math.max(0, Number(numA) || 0)),
        target: textExtra.trim() || "Semua Kreator",
        status: status as AffiliateCampaign["status"],
      };
      setAffiliates((prev) =>
        editingId
          ? prev.map((it) => (it.id === editingId ? next : it))
          : [next, ...prev],
      );
    } else {
      const next: AdCampaign = {
        id: editingId ?? `ad-${Date.now()}`,
        name: trimmedName,
        platform: platform as AdCampaign["platform"],
        dailyBudget: Math.max(0, Number(numA) || 0),
        objective: (textExtra || "GMV Max") as AdCampaign["objective"],
        status: status as AdCampaign["status"],
      };
      setAds((prev) =>
        editingId
          ? prev.map((it) => (it.id === editingId ? next : it))
          : [next, ...prev],
      );
    }

    setModalOpen(false);
  };

  const q = query.trim().toLowerCase();

  const filteredProducts = useMemo(
    () =>
      products.filter(
        (p) =>
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.platform.toLowerCase().includes(q),
      ),
    [products, q],
  );

  const filteredAffiliates = useMemo(
    () =>
      affiliates.filter(
        (a) =>
          !q ||
          a.name.toLowerCase().includes(q) ||
          a.platform.toLowerCase().includes(q) ||
          a.target.toLowerCase().includes(q),
      ),
    [affiliates, q],
  );

  const filteredAds = useMemo(
    () =>
      ads.filter(
        (a) =>
          !q ||
          a.name.toLowerCase().includes(q) ||
          a.platform.toLowerCase().includes(q) ||
          a.objective.toLowerCase().includes(q),
      ),
    [ads, q],
  );

  return (
    <section className="space-y-4">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          {!embedded && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2C4F8A] hover:text-[#0E3A82] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali ke Platform</span>
            </button>
          )}
          <div className="flex items-center gap-2.5 flex-wrap">
            {embedded ? (
              <h2 className="font-headline text-2xl font-medium text-[#07152E]">
                {meta.title}
              </h2>
            ) : (
              <h1 className="font-headline text-3xl font-medium text-[#07152E]">
                {meta.title}
              </h1>
            )}
            <span className="font-spec text-[10px] px-2.5 py-0.5 rounded-full bg-[#E9F1FC] text-[#0E3A82]">
              Data Contoh (Prototype)
            </span>
          </div>
          <p className="text-xs md:text-sm text-[#4B6084]">{meta.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="h-9 px-4 rounded-full bg-[#0E3A82] hover:bg-[#174E9E] text-[#FFFFFF] text-xs font-medium inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer transition-colors w-fit"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{meta.addLabel}</span>
        </button>
      </div>

      {/* Segment Switcher + Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {!embedded ? (
          <div className="flex items-center gap-1.5 flex-wrap">
            {(
              [
                { id: "seller", label: `Seller (${products.length})` },
                { id: "affiliate", label: `Affiliate (${affiliates.length})` },
                { id: "ads", label: `Ads (${ads.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  onChangeSegment(tab.id);
                  setQuery("");
                  setModalOpen(false);
                }}
                className={`h-8 px-3.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  segment === tab.id
                    ? "bg-[#0E3A82] text-[#FFFFFF]"
                    : "bg-[#FFFFFF] border border-[rgba(14,58,130,0.18)] text-[#354B70] hover:bg-[#F4F7FC]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        ) : (
          <div />
        )}

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-[#6B7E9D] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari data..."
            className="w-full h-9 pl-9 pr-3 rounded-full border border-[rgba(14,58,130,0.18)] bg-[#FFFFFF] text-xs text-[#07152E] placeholder:text-[#8CA0BF] focus:outline-none focus:border-[#0E3A82]"
          />
        </div>
      </div>

      {/* Table Card */}
      <div className="rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.14)] overflow-x-auto">
        {segment === "seller" && (
          <table className="w-full text-left text-xs min-w-[680px]">
            <thead className="bg-[#F6F8FC] text-[#4B6084] border-b border-[rgba(14,58,130,0.12)]">
              <tr>
                <th className="py-3 px-4 font-semibold">Produk</th>
                <th className="py-3 px-4 font-semibold">SKU</th>
                <th className="py-3 px-4 font-semibold">Platform</th>
                <th className="py-3 px-4 font-semibold">Harga</th>
                <th className="py-3 px-4 font-semibold">Stok</th>
                <th className="py-3 px-4 font-semibold">Status</th>
                <th className="py-3 px-4 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(14,58,130,0.08)]">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-8 text-center text-[#6B7E9D]"
                  >
                    Belum ada produk sesuai pencarian.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((item) => (
                  <tr key={item.id} className="hover:bg-[#F9FBFE]">
                    <td className="py-3 px-4 font-medium text-[#07152E]">
                      {item.name}
                    </td>
                    <td className="py-3 px-4 font-spec text-[#4B6084]">
                      {item.sku}
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-1.5 text-[#07152E]">
                        <span className="w-5 h-5 rounded bg-[#F6F8FC] flex items-center justify-center p-0.5 overflow-hidden shrink-0">
                          <BrandLogo
                            id={PLATFORM_LOGO[item.platform]}
                            className="w-4 h-4"
                          />
                        </span>
                        <span>{item.platform}</span>
                      </span>
                    </td>
                    <td className="py-3 px-4 font-spec text-[#07152E]">
                      {formatRupiah(item.price)}
                    </td>
                    <td className="py-3 px-4 font-spec text-[#07152E]">
                      {item.stock}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${statusClass(item.status)}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        aria-label={`Edit ${item.name}`}
                        onClick={() => openEditProduct(item)}
                        className="p-1.5 rounded-lg hover:bg-[#E9F1FC] text-[#0E3A82] cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Hapus ${item.name}`}
                        onClick={() =>
                          setProducts((prev) =>
                            prev.filter((p) => p.id !== item.id),
                          )
                        }
                        className="p-1.5 rounded-lg hover:bg-[#FDF2F2] text-[#9B2C2C] cursor-pointer ml-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}

        {segment === "affiliate" && (
          <table className="w-full text-left text-xs min-w-[620px]">
            <thead className="bg-[#F6F8FC] text-[#4B6084] border-b border-[rgba(14,58,130,0.12)]">
              <tr>
                <th className="py-3 px-4 font-semibold">Kampanye</th>
                <th className="py-3 px-4 font-semibold">Platform</th>
                <th className="py-3 px-4 font-semibold">Komisi</th>
                <th className="py-3 px-4 font-semibold">Target</th>
                <th className="py-3 px-4 font-semibold">Status</th>
                <th className="py-3 px-4 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(14,58,130,0.08)]">
              {filteredAffiliates.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-[#6B7E9D]">
                    Belum ada kampanye affiliate sesuai pencarian.
                  </td>
                </tr>
              ) : (
                filteredAffiliates.map((item) => (
                  <tr key={item.id} className="hover:bg-[#F9FBFE]">
                    <td className="py-3 px-4 font-medium text-[#07152E]">
                      {item.name}
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-1.5 text-[#07152E]">
                        <span className="w-5 h-5 rounded bg-[#F6F8FC] flex items-center justify-center p-0.5 overflow-hidden shrink-0">
                          <BrandLogo
                            id={PLATFORM_LOGO[item.platform]}
                            className="w-4 h-4"
                          />
                        </span>
                        <span>{item.platform}</span>
                      </span>
                    </td>
                    <td className="py-3 px-4 font-spec text-[#07152E]">
                      {item.commissionPct}%
                    </td>
                    <td className="py-3 px-4 text-[#4B6084]">{item.target}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${statusClass(item.status)}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        aria-label={`Edit ${item.name}`}
                        onClick={() => openEditAffiliate(item)}
                        className="p-1.5 rounded-lg hover:bg-[#E9F1FC] text-[#0E3A82] cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Hapus ${item.name}`}
                        onClick={() =>
                          setAffiliates((prev) =>
                            prev.filter((a) => a.id !== item.id),
                          )
                        }
                        className="p-1.5 rounded-lg hover:bg-[#FDF2F2] text-[#9B2C2C] cursor-pointer ml-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}

        {segment === "ads" && (
          <table className="w-full text-left text-xs min-w-[620px]">
            <thead className="bg-[#F6F8FC] text-[#4B6084] border-b border-[rgba(14,58,130,0.12)]">
              <tr>
                <th className="py-3 px-4 font-semibold">Kampanye Iklan</th>
                <th className="py-3 px-4 font-semibold">Platform</th>
                <th className="py-3 px-4 font-semibold">Anggaran / Hari</th>
                <th className="py-3 px-4 font-semibold">Tujuan</th>
                <th className="py-3 px-4 font-semibold">Status</th>
                <th className="py-3 px-4 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(14,58,130,0.08)]">
              {filteredAds.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-[#6B7E9D]">
                    Belum ada kampanye iklan sesuai pencarian.
                  </td>
                </tr>
              ) : (
                filteredAds.map((item) => (
                  <tr key={item.id} className="hover:bg-[#F9FBFE]">
                    <td className="py-3 px-4 font-medium text-[#07152E]">
                      {item.name}
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-1.5 text-[#07152E]">
                        <span className="w-5 h-5 rounded bg-[#F6F8FC] flex items-center justify-center p-0.5 overflow-hidden shrink-0">
                          <BrandLogo
                            id={PLATFORM_LOGO[item.platform]}
                            className="w-4 h-4"
                          />
                        </span>
                        <span>{item.platform}</span>
                      </span>
                    </td>
                    <td className="py-3 px-4 font-spec text-[#07152E]">
                      {formatRupiah(item.dailyBudget)}
                    </td>
                    <td className="py-3 px-4 text-[#4B6084]">
                      {item.objective}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${statusClass(item.status)}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        aria-label={`Edit ${item.name}`}
                        onClick={() => openEditAd(item)}
                        className="p-1.5 rounded-lg hover:bg-[#E9F1FC] text-[#0E3A82] cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Hapus ${item.name}`}
                        onClick={() =>
                          setAds((prev) => prev.filter((a) => a.id !== item.id))
                        }
                        className="p-1.5 rounded-lg hover:bg-[#FDF2F2] text-[#9B2C2C] cursor-pointer ml-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>

      <p className="text-[11px] text-[#6B7E9D]">
        Catatan prototype: perubahan Create/Edit/Delete disimpan sementara di
        memori browser dan belum tersinkron ke database atau API
        marketplace live.
      </p>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#07152E]/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.2)] p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-2xl font-medium text-[#07152E]">
                {editingId ? "Edit Data" : meta.addLabel}
              </h3>
              <button
                type="button"
                aria-label="Tutup form"
                onClick={() => setModalOpen(false)}
                className="text-[#6B7E9D] hover:text-[#07152E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-3">
              <div>
                <label className="block text-[11px] font-medium text-[#091834] mb-1">
                  {segment === "seller" ? "Nama Produk" : "Nama Kampanye"}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-10 px-3.5 rounded-xl border border-[rgba(14,58,130,0.2)] bg-[#F9FBFE] text-sm text-[#07152E] focus:outline-none focus:border-[#0E3A82]"
                />
              </div>

              {segment === "seller" && (
                <div>
                  <label className="block text-[11px] font-medium text-[#091834] mb-1">
                    SKU
                  </label>
                  <input
                    type="text"
                    value={sku}
                    onChange={(e) => setSku(e.target.value)}
                    placeholder="Contoh: DC-KML-01"
                    className="w-full h-10 px-3.5 rounded-xl border border-[rgba(14,58,130,0.2)] bg-[#F9FBFE] text-sm text-[#07152E] focus:outline-none focus:border-[#0E3A82]"
                  />
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-[#091834] mb-1">
                    Platform
                  </label>
                  <select
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-[rgba(14,58,130,0.2)] bg-[#F9FBFE] text-xs text-[#07152E] focus:outline-none focus:border-[#0E3A82]"
                  >
                    {meta.platforms.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[#091834] mb-1">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-[rgba(14,58,130,0.2)] bg-[#F9FBFE] text-xs text-[#07152E] focus:outline-none focus:border-[#0E3A82]"
                  >
                    {meta.statuses.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-[#091834] mb-1">
                    {segment === "seller"
                      ? "Harga (Rp)"
                      : segment === "affiliate"
                        ? "Komisi (%)"
                        : "Anggaran / Hari (Rp)"}
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={numA}
                    onChange={(e) => setNumA(e.target.value)}
                    className="w-full h-10 px-3.5 rounded-xl border border-[rgba(14,58,130,0.2)] bg-[#F9FBFE] text-sm text-[#07152E] focus:outline-none focus:border-[#0E3A82]"
                  />
                </div>

                {segment === "seller" ? (
                  <div>
                    <label className="block text-[11px] font-medium text-[#091834] mb-1">
                      Stok
                    </label>
                    <input
                      type="number"
                      min="0"
                      required
                      value={numB}
                      onChange={(e) => setNumB(e.target.value)}
                      className="w-full h-10 px-3.5 rounded-xl border border-[rgba(14,58,130,0.2)] bg-[#F9FBFE] text-sm text-[#07152E] focus:outline-none focus:border-[#0E3A82]"
                    />
                  </div>
                ) : segment === "affiliate" ? (
                  <div>
                    <label className="block text-[11px] font-medium text-[#091834] mb-1">
                      Target
                    </label>
                    <input
                      type="text"
                      value={textExtra}
                      onChange={(e) => setTextExtra(e.target.value)}
                      placeholder="Kreator Fashion"
                      className="w-full h-10 px-3.5 rounded-xl border border-[rgba(14,58,130,0.2)] bg-[#F9FBFE] text-sm text-[#07152E] focus:outline-none focus:border-[#0E3A82]"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-[11px] font-medium text-[#091834] mb-1">
                      Tujuan
                    </label>
                    <select
                      value={textExtra || "GMV Max"}
                      onChange={(e) => setTextExtra(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl border border-[rgba(14,58,130,0.2)] bg-[#F9FBFE] text-xs text-[#07152E] focus:outline-none focus:border-[#0E3A82]"
                    >
                      <option value="GMV Max">GMV Max</option>
                      <option value="Konversi">Konversi</option>
                      <option value="Traffic">Traffic</option>
                    </select>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="h-9 px-4 rounded-full border border-[rgba(14,58,130,0.2)] text-xs font-medium text-[#0E3A82] cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="h-9 px-5 rounded-full bg-[#0E3A82] hover:bg-[#174E9E] text-[#FFFFFF] text-xs font-medium cursor-pointer"
                >
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
