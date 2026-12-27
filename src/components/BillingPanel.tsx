"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, CheckCircle2, CreditCard, ReceiptText } from "lucide-react";
import {
  BILLING_PLANS,
  formatIDR,
  type BillingPlan,
  type SelectedPlanInfo,
  type SimulatedInvoice,
} from "@/lib/billing";

export type { SelectedPlanInfo, SimulatedInvoice };

interface BillingPanelProps {
  currentPlan: SelectedPlanInfo | null;
  onSelectPlan: (plan: SelectedPlanInfo | null) => void;
  invoices?: SimulatedInvoice[];
}

export function BillingPanel({
  currentPlan,
  onSelectPlan,
  invoices = [],
}: BillingPanelProps) {
  const router = useRouter();
  const [isYearly, setIsYearly] = useState(false);

  const handleChoosePlan = (plan: BillingPlan) => {
    const cycle = isYearly ? "Tahunan" : "Bulanan";
    const unitPriceLabel = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
    if (plan.isFree) {
      onSelectPlan({ name: plan.name, cycle, price: unitPriceLabel });
      return;
    }
    const q = new URLSearchParams({
      kind: "plan",
      plan: plan.name,
      cycle,
    });
    router.push(`/pembayaran?${q.toString()}`);
  };

  const handleChooseTopUp = (amount: number) => {
    const q = new URLSearchParams({
      kind: "topup",
      amount: String(amount),
    });
    router.push(`/pembayaran?${q.toString()}`);
  };

  return (
    <div className="space-y-4 md:space-y-5">
      {/* Status Langganan Saat Ini */}
      <section className="rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.14)] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#E9F1FC] text-[#0E3A82] flex items-center justify-center shrink-0">
            <CreditCard className="w-4 h-4" strokeWidth={1.8} />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="font-headline text-xl font-medium text-[#07152E]">
                {currentPlan ? `Paket ${currentPlan.name}` : "Belum aktif"}
              </h2>
              <span className="font-spec text-[10px] px-2.5 py-0.5 rounded-full bg-[#E9F1FC] text-[#0E3A82]">
                {currentPlan ? "Aktif (Simulasi)" : "Prototype"}
              </span>
            </div>
            <p className="text-xs text-[#4B6084] mt-0.5">
              {currentPlan
                ? `${currentPlan.price} / bulan · ditagih ${currentPlan.cycle.toLowerCase()} via simulasi Midtrans.`
                : "Pilih paket berbayar untuk langsung masuk ke halaman pembayaran Midtrans Snap."}
            </p>
          </div>
        </div>

        {currentPlan && (
          <button
            type="button"
            onClick={() => onSelectPlan(null)}
            className="h-8 px-3.5 rounded-full border border-[rgba(14,58,130,0.22)] hover:bg-[#FDF2F2] hover:border-[#E5A3A3] hover:text-[#9B2C2C] text-xs font-medium text-[#4B6084] cursor-pointer transition-colors shrink-0 w-fit"
          >
            Batalkan (Simulasi)
          </button>
        )}
      </section>

      {/* Pilih Paket */}
      <section className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-headline text-xl font-medium text-[#07152E]">
              Pilih Paket
            </h2>
            <p className="text-[11px] text-[#4B6084]">
              Trial 3 hari tersedia. Paket berbayar diarahkan ke halaman
              pembayaran simulasi Midtrans Snap.
            </p>
          </div>

          <div
            className="flex items-center bg-[#0E3A82] rounded-full p-1 w-fit cursor-pointer select-none"
            onClick={() => setIsYearly(!isYearly)}
            role="group"
            aria-label="Pilih periode tagihan"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsYearly(false);
              }}
              className={`px-3.5 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                !isYearly ? "bg-[#FFFFFF] text-[#0E3A82]" : "text-[#E8F1FF]"
              }`}
            >
              Bulanan
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsYearly(true);
              }}
              className={`px-3.5 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                isYearly ? "bg-[#FFFFFF] text-[#0E3A82]" : "text-[#E8F1FF]"
              }`}
            >
              <span>Tahunan</span>
              <span
                className={`text-[9.5px] font-semibold px-1.5 py-0.5 rounded-full transition-colors ${
                  isYearly
                    ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
                    : "bg-emerald-500 text-white"
                }`}
              >
                -25%
              </span>
            </button>
          </div>
        </div>

        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 lg:snap-none">
          {BILLING_PLANS.map((plan) => {
            const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
            const cycle = isYearly ? "Tahunan" : "Bulanan";
            const isCurrent =
              currentPlan?.name === plan.name &&
              (plan.isFree || currentPlan?.cycle === cycle);

            return (
              <div
                key={plan.name}
                className={`w-[80vw] max-w-[300px] sm:w-auto sm:min-w-[272px] sm:max-w-none shrink-0 sm:flex-1 snap-center flex flex-col border-[2px] ${
                  isCurrent || plan.isPopular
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
                  {isCurrent ? (
                    <span className="font-spec text-[10px] px-2.5 py-0.5 rounded-full bg-[#0E3A82] text-[#FFFFFF] inline-flex items-center gap-1 shrink-0 whitespace-nowrap">
                      <Check className="w-3 h-3" />
                      Aktif
                    </span>
                  ) : plan.isPopular ? (
                    <span className="font-spec text-[10px] bg-[#E9F1FC] border border-[#0E3A82]/35 rounded-full px-2.5 py-0.5 text-[#0E3A82] whitespace-nowrap shrink-0">
                      Populer
                    </span>
                  ) : null}
                </div>

                <div className="mt-5 min-h-[60px]">
                  {isYearly && plan.discountBadge && (
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium text-red-600/85 line-through decoration-red-500 decoration-[1.5px]">
                        {plan.monthlyPrice}
                      </span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap">
                        {plan.discountBadge}
                      </span>
                    </div>
                  )}
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-headline text-4xl font-semibold text-[#0E3A82] whitespace-nowrap">
                      {price}
                    </span>
                    {!plan.isFree && (
                      <span className="text-xs text-[#4B6084] whitespace-nowrap">
                        / bulan
                      </span>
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

                <button
                  type="button"
                  disabled={isCurrent}
                  onClick={() => handleChoosePlan(plan)}
                  className={`mt-8 w-full text-center text-xs font-medium py-2.5 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                    isCurrent
                      ? "bg-[#E9F1FC] text-[#0E3A82] cursor-default"
                      : plan.isFree
                        ? "border border-[#0E3A82] text-[#0E3A82] hover:bg-[#E9F1FC]"
                        : "bg-[#0E3A82] text-[#FFFFFF] hover:bg-[#174E9E]"
                  }`}
                >
                  {isCurrent ? "Paket Aktif" : plan.ctaLabel}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Add-On Top-Up Token */}
      <section className="rounded-2xl bg-[#F9FBFE] border border-[rgba(14,58,130,0.14)] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-[#07152E]">
            Add-On Top-Up Kredit Token
          </h3>
          <p className="text-xs text-[#4B6084] mt-0.5">
            Khusus kuota ekstra Chatbot Analisis Data / MCP (masa aktif 60–90
            hari). Pembayaran melalui halaman simulasi Midtrans Snap.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleChooseTopUp(50000)}
            className="h-8 px-3.5 rounded-full border border-[rgba(14,58,130,0.25)] bg-[#FFFFFF] hover:bg-[#E9F1FC] text-[#0E3A82] text-xs font-medium cursor-pointer transition-colors"
          >
            + Rp 50rb
          </button>
          <button
            type="button"
            onClick={() => handleChooseTopUp(100000)}
            className="h-8 px-3.5 rounded-full bg-[#0E3A82] hover:bg-[#174E9E] text-[#FFFFFF] text-xs font-medium cursor-pointer transition-colors"
          >
            + Rp 100rb
          </button>
        </div>
      </section>

      {/* Riwayat Tagihan */}
      <section className="rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.14)] overflow-hidden">
        {invoices.length === 0 ? (
          <div className="p-5 text-center space-y-1.5">
            <div className="w-10 h-10 rounded-full bg-[#F6F8FC] text-[#0E3A82] flex items-center justify-center mx-auto">
              <ReceiptText className="w-4 h-4" />
            </div>
            <h3 className="font-headline text-xl font-medium text-[#07152E]">
              Riwayat Tagihan
            </h3>
            <p className="text-xs text-[#4B6084] max-w-md mx-auto">
              Belum ada transaksi. Selesaikan simulasi pembayaran di halaman
              checkout untuk melihat faktur contoh di sini.
            </p>
          </div>
        ) : (
          <div>
            <div className="px-5 py-3.5 border-b border-[rgba(14,58,130,0.1)] flex items-center justify-between">
              <h3 className="font-headline text-lg font-medium text-[#07152E]">
                Riwayat Tagihan (Simulasi)
              </h3>
              <span className="font-spec text-[10.5px] text-[#6B7E9D]">
                {invoices.length} transaksi
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[640px]">
                <thead className="bg-[#F6F8FC] text-[#4B6084] font-spec text-[10.5px] uppercase tracking-[0.06em]">
                  <tr>
                    <th className="px-5 py-2.5 font-medium">Order ID</th>
                    <th className="px-4 py-2.5 font-medium">Item</th>
                    <th className="px-4 py-2.5 font-medium">Metode</th>
                    <th className="px-4 py-2.5 font-medium">Promo</th>
                    <th className="px-4 py-2.5 font-medium">Nominal</th>
                    <th className="px-4 py-2.5 font-medium">Status</th>
                    <th className="px-5 py-2.5 font-medium text-right">Waktu</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[rgba(14,58,130,0.08)]">
                  {invoices.map((inv) => (
                    <tr key={inv.orderId} className="hover:bg-[#F9FBFE]">
                      <td className="px-5 py-3 font-spec text-[#07152E]">
                        {inv.orderId}
                      </td>
                      <td className="px-4 py-3 font-medium text-[#07152E]">
                        {inv.title}
                      </td>
                      <td className="px-4 py-3 text-[#4B6084]">{inv.method}</td>
                      <td className="px-4 py-3 font-spec text-[11px] text-emerald-700">
                        {inv.promoCode ? inv.promoCode : "—"}
                      </td>
                      <td className="px-4 py-3 font-medium text-[#0E3A82]">
                        {formatIDR(inv.amount)}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            inv.status === "Lunas"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : "bg-red-50 text-red-600 border border-red-200"
                          }`}
                        >
                          {inv.status}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-right text-[#6B7E9D]">
                        {inv.createdAt}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
