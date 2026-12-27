import { Suspense } from "react";
import { PembayaranClient } from "@/components/PembayaranClient";

export const metadata = {
  title: "Pembayaran — HYPERION",
  description: "Halaman simulasi checkout Midtrans Snap untuk langganan HYPERION.",
};

export default function PembayaranPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[100dvh] bg-[#F6F8FC] flex items-center justify-center text-sm text-[#4B6084]">
          Memuat halaman pembayaran...
        </div>
      }
    >
      <PembayaranClient />
    </Suspense>
  );
}
