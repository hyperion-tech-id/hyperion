"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  Lock,
  ShieldCheck,
  Smartphone,
  Tag,
  X,
  XCircle,
} from "lucide-react";
import {
  BILLING_PLANS,
  PROMO_CODES,
  calculatePromoDiscount,
  formatIDR,
  formatWibNow,
  loadStoredInvoices,
  makeOrderId,
  saveStoredInvoices,
  saveStoredPlan,
  type PromoRule,
} from "@/lib/billing";
import { HyperionMark } from "./HyperionMark";
import { PaymentLogo } from "./PaymentLogos";

type MethodCategory = "qris" | "va" | "ewallet" | "card";
type BankId = "bca_va" | "mandiri_va" | "bni_va" | "bri_va";
type EwalletId = "gopay" | "shopeepay";

const VA_BANKS: readonly {
  id: BankId;
  label: string;
  vaLabel: string;
  vaNumber: string;
}[] = [
  {
    id: "bca_va",
    label: "BCA Virtual Account",
    vaLabel: "Nomor Virtual Account BCA",
    vaNumber: "8808 0012 3456 7890",
  },
  {
    id: "mandiri_va",
    label: "Mandiri Bill Payment",
    vaLabel: "Kode Pembayaran Mandiri",
    vaNumber: "8901 0045 6789 0123",
  },
  {
    id: "bni_va",
    label: "BNI Virtual Account",
    vaLabel: "Nomor Virtual Account BNI",
    vaNumber: "8810 0078 9012 3456",
  },
  {
    id: "bri_va",
    label: "BRI Virtual Account",
    vaLabel: "Nomor BRIVA",
    vaNumber: "8820 0099 1122 3344",
  },
];

const EWALLETS: readonly { id: EwalletId; label: string }[] = [
  { id: "gopay", label: "GoPay" },
  { id: "shopeepay", label: "ShopeePay" },
];

// Deterministic decorative fake QR pattern (NOT a scannable payment QR)
function MockQrisSvg() {
  const size = 21;
  const cells: { x: number; y: number }[] = [];
  const isFinder = (x: number, y: number) =>
    (x < 7 && y < 7) || (x >= size - 7 && y < 7) || (x < 7 && y >= size - 7);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (isFinder(x, y)) continue;
      if ((x * 13 + y * 29 + x * y * 7) % 11 < 5) cells.push({ x, y });
    }
  }
  const drawFinder = (ox: number, oy: number) => (
    <g key={`f-${ox}-${oy}`}>
      <rect x={ox} y={oy} width={7} height={7} rx={1} fill="#07152E" />
      <rect x={ox + 1} y={oy + 1} width={5} height={5} rx={0.6} fill="#FFFFFF" />
      <rect x={ox + 2} y={oy + 2} width={3} height={3} rx={0.4} fill="#0E3A82" />
    </g>
  );

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className="w-28 h-28 shrink-0"
      aria-label="Ilustrasi QRIS Simulasi"
    >
      <rect width={size} height={size} fill="#FFFFFF" />
      {drawFinder(0, 0)}
      {drawFinder(size - 7, 0)}
      {drawFinder(0, size - 7)}
      {cells.map((c) => (
        <rect
          key={`${c.x}-${c.y}`}
          x={c.x}
          y={c.y}
          width={0.92}
          height={0.92}
          rx={0.18}
          fill="#07152E"
        />
      ))}
    </svg>
  );
}

function RadioDot({ active }: { active: boolean }) {
  return (
    <span
      className={`w-4 h-4 rounded-full border-[1.75px] shrink-0 flex items-center justify-center transition-colors ${
        active ? "border-[#0E3A82] bg-[#0E3A82]" : "border-[#B8C6DB]"
      }`}
    >
      {active && <span className="w-1.5 h-1.5 rounded-full bg-[#FFFFFF]" />}
    </span>
  );
}

