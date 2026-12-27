"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  CreditCard,
  Eye,
  EyeOff,
  Home,
  KeyRound,
  Layers,
  Lock,
  LogOut,
  MessageSquare,
  MoreHorizontal,
  Plug,
  Plus,
  Search,
  Trash2,
  User,
  X,
} from "lucide-react";
import { BillingPanel, type SelectedPlanInfo } from "./BillingPanel";
import {
  ProfileModal,
  getInitials,
  loadStoredProfile,
  saveStoredProfile,
  type UserProfileData,
} from "./ProfileModal";
import {
  loadStoredInvoices,
  loadStoredPlan,
  saveStoredPlan,
  type SimulatedInvoice,
} from "@/lib/billing";
import { BrandLogo } from "./BrandLogos";
import {
  ChatbotPanel,
  TEAM_DATA_MCP_CONNECTORS,
  type CustomModelApi,
} from "./ChatbotPanel";
import { HyperionMark } from "./HyperionMark";
import { SegmentWorkspace, type SegmentId } from "./SegmentWorkspace";

type NavTab = "home" | "platform" | "ai-accounts" | "connect-ai" | "help" | "billing";
type PlatformSegment = "seller" | "affiliate" | "ads";

interface PlatformItem {
  id: string;
  logoId: string;
  name: string;
  description: string;
  segment: PlatformSegment;
}

const PLATFORM_SEGMENTS: readonly {
  id: PlatformSegment;
  label: string;
  subtitle: string;
  plannedMenus: string;
  gridClass: string;
}[] = [
  {
    id: "seller",
    label: "Seller",
    subtitle: "Operasional toko, pesanan, settlement, dan manajemen katalog.",
    plannedMenus: "Rencana menu: CRUD Produk · Pesanan · Settlement",
    gridClass: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  },
  {
    id: "affiliate",
    label: "Affiliate",
    subtitle: "Program afiliasi kreator, komisi, dan performa kampanye.",
    plannedMenus: "Rencana menu: Kampanye · Komisi · Performa",
    gridClass: "grid-cols-1 sm:grid-cols-2",
  },
  {
    id: "ads",
    label: "Ads",
    subtitle: "Pengelolaan akun iklan, anggaran, dan performa GMV Max.",
    plannedMenus: "Rencana menu: Akun Iklan · Kampanye · ROAS",
    gridClass: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  },
] as const;

interface AiClientItem {
  id: string;
  logoId: string;
  name: string;
  shortNote: string;
  configSnippet: string;
}

const PLATFORMS: readonly PlatformItem[] = [
  {
    id: "tiktok-seller",
    logoId: "tiktok",
    name: "TikTok Seller",
    description: "Operasional toko, pesanan, dan settlement TikTok Shop.",
    segment: "seller",
  },
  {
    id: "shopee-seller",
    logoId: "shopee",
    name: "Shopee Seller",
    description: "Operasional toko, pesanan, dan settlement Shopee.",
    segment: "seller",
  },
  {
    id: "lazada-seller",
    logoId: "lazada",
    name: "Lazada Seller",
    description: "Operasional toko, pesanan, dan settlement Lazada.",
    segment: "seller",
  },
  {
    id: "tokopedia-seller",
    logoId: "tokopedia",
    name: "Tokopedia Seller",
    description: "Operasional toko, pesanan, dan settlement Tokopedia.",
    segment: "seller",
  },
  {
    id: "shopee-affiliate",
    logoId: "shopee",
    name: "Shopee Affiliate",
    description: "Affiliate (AMS): komisi, kampanye, dan performa.",
    segment: "affiliate",
  },
  {
    id: "tiktok-affiliate",
    logoId: "tiktok",
    name: "TikTok Affiliate",
    description: "Afiliasi kreator, komisi, kampanye, dan performa.",
    segment: "affiliate",
  },
  {
    id: "meta-ads",
    logoId: "meta",
    name: "Meta Ads",
    description: "Iklan dan akun iklan.",
    segment: "ads",
  },
  {
    id: "tiktok-ads",
    logoId: "tiktok-ads",
    name: "TikTok Ads",
    description: "Advertiser dan GMV Max.",
    segment: "ads",
  },
  {
    id: "shopee-ads",
    logoId: "shopee-ads",
    name: "Shopee Ads",
    description: "Iklan toko Shopee dan GMV Max.",
    segment: "ads",
  },
] as const;

const EXTERNAL_API_PROVIDERS = [
  { name: "Gemini", logoId: "gemini", placeholder: "Gemini 2.5 Flash" },
  { name: "ChatGPT", logoId: "openai", placeholder: "GPT-4.1" },
  { name: "Claude", logoId: "claude", placeholder: "Claude Sonnet 4" },
  { name: "DeepSeek", logoId: "deepseek", placeholder: "DeepSeek R1" },
  { name: "Grok", logoId: "grok", placeholder: "Grok 3" },
  { name: "Llama", logoId: "llama", placeholder: "Llama 3.3 70B" },
  { name: "Qwen", logoId: "qwen", placeholder: "Qwen 2.5 Max" },
] as const;

function maskApiKey(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.length <= 6) return "••••••";
  return `${trimmed.slice(0, 3)}••••${trimmed.slice(-4)}`;
}

const AI_CLIENTS: readonly AiClientItem[] = [
  {
    id: "gemini",
    logoId: "gemini",
    name: "Gemini",
    shortNote: "Google Gemini / AI Studio",
    configSnippet: `Server: marketplace-ops-hub
Entry point lokal: apps/mcp/dist/server.js
Integrasi: Gunakan MCP bridge atau extension sesuai klien Gemini Anda.`,
  },
  {
    id: "chatgpt",
    logoId: "openai",
    name: "ChatGPT",
    shortNote: "Konektor MCP kustom",
    configSnippet: `Server: marketplace-ops-hub
Transport: MCP (stdio / bridge HTTPS saat produksi)
Tools: get_order_pipeline_summary, get_monthly_sales_report, list_orders_by_status, validate_catalog, create_products_batch`,
  },
  {
    id: "claude",
    logoId: "claude",
    name: "Claude",
    shortNote: "Claude Desktop / Web",
    configSnippet: `{
  "mcpServers": {
    "marketplace-ops-hub": {
      "command": "node",
      "args": ["apps/mcp/dist/server.js"]
    }
  }
}`,
  },
  {
    id: "deepseek",
    logoId: "deepseek",
    name: "DeepSeek",
    shortNote: "OpenAI-compatible API + MCP",
    configSnippet: `Base URL: https://api.deepseek.com/v1
Hubungkan lewat klien MCP (Open WebUI / Roo / Cline) ke:
node apps/mcp/dist/server.js`,
  },
  {
    id: "grok",
    logoId: "grok",
    name: "Grok",
    shortNote: "xAI API + MCP client",
    configSnippet: `Base URL: https://api.x.ai/v1
Gunakan host MCP yang mendukung OpenAI-compatible tool calling ke:
node apps/mcp/dist/server.js`,
  },
  {
    id: "llama",
    logoId: "llama",
    name: "Llama",
    shortNote: "Ollama / Open-weight MCP",
    configSnippet: `Host lokal: Ollama / Open WebUI / LM Studio
MCP Server: marketplace-ops-hub
command: node, args: ["apps/mcp/dist/server.js"]`,
  },
  {
    id: "qwen",
    logoId: "qwen",
    name: "Qwen",
    shortNote: "DashScope / Qwen Agent MCP",
    configSnippet: `Model: Qwen (DashScope OpenAI-compatible)
MCP Server: marketplace-ops-hub
command: node, args: ["apps/mcp/dist/server.js"]`,
  },
] as const;

const REAL_MCP_TOOLS = [
  "get_order_pipeline_summary",
  "get_monthly_sales_report",
  "list_orders_by_status",
  "validate_catalog",
  "create_products_batch",
] as const;

