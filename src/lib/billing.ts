export interface SelectedPlanInfo {
  name: string;
  cycle: "Bulanan" | "Tahunan";
  price: string;
}

export interface SimulatedInvoice {
  orderId: string;
  title: string;
  method: string;
  amount: number;
  discount?: number;
  promoCode?: string;
  status: "Lunas" | "Dibatalkan";
  createdAt: string;
}

export interface BillingPlan {
  name: string;
  tagline: string;
  monthlyPrice: string;
  yearlyPrice: string;
  monthlyAmount: number;
  yearlyTotalAmount: number;
  discountBadge: string | null;
  yearlyNote: string;
  monthlyNote: string;
  ctaLabel: string;
  isFree: boolean;
  isPopular: boolean;
  features: readonly string[];
}

export const BILLING_PLANS: readonly BillingPlan[] = [
  {
    name: "Free",
    tagline: "Trial 3 Hari",
    monthlyPrice: "Rp 0",
    yearlyPrice: "Rp 0",
    monthlyAmount: 0,
    yearlyTotalAmount: 0,
    discountBadge: null,
    yearlyNote: "Gratis 3 hari, tanpa kartu kredit",
    monthlyNote: "Gratis 3 hari, tanpa kartu kredit",
    ctaLabel: "Aktifkan Trial Gratis",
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
    monthlyAmount: 79000,
    yearlyTotalAmount: 708000,
    discountBadge: "Hemat 25%",
    yearlyNote: "Ditagih Rp 708rb / tahun",
    monthlyNote: "Ditagih bulanan",
    ctaLabel: "Lanjut ke Pembayaran",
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
    monthlyAmount: 229000,
    yearlyTotalAmount: 2148000,
    discountBadge: "Hemat 22%",
    yearlyNote: "Ditagih Rp 2,15jt / tahun",
    monthlyNote: "Ditagih bulanan",
    ctaLabel: "Lanjut ke Pembayaran",
    isFree: false,
    isPopular: true,
    features: [
      "4 platform + Chatbot AI in-app",
      "Model hemat dengan context terkelola",
      "Mendukung API key sendiri (BYOK)",
      "Akses penuh 5 tool MCP",
      "Kalkulasi HPP & margin akurat",
    ],
  },
  {
    name: "Scale",
    tagline: "Multi-Model + Fallback",
    monthlyPrice: "Rp 499rb",
    yearlyPrice: "Rp 399rb",
    monthlyAmount: 499000,
    yearlyTotalAmount: 4788000,
    discountBadge: "Hemat 20%",
    yearlyNote: "Ditagih Rp 4,79jt / tahun",
    monthlyNote: "Ditagih bulanan",
    ctaLabel: "Lanjut ke Pembayaran",
    isFree: false,
    isPopular: false,
    features: [
      "Semua segmen: Seller, Affiliate & Ads",
      "Akses model Pro + kuota terukur",
      "Auto-fallback ke model hemat",
      "Mendukung API key sendiri (BYOK)",
      "Audit riwayat impor & Top-Up Token",
    ],
  },
];

export interface PromoRule {
  code: string;
  label: string;
  type: "percent" | "fixed";
  value: number;
  minAmount?: number;
}

export const PROMO_CODES: readonly PromoRule[] = [
  { code: "HEMAT10", label: "Diskon 10%", type: "percent", value: 10 },
  { code: "DISKON20", label: "Diskon 20%", type: "percent", value: 20, minAmount: 200000 },
  { code: "HYPERION50", label: "Potongan Rp 50rb", type: "fixed", value: 50000, minAmount: 100000 },
];

export function calculatePromoDiscount(amount: number, promo: PromoRule | null): number {
  if (!promo) return 0;
  if (promo.minAmount && amount < promo.minAmount) return 0;
  const raw =
    promo.type === "percent"
      ? Math.round((amount * promo.value) / 100)
      : promo.value;
  return Math.min(raw, Math.max(0, amount - 1000));
}

export const formatIDR = (amount: number) =>
  `Rp ${new Intl.NumberFormat("id-ID").format(amount)}`;

export function formatWibNow() {
  return (
    new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Jakarta",
    }).format(new Date()) + " WIB"
  );
}

export function makeOrderId(prefix: string) {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.floor(100 + Math.random() * 900);
  return `HYP-${prefix}-${stamp}${rand}`;
}

const PLAN_KEY = "hyperion_sim_plan";
const INVOICES_KEY = "hyperion_sim_invoices";

export function loadStoredPlan(): SelectedPlanInfo | null {
  try {
    const raw = window.sessionStorage.getItem(PLAN_KEY);
    return raw ? (JSON.parse(raw) as SelectedPlanInfo) : null;
  } catch {
    return null;
  }
}

export function saveStoredPlan(plan: SelectedPlanInfo | null) {
  try {
    if (plan) window.sessionStorage.setItem(PLAN_KEY, JSON.stringify(plan));
    else window.sessionStorage.removeItem(PLAN_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function loadStoredInvoices(): SimulatedInvoice[] {
  try {
    const raw = window.sessionStorage.getItem(INVOICES_KEY);
    return raw ? (JSON.parse(raw) as SimulatedInvoice[]) : [];
  } catch {
    return [];
  }
}

export function saveStoredInvoices(invoices: SimulatedInvoice[]) {
  try {
    window.sessionStorage.setItem(INVOICES_KEY, JSON.stringify(invoices));
  } catch {
    // Ignore storage errors
  }
}