export function PembayaranClient() {
  const router = useRouter();
  const params = useSearchParams();

  const kind = params.get("kind") === "topup" ? "topup" : "plan";
  const requestedPlanName = params.get("plan") ?? "Growth";
  const cycleParam = params.get("cycle") === "Bulanan" ? "Bulanan" : "Tahunan";
  const topupAmountParam = Number(params.get("amount") ?? 50000);
  const topupAmount =
    Number.isFinite(topupAmountParam) && topupAmountParam > 0
      ? topupAmountParam
      : 50000;

  const plan =
    BILLING_PLANS.find((p) => p.name === requestedPlanName && !p.isFree) ??
    BILLING_PLANS.find((p) => p.name === "Growth")!;

  const baseAmount =
    kind === "topup"
      ? topupAmount
      : cycleParam === "Tahunan"
        ? plan.yearlyTotalAmount
        : plan.monthlyAmount;

  const itemTitle =
    kind === "topup"
      ? `Top-Up Kredit Token ${formatIDR(topupAmount)}`
      : `Paket ${plan.name}`;

  const itemSubtitle =
    kind === "topup"
      ? "Kuota ekstra Chatbot Analisis Data · aktif 60–90 hari"
      : cycleParam === "Tahunan"
        ? `Tagihan tahunan · ${plan.yearlyPrice} / bulan × 12`
        : `Tagihan bulanan · dapat dibatalkan kapan saja`;

  const [orderId, setOrderId] = useState("HYP-SIM-00000");
  const [category, setCategory] = useState<MethodCategory>("qris");
  const [bankId, setBankId] = useState<BankId>("bca_va");
  const [ewalletId, setEwalletId] = useState<EwalletId>("gopay");
  const [step, setStep] = useState<"checkout" | "pay" | "processing" | "success" | "failed">("checkout");
  const [copied, setCopied] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(24 * 60 - 1);
  const [completedAt, setCompletedAt] = useState("");

  // Promo code state
  const [promoOpen, setPromoOpen] = useState(false);
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<PromoRule | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);

  useEffect(() => {
    setOrderId(makeOrderId(kind === "topup" ? "TUP" : "PLN"));
  }, [kind, plan.name, cycleParam, topupAmount]);

  useEffect(() => {
    if (step !== "checkout" && step !== "pay") return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [step]);

  const selectedBank = VA_BANKS.find((b) => b.id === bankId) ?? VA_BANKS[0];
  const selectedWallet =
    EWALLETS.find((w) => w.id === ewalletId) ?? EWALLETS[0];

  const activeMethodLabel =
    category === "qris"
      ? "QRIS"
      : category === "va"
        ? selectedBank.label
        : category === "ewallet"
          ? selectedWallet.label
          : "Kartu Kredit / Debit";

  const discount = calculatePromoDiscount(baseAmount, appliedPromo);
  const finalAmount = Math.max(0, baseAmount - discount);
  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  const handleApplyPromo = (rawCode?: string) => {
    const code = (rawCode ?? promoInput).trim().toUpperCase();
    setPromoError(null);
    if (!code) {
      setPromoError("Masukkan kode promo terlebih dahulu.");
      return;
    }
    const found = PROMO_CODES.find((p) => p.code === code);
    if (!found) {
      setPromoError("Kode tidak valid. Coba: HEMAT10, DISKON20, atau HYPERION50.");
      return;
    }
    if (found.minAmount && baseAmount < found.minAmount) {
      setPromoError(
        `Minimal transaksi ${formatIDR(found.minAmount)} untuk kode ${found.code}.`,
      );
      return;
    }
    setAppliedPromo(found);
    setPromoInput(found.code);
    setPromoOpen(false);
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text.replace(/\s+/g, ""));
    } catch {
      // Ignore clipboard failures in sandbox
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const persistResult = (status: "Lunas" | "Dibatalkan", ts: string) => {
    const prev = loadStoredInvoices();
    saveStoredInvoices([
      {
        orderId,
        title:
          kind === "topup" ? itemTitle : `${itemTitle} (${cycleParam})`,
        method: activeMethodLabel,
        amount: finalAmount,
        discount: discount > 0 ? discount : undefined,
        promoCode: appliedPromo?.code,
        status,
        createdAt: ts,
      },
      ...prev,
    ]);
    if (status === "Lunas" && kind === "plan") {
      saveStoredPlan({
        name: plan.name,
        cycle: cycleParam,
        price: cycleParam === "Tahunan" ? plan.yearlyPrice : plan.monthlyPrice,
      });
    }
  };

  const handleSimulateSuccess = () => {
    setStep("processing");
    const ts = formatWibNow();
    window.setTimeout(() => {
      setCompletedAt(ts);
      persistResult("Lunas", ts);
      setStep("success");
    }, 950);
  };

  const handleSimulateCancel = () => {
    const ts = formatWibNow();
    setCompletedAt(ts);
    persistResult("Dibatalkan", ts);
    setStep("failed");
  };

  // Non-checkout status views (centered clean sheet)
  if (step === "processing" || step === "success" || step === "failed") {
    return (
      <div className="min-h-[100dvh] bg-[#F6F8FC] flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.14)] shadow-[0_24px_60px_-24px_rgba(7,21,46,0.14)] p-7 sm:p-8 text-center space-y-5">
          {step === "processing" && (
            <>
              <Loader2 className="w-9 h-9 animate-spin text-[#0E3A82] mx-auto" />
              <div className="space-y-1">
                <h1 className="font-headline text-2xl font-medium text-[#07152E]">
                  Memverifikasi pembayaran...
                </h1>
                <p className="text-xs text-[#6B7E9D]">
                  Simulasi Midtrans Sandbox · {orderId}
                </p>
              </div>
            </>
          )}

          {step === "success" && (
            <>
              <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" strokeWidth={1.85} />
              </div>
              <div>
                <h1 className="font-headline text-3xl font-medium text-[#07152E]">
                  Pembayaran Berhasil
                </h1>
                <p className="text-xs text-[#4B6084] mt-1">
                  Simulasi selesai — tidak ada dana asli yang ditarik.
                </p>
              </div>
              <div className="rounded-xl bg-[#F8FAFE] border border-[rgba(14,58,130,0.1)] p-4 text-left text-xs space-y-2">
                <div className="flex justify-between gap-2">
                  <span className="text-[#6B7E9D]">Order ID</span>
                  <span className="font-spec text-[#07152E]">{orderId}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#6B7E9D]">Item</span>
                  <span className="font-medium text-[#07152E]">
                    {kind === "topup"
                      ? itemTitle
                      : `${itemTitle} (${cycleParam})`}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#6B7E9D]">Metode</span>
                  <span className="font-medium text-[#07152E]">
                    {activeMethodLabel}
                  </span>
                </div>
                {appliedPromo && discount > 0 && (
                  <div className="flex justify-between gap-2 text-emerald-700">
                    <span>Promo ({appliedPromo.code})</span>
                    <span className="font-medium">− {formatIDR(discount)}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-[rgba(14,58,130,0.1)] flex justify-between gap-2 text-sm">
                  <span className="font-medium text-[#07152E]">Total</span>
                  <span className="font-semibold text-[#0E3A82]">
                    {formatIDR(finalAmount)}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#6B7E9D]">Waktu</span>
                  <span className="text-[#07152E]">{completedAt}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => router.push("/beranda?tab=billing")}
                className="w-full h-11 rounded-full bg-[#0E3A82] hover:bg-[#174E9E] text-[#FFFFFF] text-sm font-medium cursor-pointer transition-colors"
              >
                Kembali ke Kelola Langganan
              </button>
            </>
          )}

          {step === "failed" && (
            <>
              <div className="w-14 h-14 rounded-full bg-red-50 border border-red-200 text-red-600 flex items-center justify-center mx-auto">
                <XCircle className="w-7 h-7" strokeWidth={1.85} />
              </div>
              <div>
                <h1 className="font-headline text-3xl font-medium text-[#07152E]">
                  Pembayaran Dibatalkan
                </h1>
                <p className="text-xs text-[#4B6084] mt-1">
                  Transaksi simulasi dicatat di Riwayat Tagihan.
                </p>
              </div>
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep("checkout")}
                  className="flex-1 h-10 rounded-full border border-[#0E3A82]/30 text-[#0E3A82] hover:bg-[#E9F1FC] text-xs font-medium cursor-pointer transition-colors"
                >
                  Coba Lagi
                </button>
                <button
                  type="button"
                  onClick={() => router.push("/beranda?tab=billing")}
                  className="flex-1 h-10 rounded-full bg-[#0E3A82] hover:bg-[#174E9E] text-[#FFFFFF] text-xs font-medium cursor-pointer transition-colors"
                >
                  Kelola Langganan
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  // Main Stripe-inspired 2-column full-height checkout page
  return (
    <div className="min-h-[100dvh] grid grid-cols-1 lg:grid-cols-12 bg-[#FFFFFF] text-[#07152E]">
      {/* Left Half: Calm Order Summary on #F6F8FC */}
      <aside className="lg:col-span-5 bg-[#F6F8FC] border-b lg:border-b-0 lg:border-r border-[rgba(14,58,130,0.12)] px-5 py-5 sm:px-10 lg:px-12 lg:py-10 flex flex-col justify-between gap-5 lg:gap-8">
        <div className="max-w-md w-full lg:ml-auto space-y-5 lg:space-y-8">
          {/* Top Brand + Back */}
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/beranda?tab=billing"
              className="inline-flex items-center gap-2 text-xs font-medium text-[#2C4F8A] hover:text-[#0E3A82] transition-colors group"
            >
              <ArrowLeft
                className="w-4 h-4 transition-transform group-hover:-translate-x-0.5"
                strokeWidth={1.8}
              />
              <div className="w-6 h-6 rounded-full bg-[#0E3A82] flex items-center justify-center p-1">
                <HyperionMark
                  leftFill="#FFFFFF"
                  rightFill="#FFFFFF"
                  accentFill="#A3CAF9"
                />
              </div>
              <span className="font-cinzel text-xs tracking-[0.2em] text-[#0E3A82] font-semibold">
                HYPERION
              </span>
            </Link>

            <span className="font-spec text-[9.5px] font-semibold px-2 py-0.5 rounded bg-amber-100/90 text-amber-800 border border-amber-300/70">
              SANDBOX
            </span>
          </div>

          {/* Big Clear Amount */}
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#4B6084]">
              Total pembayaran {kind === "topup" ? "top-up" : cycleParam.toLowerCase()}
            </p>
            <div className="flex items-baseline gap-2.5 flex-wrap">
              <h1 className="font-headline text-4xl sm:text-[42px] leading-none font-semibold text-[#07152E]">
                {formatIDR(finalAmount)}
              </h1>
              {appliedPromo && discount > 0 && (
                <span className="text-sm font-medium text-red-600/80 line-through decoration-red-500">
                  {formatIDR(baseAmount)}
                </span>
              )}
            </div>
          </div>

          {/* Selected Item Row */}
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[rgba(14,58,130,0.12)]">
              <div className="space-y-0.5 min-w-0">
                <p className="text-sm font-semibold text-[#07152E]">
                  {itemTitle}
                </p>
                <p className="text-xs text-[#4B6084] leading-relaxed">
                  {itemSubtitle}
                </p>
              </div>
              <span className="text-sm font-medium text-[#07152E] shrink-0">
                {formatIDR(baseAmount)}
              </span>
            </div>

            {/* Promo Code Control */}
            <div className="pb-4 border-b border-[rgba(14,58,130,0.12)] space-y-2.5">
              {appliedPromo ? (
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="inline-flex items-center gap-1.5 font-spec text-[11px] font-semibold px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <Tag className="w-3 h-3" />
                      {appliedPromo.code}
                    </span>
                    <button
                      type="button"
                      aria-label="Hapus kode promo"
                      onClick={() => {
                        setAppliedPromo(null);
                        setPromoInput("");
                        setPromoError(null);
                      }}
                      className="text-[#6B7E9D] hover:text-red-600 cursor-pointer transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <span className="text-sm font-medium text-emerald-700 shrink-0">
                    − {formatIDR(discount)}
                  </span>
                </div>
              ) : promoOpen ? (
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      id="promo-code"
                      type="text"
                      autoFocus
                      value={promoInput}
                      onChange={(e) => {
                        setPromoInput(e.target.value.toUpperCase());
                        setPromoError(null);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleApplyPromo();
                        }
                      }}
                      placeholder="Masukkan kode promo"
                      className="flex-1 h-9 px-3 rounded-lg border border-[rgba(14,58,130,0.22)] bg-[#FFFFFF] font-spec text-xs uppercase text-[#07152E] placeholder:text-[#8CA0BF] focus:outline-none focus:border-[#0E3A82]"
                    />
                    <button
                      type="button"
                      onClick={() => handleApplyPromo()}
                      className="h-9 px-4 rounded-lg bg-[#0E3A82] hover:bg-[#174E9E] text-[#FFFFFF] text-xs font-medium cursor-pointer transition-colors shrink-0"
                    >
                      Terapkan
                    </button>
                  </div>
                  {promoError && (
                    <p className="text-[11px] text-red-600">{promoError}</p>
                  )}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10.5px] text-[#6B7E9D]">
                      Coba:
                    </span>
                    {PROMO_CODES.map((p) => (
                      <button
                        key={p.code}
                        type="button"
                        onClick={() => handleApplyPromo(p.code)}
                        className="font-spec text-[10px] px-2 py-0.5 rounded bg-[#FFFFFF] hover:bg-[#E9F1FC] text-[#0E3A82] border border-[rgba(14,58,130,0.16)] cursor-pointer transition-colors"
                      >
                        {p.code}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setPromoOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0E3A82] hover:underline underline-offset-4 cursor-pointer"
                >
                  <Tag className="w-3.5 h-3.5" strokeWidth={1.8} />
                  <span>Punya kode promo?</span>
                </button>
              )}
            </div>

            {/* Final Total */}
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#4B6084]">
                <span>Subtotal</span>
                <span>{formatIDR(baseAmount)}</span>
              </div>
              <div className="flex justify-between text-[#4B6084]">
                <span>Order ID</span>
                <span className="font-spec text-[#07152E]">{orderId}</span>
              </div>
              <div className="pt-2 flex justify-between items-baseline text-sm font-semibold text-[#07152E]">
                <span>Total Tagihan</span>
                <span className="text-base text-[#0E3A82]">
                  {formatIDR(finalAmount)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Quiet Trust Note */}
        <div className="max-w-md w-full lg:ml-auto flex items-center justify-between gap-4 text-[11px] text-[#6B7E9D] pt-4">
          <span className="inline-flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-[#4B6084]" />
            Simulasi Midtrans Snap
          </span>
          <span className="inline-flex items-center gap-1 font-spec text-[#0E3A82]">
            <Clock className="w-3 h-3" />
            00:{mins}:{secs}
          </span>
        </div>
      </aside>

      {/* Right Half: Step 1 (Pilih Metode) or Step 2 (Selesaikan Pembayaran) */}
      <main className="lg:col-span-7 bg-[#FFFFFF] px-5 py-5 sm:px-10 lg:px-14 lg:py-10 flex flex-col justify-center">
        {step === "checkout" ? (
          <div className="max-w-lg w-full space-y-6">
            <div>
              <h2 className="font-headline text-2xl sm:text-3xl font-medium text-[#07152E]">
                Pilih metode pembayaran
              </h2>
              <p className="text-xs text-[#6B7E9D] mt-1">
                Tidak ada dana asli ditarik — seluruh transaksi hanya simulasi.
              </p>
            </div>

            {/* Single Unified Compact Method List (no QRIS/VA box here) */}
            <div className="rounded-xl border border-[rgba(14,58,130,0.18)] divide-y divide-[rgba(14,58,130,0.12)] overflow-hidden bg-[#FFFFFF]">
              {/* 1. QRIS */}
              <button
                type="button"
                onClick={() => setCategory("qris")}
                className={`w-full px-4 py-4 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                  category === "qris" ? "bg-[#F8FAFE]" : "hover:bg-[#FAFCFF]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <RadioDot active={category === "qris"} />
                  <PaymentLogo id="qris" />
                </div>
                <span className="text-[11px] text-[#6B7E9D] hidden sm:inline">
                  Semua e-wallet &amp; m-banking
                </span>
              </button>

              {/* 2. Virtual Account */}
              <div>
                <button
                  type="button"
                  onClick={() => setCategory("va")}
                  className={`w-full px-4 py-4 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                    category === "va" ? "bg-[#F8FAFE]" : "hover:bg-[#FAFCFF]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <RadioDot active={category === "va"} />
                    <span className="text-sm font-medium text-[#07152E]">
                      Virtual Account
                    </span>
                  </div>
                  <div className="hidden sm:flex items-center gap-2 scale-90 origin-right opacity-85">
                    <PaymentLogo id="bca_va" />
                    <PaymentLogo id="mandiri_va" />
                    <PaymentLogo id="bni_va" />
                    <PaymentLogo id="bri_va" />
                  </div>
                </button>

                {category === "va" && (
                  <div className="px-4 pb-3.5 pt-2.5 bg-[#F8FAFE] border-t border-[rgba(14,58,130,0.08)]">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {VA_BANKS.map((bank) => {
                        const active = bankId === bank.id;
                        return (
                          <button
                            key={bank.id}
                            type="button"
                            onClick={() => setBankId(bank.id)}
                            className={`h-11 px-2 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                              active
                                ? "bg-[#FFFFFF] border-[#0E3A82] ring-1 ring-[#0E3A82]"
                                : "bg-[#FFFFFF] border-[rgba(14,58,130,0.14)] hover:border-[rgba(14,58,130,0.34)]"
                            }`}
                          >
                            <PaymentLogo id={bank.id} />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* 3. E-Wallet */}
              <div>
                <button
                  type="button"
                  onClick={() => setCategory("ewallet")}
                  className={`w-full px-4 py-4 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                    category === "ewallet" ? "bg-[#F8FAFE]" : "hover:bg-[#FAFCFF]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <RadioDot active={category === "ewallet"} />
                    <span className="text-sm font-medium text-[#07152E]">
                      E-Wallet
                    </span>
                  </div>
                  <div className="hidden sm:flex items-center gap-3 scale-90 origin-right opacity-90">
                    <PaymentLogo id="gopay" />
                    <PaymentLogo id="shopeepay" />
                  </div>
                </button>

                {category === "ewallet" && (
                  <div className="px-4 pb-3.5 pt-2.5 bg-[#F8FAFE] border-t border-[rgba(14,58,130,0.08)]">
                    <div className="grid grid-cols-2 gap-2">
                      {EWALLETS.map((wallet) => {
                        const active = ewalletId === wallet.id;
                        return (
                          <button
                            key={wallet.id}
                            type="button"
                            onClick={() => setEwalletId(wallet.id)}
                            className={`h-11 px-3 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                              active
                                ? "bg-[#FFFFFF] border-[#0E3A82] ring-1 ring-[#0E3A82]"
                                : "bg-[#FFFFFF] border-[rgba(14,58,130,0.14)] hover:border-[rgba(14,58,130,0.34)]"
                            }`}
                          >
                            <PaymentLogo id={wallet.id} />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* 4. Card */}
              <button
                type="button"
                onClick={() => setCategory("card")}
                className={`w-full px-4 py-4 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                  category === "card" ? "bg-[#F8FAFE]" : "hover:bg-[#FAFCFF]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <RadioDot active={category === "card"} />
                  <span className="text-sm font-medium text-[#07152E]">
                    Kartu Kredit / Debit
                  </span>
                </div>
                <PaymentLogo id="card" />
              </button>
            </div>

            {/* Step 1 CTA */}
            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() => setStep("pay")}
                className="w-full h-11 rounded-full bg-[#0E3A82] hover:bg-[#174E9E] text-[#FFFFFF] text-sm font-medium cursor-pointer transition-colors"
              >
                Selesaikan Pembayaran · {formatIDR(finalAmount)}
              </button>
              <div className="flex items-center justify-end text-xs px-1">
                <Link
                  href="/beranda?tab=billing"
                  className="text-[#4B6084] hover:text-[#0E3A82] transition-colors"
                >
                  Kembali ke paket
                </Link>
              </div>
            </div>
          </div>
        ) : (
          /* Step 2: Selesaikan Pembayaran (QRIS / VA / E-Wallet / Card shown here) */
          <div className="max-w-lg w-full space-y-6">
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setStep("checkout")}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2C4F8A] hover:text-[#0E3A82] cursor-pointer transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.8} />
                <span>Ganti metode pembayaran</span>
              </button>
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-headline text-2xl sm:text-3xl font-medium text-[#07152E]">
                  Selesaikan pembayaran
                </h2>
                <span className="inline-flex items-center gap-1 font-spec text-[11px] text-[#0E3A82] bg-[#E9F1FC] px-2.5 py-0.5 rounded-full shrink-0">
                  <Clock className="w-3 h-3" />
                  00:{mins}:{secs}
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-[rgba(14,58,130,0.16)] bg-[#F8FAFE] p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[rgba(14,58,130,0.1)]">
                <PaymentLogo
                  id={
                    category === "qris"
                      ? "qris"
                      : category === "va"
                        ? bankId
                        : category === "ewallet"
                          ? ewalletId
                          : "card"
                  }
                />
                <span className="font-spec text-[11px] text-[#6B7E9D]">
                  {orderId}
                </span>
              </div>

              {category === "qris" && (
                <div className="flex flex-col items-center text-center gap-3 py-1">
                  <div className="p-3 rounded-xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.16)]">
                    <MockQrisSvg />
                  </div>
                  <div className="space-y-1 max-w-xs">
                    <p className="text-sm font-semibold text-[#07152E]">
                      Pindai QRIS sebesar {formatIDR(finalAmount)}
                    </p>
                    <p className="text-xs text-[#4B6084] leading-relaxed">
                      Mendukung BCA Mobile, Livin&apos;, BRImo, GoPay, OVO, DANA,
                      dan ShopeePay.
                    </p>
                  </div>
                  <span className="font-spec text-[10px] font-semibold text-amber-700 bg-amber-50 border border-amber-200 rounded-full px-3 py-0.5">
                    QR Simulasi — Jangan di-scan untuk pembayaran asli
                  </span>
                </div>
              )}

              {category === "va" && (
                <div className="space-y-2.5">
                  <p className="text-xs text-[#4B6084]">
                    {selectedBank.vaLabel} (Simulasi)
                  </p>
                  <div className="flex items-center justify-between gap-3 rounded-xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.16)] px-4 py-3.5">
                    <span className="font-spec text-base sm:text-lg font-semibold text-[#07152E] tracking-wider">
                      {selectedBank.vaNumber}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(selectedBank.vaNumber)}
                      className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md bg-[#F1F5FC] hover:bg-[#E9F1FC] text-xs font-medium text-[#0E3A82] cursor-pointer shrink-0 transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700">Disalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Salin</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-[#4B6084] leading-relaxed">
                    Transfer tepat sebesar{" "}
                    <strong className="text-[#07152E]">
                      {formatIDR(finalAmount)}
                    </strong>{" "}
                    ke nomor virtual account di atas (mode simulasi).
                  </p>
                </div>
              )}

              {category === "ewallet" && (
                <div className="flex items-start gap-3 text-xs text-[#2C4F8A] py-2">
                  <Smartphone className="w-5 h-5 text-[#0E3A82] shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    Pada mode live, sistem akan membuka aplikasi{" "}
                    <strong className="text-[#07152E]">
                      {selectedWallet.label}
                    </strong>{" "}
                    otomatis dengan nominal{" "}
                    <strong className="text-[#07152E]">
                      {formatIDR(finalAmount)}
                    </strong>
                    . Klik tombol di bawah untuk menguji pembayaran berhasil.
                  </p>
                </div>
              )}

              {category === "card" && (
                <div className="flex items-start gap-3 text-xs text-[#2C4F8A] py-2">
                  <ShieldCheck className="w-5 h-5 text-[#0E3A82] shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    Demi keamanan prototype, formulir nomor kartu asli tidak
                    diminta. Klik tombol di bawah untuk menyelesaikan simulasi
                    pembayaran sebesar{" "}
                    <strong className="text-[#07152E]">
                      {formatIDR(finalAmount)}
                    </strong>
                    .
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={handleSimulateSuccess}
                className="w-full h-11 rounded-full bg-[#0E3A82] hover:bg-[#174E9E] text-[#FFFFFF] text-sm font-medium cursor-pointer transition-colors"
              >
                Simulasikan Pembayaran Berhasil
              </button>
              <div className="flex items-center justify-between text-xs px-1">
                <button
                  type="button"
                  onClick={handleSimulateCancel}
                  className="text-[#6B7E9D] hover:text-red-600 cursor-pointer transition-colors"
                >
                  Simulasikan batal / gagal
                </button>
                <button
                  type="button"
                  onClick={() => setStep("checkout")}
                  className="text-[#4B6084] hover:text-[#0E3A82] cursor-pointer transition-colors"
                >
                  Ganti metode
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