export function DashboardHome() {
  const [activeTab, setActiveTab] = useState<NavTab>("home");
  const [platformMenuOpen, setPlatformMenuOpen] = useState(true);
  const [selectedSegment, setSelectedSegment] = useState<SegmentId>("seller");
  const [segmentSidebarOpen, setSegmentSidebarOpen] = useState(false);
  const [connectedPlatforms, setConnectedPlatforms] = useState<string[]>([]);
  const [aiAccountIds, setAiAccountIds] = useState<string[]>([]);
  const [connectedAiClients, setConnectedAiClients] = useState<string[]>([]);
  const [connectedMcpIds, setConnectedMcpIds] = useState<string[]>([]);
  const [customModels, setCustomModels] = useState<CustomModelApi[]>([]);
  const [apiModalOpen, setApiModalOpen] = useState(false);
  const [apiProvider, setApiProvider] = useState<string>("DeepSeek");
  const [apiModelName, setApiModelName] = useState("");
  const [apiKeyInput, setApiKeyInput] = useState("");
  const [apiBaseUrl, setApiBaseUrl] = useState("");
  const [showApiKey, setShowApiKey] = useState(false);
  const [currentPlan, setCurrentPlan] = useState<SelectedPlanInfo | null>(null);
  const [invoices, setInvoices] = useState<SimulatedInvoice[]>([]);
  const [profile, setProfile] = useState<UserProfileData>({
    name: "delle.cloth",
    email: "pemilik@delle.cloth",
  });

  const [showSteps, setShowSteps] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAiClient, setSelectedAiClient] = useState<AiClientItem | null>(
    null,
  );
  const [moreOpen, setMoreOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (text: string) => {
    setToast(text);
    window.setTimeout(() => {
      setToast((prev) => (prev === text ? null : prev));
    }, 3200);
  };

  useEffect(() => {
    document.documentElement.setAttribute("data-density", "compact");
    const params = new URLSearchParams(window.location.search);
    if (params.get("tab") === "billing") {
      setActiveTab("billing");
    }
    const storedPlan = loadStoredPlan();
    if (storedPlan) setCurrentPlan(storedPlan);
    const storedInvoices = loadStoredInvoices();
    if (storedInvoices.length > 0) setInvoices(storedInvoices);
    setProfile(loadStoredProfile());
    return () => {
      document.documentElement.removeAttribute("data-density");
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setSelectedAiClient(null);
        setSegmentSidebarOpen(false);
        setApiModalOpen(false);
        setMoreOpen(false);
        setProfileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const togglePlatform = (platform: PlatformItem) => {
    const isConnected = connectedPlatforms.includes(platform.id);
    if (isConnected) {
      setConnectedPlatforms((prev) => prev.filter((id) => id !== platform.id));
      setAiAccountIds((prev) => prev.filter((id) => id !== platform.id));
      showToast(`Simulasi: Koneksi ${platform.name} diputuskan.`);
    } else {
      setConnectedPlatforms((prev) => [...prev, platform.id]);
      showToast(`Simulasi: ${platform.name} ditandai terhubung.`);
    }
  };

  const toggleAiAccount = (platformId: string) => {
    const isSelected = aiAccountIds.includes(platformId);
    if (isSelected) {
      setAiAccountIds((prev) => prev.filter((id) => id !== platformId));
      return;
    }
    if (aiAccountIds.length >= 2) {
      showToast("Kuota akun MCP penuh (maksimal 2 slot pada paket dasar).");
      return;
    }
    setAiAccountIds((prev) => [...prev, platformId]);
  };

  const toggleAiClient = (client: AiClientItem) => {
    const isConnected = connectedAiClients.includes(client.id);
    if (isConnected) {
      setConnectedAiClients((prev) => prev.filter((id) => id !== client.id));
      showToast(`Simulasi: Sambungan ${client.name} diputuskan.`);
    } else {
      setConnectedAiClients((prev) => [...prev, client.id]);
      showToast(`Simulasi: ${client.name} ditandai tersambung.`);
    }
  };

  const toggleMcpConnector = (id: string) => {
    setConnectedMcpIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSaveCustomApi = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedModel = apiModelName.trim();
    const trimmedKey = apiKeyInput.trim();
    if (!trimmedModel || !trimmedKey) return;
    const providerMeta =
      EXTERNAL_API_PROVIDERS.find((p) => p.name === apiProvider) ??
      EXTERNAL_API_PROVIDERS[0];
    const nextItem: CustomModelApi = {
      id: `ext-${Date.now()}`,
      provider: providerMeta.name,
      logoId: providerMeta.logoId,
      modelName: trimmedModel,
      maskedKey: maskApiKey(trimmedKey),
      baseUrl: apiBaseUrl.trim() || undefined,
      enabled: true,
    };
    setCustomModels((prev) => [nextItem, ...prev]);
    setApiModalOpen(false);
    setApiModelName("");
    setApiKeyInput("");
    setApiBaseUrl("");
    setShowApiKey(false);
    showToast(
      `Simulasi: API ${nextItem.modelName} ditambahkan (hanya disimpan lokal sementara).`,
    );
  };

  const stepsDone =
    (connectedPlatforms.length > 0 ? 1 : 0) +
    (aiAccountIds.length > 0 ? 1 : 0) +
    (connectedAiClients.length > 0 || connectedMcpIds.length > 0 ? 1 : 0);
  const stepsRemaining = 3 - stepsDone;
  const remainingAiSlots = Math.max(0, 2 - aiAccountIds.length);

  const searchItems = useMemo(() => {
    const base = [
      {
        label: "Beranda",
        group: "Menu",
        action: () => setActiveTab("home"),
      },
      {
        label: "Platform",
        group: "Menu",
        action: () => setActiveTab("platform"),
      },
      {
        label: "MCP",
        group: "Menu",
        action: () => setActiveTab("ai-accounts"),
      },
      {
        label: "Chatbot AI",
        group: "Menu",
        action: () => setActiveTab("connect-ai"),
      },
      {
        label: "Bantuan (Panduan)",
        group: "Menu",
        action: () => setActiveTab("help"),
      },
      {
        label: "Kelola Langganan",
        group: "Subscribe",
        action: () => setActiveTab("billing"),
      },
      {
        label: "Profil Akun",
        group: "Menu",
        action: () => setProfileOpen(true),
      },
      {
        label: "Platform · Seller (CRUD Produk)",
        group: "Platform",
        action: () => openSegment("seller"),
      },
      {
        label: "Platform · Affiliate",
        group: "Platform",
        action: () => openSegment("affiliate"),
      },
      {
        label: "Platform · Ads",
        group: "Platform",
        action: () => openSegment("ads"),
      },
      ...PLATFORMS.map((p) => ({
        label: p.name,
        group: p.segment.toUpperCase(),
        action: () => openSegment(p.segment),
      })),
      ...AI_CLIENTS.map((c) => ({
        label: `Panduan ${c.name}`,
        group: "Aplikasi AI",
        action: () => setSelectedAiClient(c),
      })),
    ];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [searchQuery]);

  const handleNavClick = (tab: NavTab) => {
    setActiveTab(tab);
    setMoreOpen(false);
    setProfileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openSegment = (seg: SegmentId) => {
    setActiveTab("platform");
    setSelectedSegment(seg);
    setPlatformMenuOpen(true);
    setSegmentSidebarOpen(false);
    setMoreOpen(false);
    setProfileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isChat = activeTab === "connect-ai";

  return (
    <div
      className={`min-h-[100dvh] bg-[#F6F8FC] text-[#07152E] lg:flex ${
        isChat ? "lg:h-[100dvh] lg:overflow-hidden" : ""
      }`}
    >
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-[216px] lg:shrink-0 lg:sticky lg:top-0 lg:h-[100dvh] bg-[#FFFFFF] border-r border-[rgba(14,58,130,0.12)] px-3 py-4 justify-between">
        <div className="space-y-4">
          {/* Brand & Org */}
          <div className="px-2">
            <Link href="/" className="flex items-center gap-2 w-fit">
              <div className="w-7 h-7 rounded-full bg-[#0E3A82] flex items-center justify-center p-1.5">
                <HyperionMark
                  leftFill="#FFFFFF"
                  rightFill="#FFFFFF"
                  accentFill="#A3CAF9"
                />
              </div>
              <span className="font-cinzel text-[13px] font-semibold tracking-[0.2em] text-[#0E3A82]">
                HYPERION
              </span>
            </Link>
          </div>

          {/* Primary Menu */}
          <nav aria-label="Menu utama" className="space-y-0.5">
            <button
              type="button"
              onClick={() => handleNavClick("home")}
              className={`w-full px-2.5 py-2 rounded-xl text-xs font-medium flex items-center gap-2.5 transition-colors cursor-pointer ${
                activeTab === "home"
                  ? "bg-[#0E3A82] text-[#FFFFFF]"
                  : "text-[#354B70] hover:bg-[#F4F7FC] hover:text-[#0E3A82]"
              }`}
            >
              <Home className="w-4 h-4 shrink-0" strokeWidth={1.85} />
              <span>Beranda</span>
            </button>

            {/* Expandable Platform Group */}
            <div className="space-y-0.5">
              <button
                type="button"
                aria-expanded={platformMenuOpen}
                onClick={() => {
                  if (activeTab !== "platform") {
                    openSegment(selectedSegment);
                  } else {
                    setPlatformMenuOpen((prev) => !prev);
                  }
                }}
                className={`w-full px-2.5 py-2 rounded-xl text-xs font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                  activeTab === "platform"
                    ? "bg-[#E9F1FC] text-[#0E3A82]"
                    : "text-[#354B70] hover:bg-[#F4F7FC] hover:text-[#0E3A82]"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Layers className="w-4 h-4 shrink-0" strokeWidth={1.85} />
                  <span>Platform</span>
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                    platformMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {platformMenuOpen && (
                <div className="pl-4 space-y-0.5 border-l border-[rgba(14,58,130,0.12)] ml-4">
                  {PLATFORM_SEGMENTS.map((seg) => {
                    const segItems = PLATFORMS.filter(
                      (p) => p.segment === seg.id,
                    );
                    const segConnected = segItems.filter((p) =>
                      connectedPlatforms.includes(p.id),
                    ).length;
                    const isSubActive =
                      activeTab === "platform" && selectedSegment === seg.id;
                    return (
                      <button
                        key={seg.id}
                        type="button"
                        onClick={() => openSegment(seg.id)}
                        className={`w-full px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          isSubActive
                            ? "bg-[#0E3A82] text-[#FFFFFF]"
                            : "text-[#4B6084] hover:bg-[#F4F7FC] hover:text-[#0E3A82]"
                        }`}
                      >
                        <span>{seg.label}</span>
                        <span
                          className={`font-spec text-[10px] px-1.5 py-0.5 rounded-full ${
                            isSubActive
                              ? "bg-[#FFFFFF]/20 text-[#FFFFFF]"
                              : segConnected > 0
                                ? "bg-[#E9F1FC] text-[#0E3A82]"
                                : "bg-[#F1F5F9] text-[#6B7E9D]"
                          }`}
                        >
                          {segConnected}/{segItems.length}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleNavClick("ai-accounts")}
              className={`w-full px-2.5 py-2 rounded-xl text-xs font-medium flex items-center gap-2.5 transition-colors cursor-pointer ${
                activeTab === "ai-accounts"
                  ? "bg-[#0E3A82] text-[#FFFFFF]"
                  : "text-[#354B70] hover:bg-[#F4F7FC] hover:text-[#0E3A82]"
              }`}
            >
              <Plug className="w-4 h-4 shrink-0" strokeWidth={1.85} />
              <span>MCP</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavClick("connect-ai")}
              className={`w-full px-2.5 py-2 rounded-xl text-xs font-medium flex items-center gap-2.5 transition-colors cursor-pointer ${
                activeTab === "connect-ai"
                  ? "bg-[#0E3A82] text-[#FFFFFF]"
                  : "text-[#354B70] hover:bg-[#F4F7FC] hover:text-[#0E3A82]"
              }`}
            >
              <MessageSquare className="w-4 h-4 shrink-0" strokeWidth={1.85} />
              <span>Chatbot AI</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavClick("help")}
              className={`w-full px-2.5 py-2 rounded-xl text-xs font-medium flex items-center gap-2.5 transition-colors cursor-pointer ${
                activeTab === "help"
                  ? "bg-[#0E3A82] text-[#FFFFFF]"
                  : "text-[#354B70] hover:bg-[#F4F7FC] hover:text-[#0E3A82]"
              }`}
            >
              <CircleHelp className="w-4 h-4 shrink-0" strokeWidth={1.85} />
              <span>Bantuan</span>
            </button>
          </nav>

          {/* Subscribe Menu */}
          <div className="pt-3 border-t border-[rgba(14,58,130,0.1)] space-y-1">
            <p className="px-2.5 pb-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[#6B7E9D]">
              Subscribe
            </p>
            <button
              type="button"
              onClick={() => handleNavClick("billing")}
              className={`w-full px-2.5 py-2 rounded-xl text-xs font-medium flex items-center gap-2.5 transition-colors cursor-pointer ${
                activeTab === "billing"
                  ? "bg-[#0E3A82] text-[#FFFFFF]"
                  : "text-[#354B70] hover:bg-[#F4F7FC] hover:text-[#0E3A82]"
              }`}
            >
              <CreditCard className="w-3.5 h-3.5 shrink-0" />
              <span>Kelola Langganan</span>
            </button>
          </div>
        </div>

        {/* Profile Footer */}
        <div className="pt-3 border-t border-[rgba(14,58,130,0.1)] space-y-1">
          <button
            type="button"
            onClick={() => setProfileOpen(true)}
            className="w-full flex items-center gap-2.5 px-2 py-2 rounded-xl hover:bg-[#F4F7FC] transition-colors cursor-pointer text-left"
          >
            <div className="w-8 h-8 rounded-full bg-[#0E3A82] text-[#FFFFFF] flex items-center justify-center font-cinzel text-[11px] font-semibold shrink-0">
              {getInitials(profile.name)}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#07152E] truncate">
                {profile.name}
              </p>
              <p className="text-[10px] text-[#6B7E9D] truncate">Profil</p>
            </div>
          </button>
          <Link
            href="/masuk"
            className="w-full px-3 py-2 rounded-xl text-xs font-medium text-[#9B2C2C] hover:bg-[#FDF2F2] flex items-center gap-2 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5 shrink-0" />
            <span>Keluar</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div
        className={`flex-1 min-w-0 flex flex-col ${
          isChat
            ? "pb-[68px] lg:pb-0 lg:h-[100dvh] lg:min-h-0 lg:overflow-hidden"
            : "pb-20 lg:pb-10"
        }`}
      >
        {/* 1. Bagian Atas (Header) */}
        <header className="shrink-0 sticky top-0 z-30 bg-[#FFFFFF]/92 backdrop-blur-md border-b border-[rgba(14,58,130,0.12)]">
          <div className="max-w-[1140px] mx-auto px-4 md:px-6 h-14 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0 lg:hidden">
              <Link href="/" className="flex items-center gap-2 shrink-0">
                <div className="w-8 h-8 rounded-full bg-[#0E3A82] flex items-center justify-center p-1.5">
                  <HyperionMark
                    leftFill="#FFFFFF"
                    rightFill="#FFFFFF"
                    accentFill="#A3CAF9"
                  />
                </div>
              </Link>
              <span className="font-cinzel text-xs font-semibold tracking-[0.2em] text-[#0E3A82]">
                HYPERION
              </span>
            </div>

            <div className="hidden lg:block">
              <p className="font-cormorant italic text-[26px] leading-none font-semibold tracking-[0.02em] text-[#07152E]">
                {activeTab === "home"
                  ? "Beranda"
                  : activeTab === "platform"
                    ? selectedSegment === "seller"
                      ? "Seller"
                      : selectedSegment === "affiliate"
                        ? "Affiliate"
                        : "Ads"
                    : activeTab === "ai-accounts"
                      ? "MCP"
                      : activeTab === "help"
                        ? "Bantuan"
                        : activeTab === "billing"
                          ? "Kelola Langganan"
                          : "Chatbot AI"}
              </p>
            </div>

            <div className="flex items-center gap-2 md:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSearchOpen(true);
                }}
                className="h-9 px-3 md:w-60 rounded-full border border-[rgba(14,58,130,0.18)] bg-[#F6F8FC] hover:bg-[#EDF3FB] text-xs text-[#4B6084] flex items-center justify-between gap-2 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Search className="w-3.5 h-3.5 text-[#0E3A82]" />
                  <span className="hidden md:inline">Cari menu…</span>
                </span>
                <kbd className="hidden md:inline text-[10px] font-medium px-1.5 py-0.5 rounded bg-[#FFFFFF] border border-[rgba(14,58,130,0.16)] text-[#4B6084]">
                  Ctrl K
                </kbd>
              </button>

              <button
                type="button"
                onClick={() => handleNavClick("billing")}
                className="h-9 px-4 rounded-full bg-[#0E3A82] hover:bg-[#174E9E] text-[#FFFFFF] text-xs font-medium inline-flex items-center justify-center transition-colors whitespace-nowrap cursor-pointer"
              >
                <span className="hidden sm:inline">Upgrade ke Pro</span>
                <span className="sm:hidden">Pro</span>
              </button>
            </div>
          </div>
        </header>

        <main
          className={`w-full max-w-[1140px] mx-auto px-4 md:px-6 ${
            isChat
              ? "flex-1 min-h-0 py-3 flex flex-col"
              : "pt-4 md:pt-5 space-y-4 md:space-y-5"
          }`}
        >
        {activeTab === "home" && (
          <>
            {/* Status Persiapan & Ringkasan Akun */}
            <section className="space-y-4">
              <div className="rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.14)] p-5 md:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h2 className="font-headline text-xl md:text-2xl font-medium text-[#07152E]">
                        Status Persiapan
                      </h2>
                      <span className="font-spec text-xs px-2.5 py-0.5 rounded-full bg-[#E9F1FC] text-[#0E3A82] font-medium">
                        Progres {stepsDone} / 3
                      </span>
                    </div>
                    <p className="text-xs md:text-sm text-[#4B6084] mt-1">
                      {stepsRemaining > 0
                        ? `${stepsRemaining} langkah lagi agar AI dapat membaca data Anda.`
                        : "Semua langkah awal selesai (simulasi prototype)."}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowSteps((prev) => !prev)}
                    className="h-9 px-4 rounded-full border border-[rgba(14,58,130,0.22)] hover:bg-[#F4F7FC] text-xs font-medium text-[#0E3A82] inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors cursor-pointer w-fit"
                  >
                    <span>{showSteps ? "Tutup langkah" : "Lihat langkah"}</span>
                    <ChevronRight
                      className={`w-3.5 h-3.5 transition-transform ${showSteps ? "rotate-90" : ""}`}
                    />
                  </button>
                </div>

                <div className="mt-4 h-2 w-full rounded-full bg-[#E9F1FC] overflow-hidden">
                  <div
                    className="h-full bg-[#0E3A82] rounded-full transition-all duration-300"
                    style={{ width: `${(stepsDone / 3) * 100}%` }}
                  />
                </div>

                {showSteps && (
                  <div className="mt-4 pt-4 border-t border-[rgba(14,58,130,0.1)] grid grid-cols-1 md:grid-cols-3 gap-3">
                    {[
                      {
                        done: connectedPlatforms.length > 0,
                        title: "1. Hubungkan platform",
                        desc: "Sambungkan minimal 1 akun iklan atau afiliasi.",
                        action: () => setActiveTab("platform"),
                      },
                      {
                        done:
                          aiAccountIds.length > 0 || connectedMcpIds.length > 0,
                        title: "2. Atur konektor MCP",
                        desc: "Pilih sumber Data & tim atau akun platform untuk MCP.",
                        action: () => setActiveTab("ai-accounts"),
                      },
                      {
                        done:
                          connectedAiClients.length > 0 ||
                          connectedMcpIds.length > 0,
                        title: "3. Buka Chatbot & MCP",
                        desc: "Pilih model AI dan hubungkan MCP Data & tim.",
                        action: () => setActiveTab("connect-ai"),
                      },
                    ].map((step) => (
                      <button
                        key={step.title}
                        type="button"
                        onClick={step.action}
                        className="text-left p-3.5 rounded-xl border border-[rgba(14,58,130,0.14)] hover:border-[#0E3A82]/40 bg-[#F9FBFE] transition-colors cursor-pointer flex items-start gap-2.5"
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            step.done ? "text-[#0E3A82]" : "text-[#CBD5E1]"
                          }`}
                        />
                        <div>
                          <p className="text-xs font-semibold text-[#07152E]">
                            {step.title}
                          </p>
                          <p className="text-[11px] text-[#4B6084] mt-0.5">
                            {step.desc}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
                <div className="rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.14)] p-4 md:p-5">
                  <p className="text-[11px] md:text-xs text-[#4B6084]">
                    Platform terhubung
                  </p>
                  <p className="font-headline text-3xl font-semibold text-[#0E3A82] mt-1.5">
                    {connectedPlatforms.length}
                  </p>
                  <p className="text-[11px] text-[#6B7E9D] mt-1">
                    Dari {PLATFORMS.length} platform tersedia
                  </p>
                </div>

                <div className="rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.14)] p-4 md:p-5">
                  <p className="text-[11px] md:text-xs text-[#4B6084]">
                    Konektor MCP
                  </p>
                  <p className="font-headline text-3xl font-semibold text-[#0E3A82] mt-1.5">
                    {connectedMcpIds.length} / {TEAM_DATA_MCP_CONNECTORS.length}
                  </p>
                  <p className="text-[11px] text-[#6B7E9D] mt-1">
                    Slot akun platform: {aiAccountIds.length} / 2
                  </p>
                </div>

                <div className="rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.14)] p-4 md:p-5">
                  <p className="text-[11px] md:text-xs text-[#4B6084]">
                    Kredit Tanya AI
                  </p>
                  <p className="font-headline text-2xl font-medium text-[#07152E] mt-2">
                    Belum aktif
                  </p>
                  <p className="text-[11px] text-[#6B7E9D] mt-1.5">
                    Organisasi {profile.name}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.14)] p-4 md:p-5 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] md:text-xs text-[#4B6084]">Paket</p>
                    <p className="font-headline text-2xl font-medium text-[#07152E] mt-2">
                      {currentPlan ? currentPlan.name : "Belum aktif"}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleNavClick("billing")}
                    className="text-[11px] font-semibold text-[#0E3A82] hover:underline mt-1.5 inline-flex items-center gap-1 w-fit cursor-pointer"
                  >
                    <span>Kelola Paket</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </section>

            {/* 4. Platform (3 Segmen: Seller, Affiliate, Ads) */}
            <section className="space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="font-headline text-2xl font-medium text-[#07152E]">
                    Platform
                  </h2>
                  <p className="text-xs md:text-sm text-[#4B6084]">
                    Dibagi menjadi 3 segmen: Seller, Affiliate, dan Ads.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleNavClick("platform")}
                  className="text-xs font-semibold text-[#0E3A82] hover:underline cursor-pointer shrink-0"
                >
                  Kelola semua
                </button>
              </div>

              <div className="space-y-5">
                {PLATFORM_SEGMENTS.map((seg) => {
                  const items = PLATFORMS.filter((p) => p.segment === seg.id);
                  const connectedCount = items.filter((p) =>
                    connectedPlatforms.includes(p.id),
                  ).length;
                  return (
                    <div key={seg.id} className="space-y-2.5">
                      <div className="flex items-baseline justify-between gap-2 flex-wrap border-b border-[rgba(14,58,130,0.1)] pb-1.5">
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-semibold text-[#07152E]">
                            {seg.label}
                          </h3>
                          <span className="font-spec text-[10px] px-2 py-0.5 rounded-full bg-[#E9F1FC] text-[#0E3A82]">
                            {connectedCount} / {items.length}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => openSegment(seg.id)}
                            className="text-xs font-semibold text-[#0E3A82] hover:underline inline-flex items-center gap-1 cursor-pointer"
                          >
                            <span>
                              {connectedCount > 0
                                ? `Buka ${seg.label} & CRUD`
                                : `Hubungkan ${seg.label}`}
                            </span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      <div className={`grid gap-3 md:gap-3.5 ${seg.gridClass}`}>
                        {items.map((platform) => {
                          const isConnected = connectedPlatforms.includes(
                            platform.id,
                          );
                          return (
                            <div
                              key={platform.id}
                              className="rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.14)] p-4 flex flex-col justify-between gap-3.5 hover:border-[rgba(14,58,130,0.3)] transition-colors"
                            >
                              <div className="space-y-2.5">
                                <div className="flex items-center justify-between gap-2">
                                  <div className="w-10 h-10 rounded-xl bg-[#F6F8FC] border border-[rgba(14,58,130,0.1)] flex items-center justify-center p-1.5 overflow-hidden">
                                    <BrandLogo id={platform.logoId} />
                                  </div>
                                  {isConnected && (
                                    <span className="font-spec text-[10px] px-2 py-0.5 rounded-full bg-[#E9F1FC] text-[#0E3A82] inline-flex items-center gap-1">
                                      <Check className="w-3 h-3" />
                                      Terhubung
                                    </span>
                                  )}
                                </div>
                                <div>
                                  <h4 className="text-sm font-semibold text-[#07152E]">
                                    {platform.name}
                                  </h4>
                                  <p className="text-xs text-[#4B6084] mt-0.5 leading-relaxed">
                                    {platform.description}
                                  </p>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => togglePlatform(platform)}
                                className={`h-9 w-full rounded-full text-xs font-medium transition-colors cursor-pointer ${
                                  isConnected
                                    ? "border border-[rgba(14,58,130,0.25)] bg-[#F4F7FC] text-[#0E3A82] hover:bg-[#E9F1FC]"
                                    : "bg-[#0E3A82] text-[#FFFFFF] hover:bg-[#174E9E]"
                                }`}
                              >
                                {isConnected
                                  ? "Putuskan (Simulasi)"
                                  : "Hubungkan"}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 5. Aplikasi AI Anda */}
            <section className="space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="font-headline text-2xl font-medium text-[#07152E]">
                    Aplikasi AI Anda
                  </h2>
                  <p className="text-xs md:text-sm text-[#4B6084]">
                    {connectedAiClients.length === 0
                      ? "Belum ada aplikasi AI yang tersambung. Pilih panduan sambungan di bawah."
                      : `${connectedAiClients.length} aplikasi AI tersambung (simulasi prototype).`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleNavClick("connect-ai")}
                  className="text-xs font-semibold text-[#0E3A82] hover:underline cursor-pointer shrink-0"
                >
                  Kelola
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                {AI_CLIENTS.map((client) => {
                  const isConnected = connectedAiClients.includes(client.id);
                  return (
                    <button
                      key={client.id}
                      type="button"
                      onClick={() => setSelectedAiClient(client)}
                      className="rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.14)] hover:border-[#0E3A82]/45 p-4 text-left flex flex-col justify-between gap-3 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="w-8 h-8 rounded-lg bg-[#F6F8FC] flex items-center justify-center p-1.5">
                          <BrandLogo id={client.logoId} className="w-5 h-5" />
                        </div>
                        {isConnected && (
                          <CheckCircle2 className="w-4 h-4 text-[#0E3A82]" />
                        )}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#07152E]">
                          {client.name}
                        </p>
                        <p className="text-[11px] text-[#6B7E9D] mt-0.5">
                          Panduan
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </>
        )}

        {activeTab === "platform" && (() => {
          const seg =
            PLATFORM_SEGMENTS.find((s) => s.id === selectedSegment) ??
            PLATFORM_SEGMENTS[0];
          const items = PLATFORMS.filter((p) => p.segment === seg.id);
          const connectedItems = items.filter((p) =>
            connectedPlatforms.includes(p.id),
          );
          const connectedCount = connectedItems.length;
          const isUnlocked = connectedCount > 0;

          return (
            <div className="space-y-6">
              {/* Mobile Segment Switcher */}
              <div
                className="flex items-center gap-1.5 flex-wrap lg:hidden"
                role="tablist"
                aria-label="Pilih segmen platform"
              >
                {PLATFORM_SEGMENTS.map((tab) => {
                  const count = PLATFORMS.filter(
                    (p) =>
                      p.segment === tab.id && connectedPlatforms.includes(p.id),
                  ).length;
                  const active = selectedSegment === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => openSegment(tab.id)}
                      className={`h-8 px-3.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? "bg-[#0E3A82] text-[#FFFFFF]"
                          : "bg-[#FFFFFF] border border-[rgba(14,58,130,0.18)] text-[#354B70] hover:bg-[#F4F7FC]"
                      }`}
                    >
                      {tab.label} ({count})
                    </button>
                  );
                })}
              </div>

              {!isUnlocked ? (
                <>
                  {/* First-time Onboarding: Connect >= 1 Platform */}
                  <p className="text-sm text-[#4B6084]">{seg.subtitle}</p>

                  <section className="space-y-3">
                    <div className="flex items-center gap-2">
                      <h2 className="text-sm font-semibold text-[#07152E]">
                        1. Hubungkan Platform {seg.label}
                      </h2>
                      <span className="font-spec text-[10px] px-2 py-0.5 rounded-full bg-[#E9F1FC] text-[#0E3A82]">
                        0 / {items.length} terhubung
                      </span>
                    </div>

                    <div className={`grid gap-3.5 ${seg.gridClass}`}>
                      {items.map((platform) => (
                        <div
                          key={platform.id}
                          className="rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.14)] p-4 flex flex-col justify-between gap-3.5 hover:border-[rgba(14,58,130,0.3)] transition-colors"
                        >
                          <div className="space-y-2.5">
                            <div className="w-10 h-10 rounded-xl bg-[#F6F8FC] border border-[rgba(14,58,130,0.1)] flex items-center justify-center p-1.5 overflow-hidden">
                              <BrandLogo id={platform.logoId} />
                            </div>
                            <div>
                              <h3 className="text-sm font-semibold text-[#07152E]">
                                {platform.name}
                              </h3>
                              <p className="text-xs text-[#4B6084] mt-0.5 leading-relaxed">
                                {platform.description}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => togglePlatform(platform)}
                            className="h-9 w-full rounded-full text-xs font-medium bg-[#0E3A82] text-[#FFFFFF] hover:bg-[#174E9E] transition-colors cursor-pointer"
                          >
                            Hubungkan
                          </button>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="pt-2 border-t border-[rgba(14,58,130,0.12)]">
                    <div className="rounded-2xl bg-[#FFFFFF] border border-dashed border-[rgba(14,58,130,0.24)] p-8 text-center space-y-2.5">
                      <div className="w-10 h-10 rounded-full bg-[#E9F1FC] text-[#0E3A82] flex items-center justify-center mx-auto">
                        <Lock className="w-4 h-4" />
                      </div>
                      <h2 className="font-headline text-2xl font-medium text-[#07152E]">
                        Menu{" "}
                        {seg.id === "seller"
                          ? "CRUD Produk"
                          : seg.id === "affiliate"
                            ? "Manajemen Affiliate"
                            : "Manajemen Ads"}{" "}
                        belum terbuka
                      </h2>
                      <p className="text-xs md:text-sm text-[#4B6084] max-w-md mx-auto">
                        Hubungkan minimal 1 platform{" "}
                        <span className="font-semibold text-[#0E3A82]">
                          {seg.label}
                        </span>{" "}
                        di atas untuk membuka menu kelola data dan CRUD.
                      </p>
                    </div>
                  </section>
                </>
              ) : (
                <>
                  {/* Unlocked State: Clean CRUD View + Right Connector Sidebar Trigger */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[rgba(14,58,130,0.12)]">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {connectedItems.map((p) => (
                        <span
                          key={p.id}
                          className="inline-flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full bg-[#FFFFFF] border border-[rgba(14,58,130,0.16)] text-[#07152E]"
                        >
                          <span className="w-3.5 h-3.5 rounded flex items-center justify-center overflow-hidden shrink-0">
                            <BrandLogo
                              id={p.logoId}
                              className="w-3.5 h-3.5"
                            />
                          </span>
                          <span>{p.name}</span>
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSegmentSidebarOpen(true)}
                      className="h-9 px-4 rounded-full bg-[#FFFFFF] border border-[rgba(14,58,130,0.24)] hover:bg-[#E9F1FC] text-[#0E3A82] text-xs font-medium inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer transition-colors w-fit"
                    >
                      <Plug className="w-3.5 h-3.5" />
                      <span>
                        Hubungkan {seg.label} ({connectedCount}/{items.length})
                      </span>
                    </button>
                  </div>

                  <SegmentWorkspace
                    segment={seg.id}
                    onChangeSegment={openSegment}
                    onBack={() => handleNavClick("home")}
                    embedded
                  />

                  {/* Right Slide-Over Platform Connector Sidebar */}
                  {segmentSidebarOpen && (
                    <div
                      className="fixed inset-0 z-50 bg-[#07152E]/35 backdrop-blur-[1px] flex justify-end"
                      onClick={() => setSegmentSidebarOpen(false)}
                    >
                      <aside
                        aria-label={`Hubungkan platform ${seg.label}`}
                        className="w-[88%] max-w-sm h-full bg-[#F9FBFE] border-l border-[rgba(14,58,130,0.16)] shadow-2xl flex flex-col"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="shrink-0 px-5 py-4 border-b border-[rgba(14,58,130,0.12)] bg-[#FFFFFF] flex items-start justify-between gap-3">
                          <div>
                            <h2 className="font-headline text-2xl font-medium text-[#07152E] leading-tight">
                              Platform {seg.label}
                            </h2>
                            <p className="text-xs text-[#4B6084] mt-0.5">
                              {connectedCount} / {items.length} terhubung
                              (simulasi prototype)
                            </p>
                          </div>
                          <button
                            type="button"
                            aria-label="Tutup panel koneksi"
                            onClick={() => setSegmentSidebarOpen(false)}
                            className="w-8 h-8 rounded-full hover:bg-[#F4F7FC] text-[#6B7E9D] hover:text-[#07152E] inline-flex items-center justify-center cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-2.5">
                          {items.map((platform) => {
                            const isConnected = connectedPlatforms.includes(
                              platform.id,
                            );
                            return (
                              <div
                                key={platform.id}
                                className={`rounded-2xl border p-4 space-y-3 transition-colors ${
                                  isConnected
                                    ? "border-[#0E3A82]/50 bg-[#E9F1FC]/55"
                                    : "border-[rgba(14,58,130,0.14)] bg-[#FFFFFF]"
                                }`}
                              >
                                <div className="flex items-start gap-3">
                                  <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.1)] flex items-center justify-center p-1.5 overflow-hidden shrink-0">
                                    <BrandLogo id={platform.logoId} />
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-2">
                                      <p className="text-sm font-semibold text-[#07152E] truncate">
                                        {platform.name}
                                      </p>
                                      {isConnected && (
                                        <span className="font-spec text-[10px] px-2 py-0.5 rounded-full bg-[#0E3A82] text-[#FFFFFF] shrink-0">
                                          Aktif
                                        </span>
                                      )}
                                    </div>
                                    <p className="text-xs text-[#4B6084] mt-0.5 leading-relaxed">
                                      {platform.description}
                                    </p>
                                  </div>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => togglePlatform(platform)}
                                  className={`h-8 w-full rounded-full text-xs font-medium transition-colors cursor-pointer ${
                                    isConnected
                                      ? "border border-[rgba(14,58,130,0.28)] bg-[#FFFFFF] text-[#0E3A82] hover:bg-[#F4F7FC]"
                                      : "bg-[#0E3A82] text-[#FFFFFF] hover:bg-[#174E9E]"
                                  }`}
                                >
                                  {isConnected
                                    ? "Putuskan (Simulasi)"
                                    : "Hubungkan"}
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </aside>
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })()}

        {activeTab === "ai-accounts" && (
          <div className="space-y-8">
            {/* Konektor MCP Data & Pekerjaan Tim */}
            <section className="space-y-3.5">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <p className="text-sm text-[#4B6084]">
                  Hubungkan sumber Data &amp; pekerjaan tim yang tersinkron
                  langsung dengan Chatbot AI.
                </p>
                <span className="font-spec text-xs px-3 py-1 rounded-full bg-[#E9F1FC] text-[#0E3A82] border border-[rgba(14,58,130,0.18)]">
                  {connectedMcpIds.length} / {TEAM_DATA_MCP_CONNECTORS.length}{" "}
                  aktif
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {TEAM_DATA_MCP_CONNECTORS.map((connector) => {
                  const active = connectedMcpIds.includes(connector.id);
                  return (
                    <button
                      key={connector.id}
                      type="button"
                      onClick={() => toggleMcpConnector(connector.id)}
                      className={`p-4 rounded-2xl border text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                        active
                          ? "border-[#0E3A82] bg-[#E9F1FC]/60"
                          : "border-[rgba(14,58,130,0.14)] bg-[#FFFFFF] hover:border-[#0E3A82]/35"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.08)] flex items-center justify-center p-1.5 shrink-0 [&>svg]:w-5 [&>svg]:h-5">
                          <BrandLogo id={connector.logoId} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#07152E] truncate">
                            {connector.name}
                          </p>
                          <p className="text-[11px] text-[#6B7E9D]">
                            {active ? "Terhubung (Simulasi)" : connector.category}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`h-7 px-3 rounded-full text-[11px] font-medium inline-flex items-center shrink-0 ${
                          active
                            ? "bg-[#0E3A82] text-[#FFFFFF]"
                            : "bg-[#F4F7FC] text-[#0E3A82]"
                        }`}
                      >
                        {active ? "Aktif" : "Hubungkan"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Akun Platform yang Diizinkan ke MCP */}
            <section className="space-y-3.5 pt-2 border-t border-[rgba(14,58,130,0.12)]">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div>
                  <h2 className="font-headline text-2xl font-medium text-[#07152E]">
                    Akun Platform untuk MCP
                  </h2>
                  <p className="text-xs text-[#4B6084] mt-0.5">
                    Pilih akun toko atau iklan yang diizinkan dibaca lewat MCP.
                  </p>
                </div>
                <span className="font-spec text-xs px-3 py-1 rounded-full bg-[#E9F1FC] text-[#0E3A82] border border-[rgba(14,58,130,0.18)]">
                  Terpakai {aiAccountIds.length} / 2 · Tersisa{" "}
                  {remainingAiSlots} slot
                </span>
              </div>

              {connectedPlatforms.length === 0 ? (
                <div className="rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.14)] p-6 text-center">
                  <p className="font-headline text-xl text-[#07152E]">
                    Belum ada platform terhubung
                  </p>
                  <p className="text-xs text-[#4B6084] mt-1">
                    Hubungkan minimal 1 platform terlebih dahulu di menu
                    Platform.
                  </p>
                  <button
                    type="button"
                    onClick={() => openSegment("seller")}
                    className="mt-4 h-9 px-5 rounded-full bg-[#0E3A82] hover:bg-[#174E9E] text-[#FFFFFF] text-xs font-medium cursor-pointer"
                  >
                    Buka Platform Seller
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {PLATFORMS.filter((p) =>
                    connectedPlatforms.includes(p.id),
                  ).map((platform) => {
                    const enabled = aiAccountIds.includes(platform.id);
                    return (
                      <div
                        key={platform.id}
                        className="rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.14)] p-4 flex items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-[#F6F8FC] flex items-center justify-center p-1.5 overflow-hidden">
                            <BrandLogo id={platform.logoId} />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-[#07152E]">
                              {platform.name}
                            </p>
                            <p className="text-xs text-[#4B6084]">
                              {enabled
                                ? "Diizinkan ke MCP (simulasi)"
                                : "Belum diizinkan"}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleAiAccount(platform.id)}
                          className={`h-8 px-4 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                            enabled
                              ? "bg-[#0E3A82] text-[#FFFFFF]"
                              : "border border-[rgba(14,58,130,0.22)] text-[#0E3A82] hover:bg-[#F4F7FC]"
                          }`}
                        >
                          {enabled ? "Aktif" : "Gunakan"}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* API Model Eksternal */}
            <section className="space-y-3.5 pt-2 border-t border-[rgba(14,58,130,0.12)]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="font-headline text-2xl font-medium text-[#07152E]">
                    API Model Eksternal
                  </h2>
                  <p className="text-xs text-[#4B6084] mt-0.5">
                    Tambahkan API key untuk memakai model eksternal di Chatbot
                    AI (prototype: disimpan lokal sementara, jangan masukkan key
                    produksi).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setApiProvider("DeepSeek");
                    setApiModelName("");
                    setApiKeyInput("");
                    setApiBaseUrl("");
                    setShowApiKey(false);
                    setApiModalOpen(true);
                  }}
                  className="h-9 px-4 rounded-full bg-[#0E3A82] hover:bg-[#174E9E] text-[#FFFFFF] text-xs font-medium inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer transition-colors w-fit"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah API</span>
                </button>
              </div>

              {customModels.length === 0 ? (
                <div className="rounded-2xl bg-[#FFFFFF] border border-dashed border-[rgba(14,58,130,0.22)] p-6 text-center space-y-1.5">
                  <KeyRound className="w-5 h-5 text-[#0E3A82] mx-auto" />
                  <p className="text-sm font-medium text-[#07152E]">
                    Belum ada API eksternal ditambahkan
                  </p>
                  <p className="text-xs text-[#6B7E9D]">
                    Mendukung Gemini, ChatGPT, Claude, DeepSeek, Grok, Llama,
                    dan Qwen.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {customModels.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.14)] p-4 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-[#F6F8FC] border border-[rgba(14,58,130,0.08)] flex items-center justify-center shrink-0">
                          <BrandLogo id={item.logoId} className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#07152E] truncate">
                            {item.modelName}
                          </p>
                          <p className="text-[11px] text-[#6B7E9D] truncate">
                            {item.provider} · {item.maskedKey}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            setCustomModels((prev) =>
                              prev.map((m) =>
                                m.id === item.id
                                  ? { ...m, enabled: !m.enabled }
                                  : m,
                              ),
                            )
                          }
                          className={`h-7 px-3 rounded-full text-[11px] font-medium cursor-pointer transition-colors ${
                            item.enabled
                              ? "bg-[#0E3A82] text-[#FFFFFF]"
                              : "bg-[#F1F5F9] text-[#4B6084]"
                          }`}
                        >
                          {item.enabled ? "Aktif" : "Nonaktif"}
                        </button>
                        <button
                          type="button"
                          aria-label={`Hapus ${item.modelName}`}
                          onClick={() =>
                            setCustomModels((prev) =>
                              prev.filter((m) => m.id !== item.id),
                            )
                          }
                          className="p-1.5 rounded-lg hover:bg-[#FDF2F2] text-[#9B2C2C] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Panduan Klien MCP Eksternal */}
            <section className="space-y-3.5 pt-2 border-t border-[rgba(14,58,130,0.12)]">
              <div>
                <h2 className="font-headline text-2xl font-medium text-[#07152E]">
                  Panduan Klien MCP Eksternal
                </h2>
                <p className="text-xs text-[#4B6084] mt-0.5">
                  Pilih klien AI untuk melihat contoh konfigurasi server MCP
                  lokal.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                {AI_CLIENTS.map((client) => {
                  const isConnected = connectedAiClients.includes(client.id);
                  return (
                    <button
                      key={client.id}
                      type="button"
                      onClick={() => setSelectedAiClient(client)}
                      className="rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.14)] hover:border-[#0E3A82]/45 p-4 text-left flex flex-col justify-between gap-3 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="w-8 h-8 rounded-lg bg-[#F6F8FC] flex items-center justify-center p-1.5">
                          <BrandLogo id={client.logoId} className="w-5 h-5" />
                        </div>
                        {isConnected && (
                          <CheckCircle2 className="w-4 h-4 text-[#0E3A82]" />
                        )}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#07152E]">
                          {client.name}
                        </p>
                        <p className="text-[11px] text-[#6B7E9D] mt-0.5">
                          Panduan
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {activeTab === "connect-ai" && (
          <ChatbotPanel
            connectedMcpIds={connectedMcpIds}
            onToggleMcp={toggleMcpConnector}
            customModels={customModels}
          />
        )}

        {activeTab === "help" && (
          <section className="space-y-4">
            <p className="text-sm text-[#4B6084]">
              Pusat panduan penggunaan HYPERION berbasis video YouTube.
            </p>
            <div className="rounded-2xl bg-[#FFFFFF] border border-dashed border-[rgba(14,58,130,0.22)] p-10 md:p-14 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#F6F8FC] border border-[rgba(14,58,130,0.1)] flex items-center justify-center mx-auto p-2.5">
                <BrandLogo id="youtube" className="w-7 h-7" />
              </div>
              <h2 className="font-headline text-2xl font-medium text-[#07152E]">
                Panduan
              </h2>
              <p className="text-xs md:text-sm text-[#4B6084] max-w-md mx-auto">
                Belum ada konten panduan. Daftar video tutorial dari YouTube
                akan ditampilkan di sini.
              </p>
            </div>
          </section>
        )}

        {activeTab === "billing" && (
          <BillingPanel
            currentPlan={currentPlan}
            invoices={invoices}
            onSelectPlan={(plan) => {
              setCurrentPlan(plan);
              saveStoredPlan(plan);
              showToast(
                plan
                  ? `Simulasi: Paket ${plan.name} (${plan.cycle}) diaktifkan.`
                  : "Simulasi: Langganan dibatalkan.",
              );
            }}
          />
        )}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Navigasi aplikasi mobile"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-t border-[rgba(14,58,130,0.12)] px-1 py-1.5 grid grid-cols-6 gap-0.5"
      >
        {[
          {
            key: "home",
            label: "Beranda",
            icon: Home,
            active: activeTab === "home" && !moreOpen && !profileOpen,
            onClick: () => handleNavClick("home"),
          },
          {
            key: "platform",
            label: "Platform",
            icon: Layers,
            active: activeTab === "platform" && !moreOpen && !profileOpen,
            onClick: () => handleNavClick("platform"),
          },
          {
            key: "ai-accounts",
            label: "MCP",
            icon: Plug,
            active: activeTab === "ai-accounts" && !moreOpen && !profileOpen,
            onClick: () => handleNavClick("ai-accounts"),
          },
          {
            key: "connect-ai",
            label: "Chatbot",
            icon: MessageSquare,
            active: activeTab === "connect-ai" && !moreOpen && !profileOpen,
            onClick: () => handleNavClick("connect-ai"),
          },
          {
            key: "more",
            label: "Lainnya",
            icon: MoreHorizontal,
            active: moreOpen,
            onClick: () => {
              setProfileOpen(false);
              setMoreOpen((prev) => !prev);
            },
          },
          {
            key: "profile",
            label: "Profil",
            icon: User,
            active: profileOpen,
            onClick: () => {
              setMoreOpen(false);
              setProfileOpen((prev) => !prev);
            },
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.key}
              type="button"
              onClick={item.onClick}
              aria-label={
                item.key === "connect-ai" ? "Chatbot AI" : item.label
              }
              className={`rounded-xl py-1.5 px-1 flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                item.active
                  ? "text-[#0E3A82] bg-[#E9F1FC]"
                  : "text-[#6B7E9D] hover:text-[#0E3A82]"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" strokeWidth={1.9} />
              <span className="text-[9.5px] font-medium leading-none whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Command Palette Modal (Ctrl K) */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#07152E]/50 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.2)] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 px-4 py-3 border-b border-[rgba(14,58,130,0.12)]">
              <Search className="w-4 h-4 text-[#0E3A82]" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari menu, platform, atau aplikasi AI..."
                className="flex-1 text-sm text-[#07152E] placeholder:text-[#8CA0BF] focus:outline-none"
              />
              <button
                type="button"
                aria-label="Tutup pencarian"
                onClick={() => setSearchOpen(false)}
                className="text-[#6B7E9D] hover:text-[#07152E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-72 overflow-y-auto p-2">
              {searchItems.length === 0 ? (
                <p className="text-xs text-[#6B7E9D] text-center py-6">
                  Tidak ada hasil untuk &ldquo;{searchQuery}&rdquo;.
                </p>
              ) : (
                searchItems.map((item) => (
                  <button
                    key={`${item.group}-${item.label}`}
                    type="button"
                    onClick={() => {
                      item.action();
                      setSearchOpen(false);
                    }}
                    className="w-full px-3 py-2.5 rounded-xl hover:bg-[#F4F7FC] flex items-center justify-between text-left cursor-pointer"
                  >
                    <span className="text-xs font-medium text-[#07152E]">
                      {item.label}
                    </span>
                    <span className="text-[10px] text-[#6B7E9D]">
                      {item.group}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* AI Connection Guide Modal */}
      {selectedAiClient && (
        <div
          className="fixed inset-0 z-50 bg-[#07152E]/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedAiClient(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.2)] p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-spec text-[11px] text-[#0E3A82]">
                  Panduan Sambungan MCP
                </p>
                <h3 className="font-headline text-2xl font-medium text-[#07152E]">
                  {selectedAiClient.name}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Tutup panduan"
                onClick={() => setSelectedAiClient(null)}
                className="text-[#6B7E9D] hover:text-[#07152E] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <pre className="rounded-xl bg-[#07152E] text-[#DCE7F7] p-4 text-[11px] leading-relaxed overflow-x-auto">
              <code>{selectedAiClient.configSnippet}</code>
            </pre>

            <div>
              <p className="text-xs font-semibold text-[#07152E] mb-2">
                5 Tool MCP yang tersedia di repositori ini:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {REAL_MCP_TOOLS.map((tool) => (
                  <span
                    key={tool}
                    className="text-[11px] px-2.5 py-1 rounded-full bg-[#F4F7FC] border border-[rgba(14,58,130,0.14)] text-[#0E3A82]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelectedAiClient(null)}
                className="h-9 px-4 rounded-full border border-[rgba(14,58,130,0.2)] text-xs font-medium text-[#0E3A82] cursor-pointer"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => {
                  toggleAiClient(selectedAiClient);
                  setSelectedAiClient(null);
                }}
                className="h-9 px-5 rounded-full bg-[#0E3A82] hover:bg-[#174E9E] text-[#FFFFFF] text-xs font-medium cursor-pointer"
              >
                {connectedAiClients.includes(selectedAiClient.id)
                  ? "Putuskan (Simulasi)"
                  : "Tandai Tersambung (Simulasi)"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lainnya Drawer */}
      {moreOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#07152E]/40 backdrop-blur-sm flex items-end justify-center pb-20 px-4"
          onClick={() => setMoreOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.2)] p-3 shadow-2xl space-y-1"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => handleNavClick("help")}
              className="w-full text-left px-4 py-2.5 rounded-xl hover:bg-[#F4F7FC] text-sm text-[#07152E] cursor-pointer"
            >
              Bantuan (Panduan)
            </button>
            <button
              type="button"
              onClick={() => handleNavClick("billing")}
              className="w-full text-left px-4 py-2.5 rounded-xl hover:bg-[#F4F7FC] text-sm text-[#07152E] cursor-pointer"
            >
              Kelola Langganan
            </button>
            <Link
              href="/masuk"
              className="w-full px-4 py-2.5 rounded-xl hover:bg-[#FDF2F2] text-sm text-[#9B2C2C] flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              <span>Keluar ke Halaman Masuk</span>
            </Link>
          </div>
        </div>
      )}

      {/* Edit Profil Modal (Nama, Email, Kata Sandi) */}
      <ProfileModal
        open={profileOpen}
        profile={profile}
        onClose={() => setProfileOpen(false)}
        onSaveProfile={(next) => {
          setProfile(next);
          saveStoredProfile(next);
          showToast("Profil & email diperbarui (simulasi lokal).");
        }}
        onPasswordChanged={() =>
          showToast("Kata sandi diperbarui (simulasi lokal).")
        }
      />

      {/* Tambah API Model Eksternal Modal */}
      {apiModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#07152E]/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setApiModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.2)] p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-headline text-2xl font-medium text-[#07152E]">
                  Tambah API Model
                </h3>
                <p className="text-[11px] text-[#6B7E9D] mt-0.5">
                  Prototype: jangan masukkan API key produksi yang asli.
                </p>
              </div>
              <button
                type="button"
                aria-label="Tutup form API"
                onClick={() => setApiModalOpen(false)}
                className="text-[#6B7E9D] hover:text-[#07152E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveCustomApi} className="space-y-3">
              <div>
                <label className="block text-[11px] font-medium text-[#091834] mb-1">
                  Provider AI
                </label>
                <select
                  value={apiProvider}
                  onChange={(e) => setApiProvider(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-[rgba(14,58,130,0.2)] bg-[#F9FBFE] text-xs text-[#07152E] focus:outline-none focus:border-[#0E3A82]"
                >
                  {EXTERNAL_API_PROVIDERS.map((p) => (
                    <option key={p.name} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#091834] mb-1">
                  Nama Model
                </label>
                <input
                  type="text"
                  required
                  value={apiModelName}
                  onChange={(e) => setApiModelName(e.target.value)}
                  placeholder={
                    EXTERNAL_API_PROVIDERS.find((p) => p.name === apiProvider)
                      ?.placeholder ?? "Nama model"
                  }
                  className="w-full h-10 px-3.5 rounded-xl border border-[rgba(14,58,130,0.2)] bg-[#F9FBFE] text-sm text-[#07152E] placeholder:text-[#8CA0BF] focus:outline-none focus:border-[#0E3A82]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#091834] mb-1">
                  API Key (Simulasi)
                </label>
                <div className="relative">
                  <input
                    type={showApiKey ? "text" : "password"}
                    required
                    value={apiKeyInput}
                    onChange={(e) => setApiKeyInput(e.target.value)}
                    placeholder="sk-contoh-123456"
                    className="w-full h-10 pl-3.5 pr-10 rounded-xl border border-[rgba(14,58,130,0.2)] bg-[#F9FBFE] text-sm text-[#07152E] placeholder:text-[#8CA0BF] focus:outline-none focus:border-[#0E3A82]"
                  />
                  <button
                    type="button"
                    aria-label={showApiKey ? "Sembunyikan key" : "Lihat key"}
                    onClick={() => setShowApiKey((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7E9D] hover:text-[#0E3A82] cursor-pointer"
                  >
                    {showApiKey ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#091834] mb-1">
                  Base URL (Opsional)
                </label>
                <input
                  type="url"
                  value={apiBaseUrl}
                  onChange={(e) => setApiBaseUrl(e.target.value)}
                  placeholder="https://api.provider.com/v1"
                  className="w-full h-10 px-3.5 rounded-xl border border-[rgba(14,58,130,0.2)] bg-[#F9FBFE] text-sm text-[#07152E] placeholder:text-[#8CA0BF] focus:outline-none focus:border-[#0E3A82]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setApiModalOpen(false)}
                  className="h-9 px-4 rounded-full border border-[rgba(14,58,130,0.2)] text-xs font-medium text-[#0E3A82] cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="h-9 px-5 rounded-full bg-[#0E3A82] hover:bg-[#174E9E] text-[#FFFFFF] text-xs font-medium cursor-pointer"
                >
                  Simpan API
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast Notice */}
      {toast && (
        <div className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-[60] max-w-[92vw] sm:max-w-md rounded-full bg-[#07152E] text-[#FFFFFF] border border-[rgba(157,173,213,0.3)] px-5 py-2.5 text-xs shadow-xl whitespace-nowrap overflow-hidden text-ellipsis">
          {toast}
        </div>
      )}
    </div>
  );
}
