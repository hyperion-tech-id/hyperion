"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type KeyboardEvent } from "react";
import {
  Check,
  ChevronDown,
  FileSpreadsheet,
  FileText,
  ImagePlus,
  Plug,
  Plus,
  RotateCcw,
  Send,
  X,
} from "lucide-react";
import { BrandLogo } from "./BrandLogos";
import { PlanetCanvas } from "./PlanetCanvas";
import { StarfieldCanvas } from "./StarfieldCanvas";

interface AiModel {
  id: string;
  name: string;
  logoId: string;
  provider: string;
  note: string;
}

interface McpConnector {
  id: string;
  logoId: string;
  name: string;
  category: "Data" | "Tim" | "Sistem";
}

interface AttachmentItem {
  id: string;
  name: string;
  kind: "image" | "file";
  sizeLabel: string;
  url?: string;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function isSpreadsheetFile(name: string): boolean {
  return /\.(csv|xlsx|xls)$/i.test(name);
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  attachments?: AttachmentItem[];
  modelName?: string;
  modelLogoId?: string;
  connectors?: string[];
}

const MODELS: readonly AiModel[] = [
  {
    id: "claude-3-7-sonnet",
    name: "Claude 3.7 Sonnet",
    logoId: "claude",
    provider: "Anthropic",
    note: "Rekomendasi analisis",
  },
  {
    id: "gpt-4o",
    name: "GPT-4o",
    logoId: "openai",
    provider: "OpenAI",
    note: "Cepat & serbaguna",
  },
  {
    id: "gemini-2-5-pro",
    name: "Gemini 2.5 Pro",
    logoId: "gemini",
    provider: "Google",
    note: "Konteks panjang",
  },
  {
    id: "o3-mini",
    name: "o3-mini",
    logoId: "openai",
    provider: "OpenAI",
    note: "Penalaran data",
  },
] as const;

export const TEAM_DATA_MCP_CONNECTORS: readonly McpConnector[] = [
  { id: "ga", logoId: "ga", name: "Google Analytics", category: "Data" },
  { id: "gsc", logoId: "gsc", name: "Search Console", category: "Data" },
  { id: "sheets", logoId: "sheets", name: "Google Sheets", category: "Data" },
  { id: "drive", logoId: "drive", name: "Google Drive", category: "Tim" },
  { id: "slack", logoId: "slack", name: "Slack", category: "Tim" },
  { id: "notion", logoId: "notion", name: "Notion", category: "Tim" },
  { id: "telegram", logoId: "telegram", name: "Telegram", category: "Tim" },
  { id: "instagram", logoId: "instagram", name: "Instagram", category: "Data" },
  { id: "threads", logoId: "threads", name: "Threads", category: "Data" },
  { id: "youtube", logoId: "youtube", name: "YouTube", category: "Data" },
  { id: "postgres", logoId: "database", name: "Database", category: "Sistem" },
  { id: "mcp", logoId: "mcp", name: "MCP Server Lokal", category: "Sistem" },
] as const;

const QUICK_PROMPTS = [
  "Ringkas pipeline order hari ini",
  "Cek laporan margin bulanan",
  "Validasi data katalog produk",
  "Rangkum update tim di Notion & Slack",
] as const;

export interface CustomModelApi {
  id: string;
  provider: string;
  logoId: string;
  modelName: string;
  maskedKey: string;
  baseUrl?: string;
  enabled: boolean;
}

interface ChatbotPanelProps {
  connectedMcpIds: string[];
  onToggleMcp: (id: string) => void;
  customModels?: CustomModelApi[];
}

export function ChatbotPanel({
  connectedMcpIds,
  onToggleMcp,
  customModels = [],
}: ChatbotPanelProps) {
  const allModels: AiModel[] = [
    ...MODELS,
    ...customModels
      .filter((m) => m.enabled)
      .map((m) => ({
        id: m.id,
        name: m.modelName,
        logoId: m.logoId,
        provider: `${m.provider} (API)`,
        note: "API eksternal (prototype)",
      })),
  ];

  const [selectedModel, setSelectedModel] = useState<AiModel>(MODELS[0]);
  const [modelMenuOpen, setModelMenuOpen] = useState(false);
  const [mcpDrawerOpen, setMcpDrawerOpen] = useState(false);
  const [input, setInput] = useState("");
  const [attachMenuOpen, setAttachMenuOpen] = useState(false);
  const [pendingAttachments, setPendingAttachments] = useState<
    AttachmentItem[]
  >([]);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [showCosmos, setShowCosmos] = useState(true);
  const [cosmosExiting, setCosmosExiting] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const cosmosTimerRef = useRef<number | null>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const objectUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    const urls = objectUrlsRef.current;
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
      if (cosmosTimerRef.current !== null) {
        window.clearTimeout(cosmosTimerRef.current);
      }
    };
  }, []);

  const activeConnectors = TEAM_DATA_MCP_CONNECTORS.filter((c) =>
    connectedMcpIds.includes(c.id),
  );

  const handleFilesSelected = (
    e: ChangeEvent<HTMLInputElement>,
    forceKind: "image" | "file",
  ) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    setAttachMenuOpen(false);
    if (files.length === 0) return;

    setUploadError(null);
    const nextItems: AttachmentItem[] = [];
    for (const file of files) {
      const isImage = file.type.startsWith("image/");
      if (forceKind === "image" && !isImage) {
        setUploadError("Hanya file gambar (PNG, JPG, WebP, GIF) untuk opsi ini.");
        continue;
      }
      if (file.size > 10 * 1024 * 1024) {
        setUploadError("Ukuran setiap file maksimal 10 MB.");
        continue;
      }

      if (isImage) {
        const url = URL.createObjectURL(file);
        objectUrlsRef.current.push(url);
        nextItems.push({
          id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          name: file.name,
          kind: "image",
          sizeLabel: formatFileSize(file.size),
          url,
        });
      } else {
        nextItems.push({
          id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          name: file.name,
          kind: "file",
          sizeLabel: formatFileSize(file.size),
        });
      }
    }
    if (nextItems.length > 0) {
      setPendingAttachments((prev) => [...prev, ...nextItems].slice(0, 4));
    }
  };

  const removePendingAttachment = (id: string) => {
    setPendingAttachments((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target?.url) {
        URL.revokeObjectURL(target.url);
        objectUrlsRef.current = objectUrlsRef.current.filter(
          (u) => u !== target.url,
        );
      }
      return prev.filter((item) => item.id !== id);
    });
  };

  const clearChat = () => {
    if (cosmosTimerRef.current !== null) {
      window.clearTimeout(cosmosTimerRef.current);
      cosmosTimerRef.current = null;
    }
    objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    objectUrlsRef.current = [];
    setPendingAttachments([]);
    setAttachMenuOpen(false);
    setUploadError(null);
    setMessages([]);
    setCosmosExiting(false);
    setShowCosmos(true);
  };

  const buildPrototypeReply = (
    promptText: string,
    attachments: AttachmentItem[],
  ): string => {
    const imgCount = attachments.filter((a) => a.kind === "image").length;
    const fileCount = attachments.filter((a) => a.kind === "file").length;
    const parts: string[] = [];
    if (imgCount > 0) parts.push(`${imgCount} gambar`);
    if (fileCount > 0) parts.push(`${fileCount} file`);
    const attNote = parts.length > 0 ? ` bersama ${parts.join(" dan ")}` : "";
    const subject = promptText ? `"${promptText}"` : "lampiran Anda";

    if (activeConnectors.length === 0) {
      return `Simulasi Prototype (${selectedModel.name}): Pesan ${subject}${attNote} sudah diterima. Saat ini belum ada konektor MCP Data & pekerjaan tim yang diaktifkan. Klik tombol "MCP Data & Tim" di kanan atas untuk memilih sumber data yang ingin dihubungkan.`;
    }
    const names = activeConnectors.map((c) => c.name).join(", ");
    return `Simulasi Prototype (${selectedModel.name}): Permintaan ${subject}${attNote} siap diproses menggunakan konteks MCP aktif: ${names}. Mode ini masih simulasi lokal sehingga belum mengirim file, gambar, atau teks ke API model/server eksternal.`;
  };

  const sendMessage = (text: string, includePending = true) => {
    const trimmed = text.trim();
    const attached = includePending ? pendingAttachments : [];
    if (!trimmed && attached.length === 0) return;

    const now = `${Date.now()}`;
    const userMsg: ChatMessage = {
      id: `u-${now}`,
      role: "user",
      content: trimmed,
      attachments: attached.length > 0 ? attached : undefined,
    };
    const replyMsg: ChatMessage = {
      id: `a-${now}`,
      role: "assistant",
      content: buildPrototypeReply(trimmed, attached),
      modelName: selectedModel.name,
      modelLogoId: selectedModel.logoId,
      connectors: activeConnectors.map((c) => c.name),
    };
    if (showCosmos && !cosmosExiting) {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (prefersReduced) {
        setShowCosmos(false);
      } else {
        setCosmosExiting(true);
        cosmosTimerRef.current = window.setTimeout(() => {
          setShowCosmos(false);
          setCosmosExiting(false);
          cosmosTimerRef.current = null;
        }, 460);
      }
    }

    setMessages((prev) => [...prev, userMsg, replyMsg]);
    setInput("");
    setAttachMenuOpen(false);
    setUploadError(null);
    if (includePending && attached.length > 0) {
      setPendingAttachments([]);
    }
    window.setTimeout(() => {
      scrollRef.current?.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }, 40);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <section className="w-full max-w-4xl mx-auto rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.14)] shadow-[0_18px_40px_-28px_rgba(7,21,46,0.2)] flex flex-col h-[calc(100dvh-9.5rem)] lg:h-full lg:flex-1 lg:min-h-0 overflow-hidden relative">
      {/* Top Toolbar */}
      <div className="px-4 py-3 border-b border-[rgba(14,58,130,0.12)] flex items-center justify-between gap-2 flex-wrap bg-[#FFFFFF]">
        {/* Model Selector */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setModelMenuOpen((prev) => !prev);
              setMcpDrawerOpen(false);
            }}
            className="h-9 px-3.5 rounded-full border border-[rgba(14,58,130,0.2)] bg-[#F6F8FC] hover:bg-[#EDF3FB] text-xs font-medium text-[#07152E] inline-flex items-center gap-2 cursor-pointer transition-colors"
          >
            <BrandLogo id={selectedModel.logoId} className="w-4 h-4 shrink-0" />
            <span>{selectedModel.name}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#4B6084]" />
          </button>

          {modelMenuOpen && (
            <div className="absolute left-0 top-11 z-30 w-64 rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.18)] p-1.5 shadow-xl max-h-80 overflow-y-auto">
              {allModels.map((model) => {
                const selected = model.id === selectedModel.id;
                return (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => {
                      setSelectedModel(model);
                      setModelMenuOpen(false);
                    }}
                    className={`w-full px-3 py-2 rounded-xl text-left flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                      selected
                        ? "bg-[#E9F1FC] text-[#0E3A82]"
                        : "hover:bg-[#F6F8FC] text-[#07152E]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-7 h-7 rounded-lg bg-[#FFFFFF] border border-[rgba(14,58,130,0.1)] flex items-center justify-center shrink-0">
                        <BrandLogo id={model.logoId} className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold truncate">
                          {model.name}
                        </p>
                        <p className="text-[10px] text-[#6B7E9D]">
                          {model.provider} · {model.note}
                        </p>
                      </div>
                    </div>
                    {selected && (
                      <Check className="w-3.5 h-3.5 text-[#0E3A82] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setMcpDrawerOpen((prev) => !prev);
              setModelMenuOpen(false);
            }}
            className={`h-9 px-3.5 rounded-full text-xs font-medium inline-flex items-center gap-2 cursor-pointer transition-colors ${
              mcpDrawerOpen || activeConnectors.length > 0
                ? "bg-[#0E3A82] text-[#FFFFFF] hover:bg-[#174E9E]"
                : "border border-[rgba(14,58,130,0.2)] bg-[#FFFFFF] text-[#0E3A82] hover:bg-[#F4F7FC]"
            }`}
          >
            <Plug className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">MCP Data &amp; Tim</span>
            <span className="sm:hidden">MCP</span>
            <span
              className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                mcpDrawerOpen || activeConnectors.length > 0
                  ? "bg-[#FFFFFF]/20 text-[#FFFFFF]"
                  : "bg-[#E9F1FC] text-[#0E3A82]"
              }`}
            >
              {activeConnectors.length}
            </span>
          </button>

          {messages.length > 0 && (
            <button
              type="button"
              aria-label="Bersihkan percakapan"
              onClick={clearChat}
              className="w-9 h-9 rounded-full border border-[rgba(14,58,130,0.18)] text-[#4B6084] hover:text-[#0E3A82] hover:bg-[#F4F7FC] inline-flex items-center justify-center cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Main Chat Body + Right MCP Sidebar */}
      <div className="flex-1 min-h-0 flex relative overflow-hidden">
        {/* Chat Column */}
        <div className="flex-1 min-w-0 min-h-0 flex flex-col">
          {/* Messages Area */}
          <div className="flex-1 min-h-0 relative overflow-hidden bg-[#F6F8FC]/40">
            <div
              ref={scrollRef}
              className="h-full overflow-y-auto px-4 md:px-6 py-4 space-y-3"
              onClick={() => {
                setModelMenuOpen(false);
                setAttachMenuOpen(false);
              }}
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex chat-msg-in ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "user" ? (
                    <div className="max-w-[85%] sm:max-w-[75%] rounded-2xl rounded-br-sm bg-[#0E3A82] text-[#FFFFFF] px-3.5 py-2.5 text-xs md:text-sm leading-relaxed space-y-2">
                      {msg.attachments && msg.attachments.length > 0 && (
                        <div className="space-y-1.5">
                          {msg.attachments.some((a) => a.kind === "image") && (
                            <div
                              className={`grid gap-1.5 ${
                                msg.attachments.filter(
                                  (a) => a.kind === "image",
                                ).length > 1
                                  ? "grid-cols-2"
                                  : "grid-cols-1"
                              }`}
                            >
                              {msg.attachments
                                .filter((a) => a.kind === "image" && a.url)
                                .map((img) => (
                                  <img
                                    key={img.id}
                                    src={img.url}
                                    alt={img.name}
                                    className="w-full max-w-[220px] max-h-40 object-cover rounded-xl border border-[#FFFFFF]/20"
                                  />
                                ))}
                            </div>
                          )}
                          {msg.attachments
                            .filter((a) => a.kind === "file")
                            .map((file) => {
                              const FileIcon = isSpreadsheetFile(file.name)
                                ? FileSpreadsheet
                                : FileText;
                              return (
                                <div
                                  key={file.id}
                                  className="flex items-center gap-2 rounded-xl bg-[#FFFFFF]/12 border border-[#FFFFFF]/20 px-2.5 py-1.5 text-xs"
                                >
                                  <FileIcon className="w-3.5 h-3.5 shrink-0 text-[#A3CAF9]" />
                                  <span className="truncate max-w-[180px]">
                                    {file.name}
                                  </span>
                                  <span className="text-[10px] text-[#DCE7F7]/75 shrink-0">
                                    {file.sizeLabel}
                                  </span>
                                </div>
                              );
                            })}
                        </div>
                      )}
                      {msg.content && <p>{msg.content}</p>}
                    </div>
                  ) : (
                    <div className="max-w-[90%] sm:max-w-[82%] rounded-2xl rounded-bl-sm bg-[#FFFFFF] border border-[rgba(14,58,130,0.14)] px-4 py-3 space-y-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-spec text-[10px] px-2 py-0.5 rounded-full bg-[#E9F1FC] text-[#0E3A82] font-medium inline-flex items-center gap-1.5">
                          {msg.modelLogoId && (
                            <BrandLogo
                              id={msg.modelLogoId}
                              className="w-3 h-3 shrink-0"
                            />
                          )}
                          <span>{msg.modelName}</span>
                        </span>
                        {msg.connectors && msg.connectors.length > 0 && (
                          <span className="text-[10px] text-[#4B6084]">
                            MCP: {msg.connectors.join(", ")}
                          </span>
                        )}
                      </div>
                      <p className="text-xs md:text-sm text-[#07152E] leading-relaxed">
                        {msg.content}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {showCosmos && (
              <div
                onClick={() => {
                  setModelMenuOpen(false);
                  setAttachMenuOpen(false);
                }}
                className={`absolute inset-0 z-10 chat-cosmos-bg flex flex-col items-center justify-center text-center px-5 py-6 overflow-hidden ${
                  cosmosExiting ? "chat-cosmos-exit pointer-events-none" : ""
                }`}
              >
                <StarfieldCanvas
                  variant="light"
                  className="absolute inset-0 w-full h-full z-0"
                />
                <PlanetCanvas
                  variant="light"
                  className="absolute -right-14 -bottom-14 sm:-right-10 sm:-bottom-10 w-52 h-52 sm:w-64 sm:h-64 opacity-95 pointer-events-none z-0"
                />

                <div className="relative z-10 max-w-xl mx-auto chat-3d-enter">
                  <h2 className="font-headline text-3xl md:text-4xl font-medium text-[#07152E] leading-tight">
                    Apa yang ingin Anda{" "}
                    <span className="font-cormorant italic font-semibold text-[#0E3A82]">
                      analisis?
                    </span>
                  </h2>
                  <p className="text-xs md:text-sm text-[#4B6084] mt-2.5 max-w-md mx-auto leading-relaxed">
                    Pilih model AI dan aktifkan konektor MCP{" "}
                    <span className="font-semibold text-[#07152E]">
                      Data &amp; pekerjaan tim
                    </span>{" "}
                    di sisi kanan (mode prototype).
                  </p>

                  <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 max-w-md mx-auto">
                    {QUICK_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => sendMessage(prompt, false)}
                        className="px-3.5 py-1.5 rounded-full bg-[#FFFFFF]/90 hover:bg-[#E9F1FC]/90 backdrop-blur-md border border-[rgba(14,58,130,0.18)] hover:border-[#0E3A82]/55 text-[11px] sm:text-xs text-[#0E3A82] font-medium whitespace-nowrap shadow-[0_2px_10px_-4px_rgba(14,58,130,0.16)] transition-colors cursor-pointer"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Composer */}
          <form
            onSubmit={handleSubmit}
            className="shrink-0 border-t border-[rgba(14,58,130,0.12)] bg-[#FFFFFF] p-3 space-y-1.5"
          >
            {activeConnectors.length > 0 && (
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[10px] text-[#6B7E9D] mr-0.5">
                  MCP aktif:
                </span>
                {activeConnectors.map((c) => (
                  <span
                    key={c.id}
                    className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-[#E9F1FC] text-[#0E3A82]"
                  >
                    <span>{c.name}</span>
                    <button
                      type="button"
                      aria-label={`Putuskan ${c.name}`}
                      onClick={() => onToggleMcp(c.id)}
                      className="hover:text-[#07152E] cursor-pointer"
                    >
                      <X className="w-2.5 h-2.5" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            {uploadError && (
              <p className="text-[11px] text-[#9B2C2C] px-1">{uploadError}</p>
            )}

            {pendingAttachments.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap px-0.5">
                {pendingAttachments.map((item) => {
                  if (item.kind === "image" && item.url) {
                    return (
                      <div
                        key={item.id}
                        className="relative w-14 h-14 rounded-xl overflow-hidden border border-[rgba(14,58,130,0.2)] bg-[#F6F8FC] shrink-0"
                      >
                        <img
                          src={item.url}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          aria-label={`Hapus ${item.name}`}
                          onClick={() => removePendingAttachment(item.id)}
                          className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#07152E]/80 text-[#FFFFFF] flex items-center justify-center cursor-pointer hover:bg-[#07152E]"
                        >
                          <X className="w-2.5 h-2.5" />
                        </button>
                      </div>
                    );
                  }
                  const FileIcon = isSpreadsheetFile(item.name)
                    ? FileSpreadsheet
                    : FileText;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center gap-2 rounded-xl border border-[rgba(14,58,130,0.2)] bg-[#F6F8FC] pl-2.5 pr-1.5 py-1.5 max-w-[210px]"
                    >
                      <FileIcon className="w-4 h-4 text-[#0E3A82] shrink-0" />
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-[#07152E] truncate">
                          {item.name}
                        </p>
                        <p className="text-[9.5px] text-[#6B7E9D]">
                          {item.sizeLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Hapus ${item.name}`}
                        onClick={() => removePendingAttachment(item.id)}
                        className="w-5 h-5 rounded-full hover:bg-[#E9F1FC] text-[#6B7E9D] hover:text-[#07152E] flex items-center justify-center shrink-0 cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="flex items-end gap-2">
              <input
                ref={imageInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => handleFilesSelected(e, "image")}
                className="hidden"
              />
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv,.xlsx,.xls,.pdf,.txt,.md,.json,.doc,.docx,image/*"
                multiple
                onChange={(e) => handleFilesSelected(e, "file")}
                className="hidden"
              />

              <div className="relative shrink-0">
                <button
                  type="button"
                  aria-label="Lampirkan gambar atau file"
                  aria-expanded={attachMenuOpen}
                  title="Lampirkan gambar atau file (maks. 4, 10 MB/file)"
                  onClick={() => setAttachMenuOpen((prev) => !prev)}
                  className={`h-[42px] w-[42px] rounded-full border inline-flex items-center justify-center transition-colors cursor-pointer ${
                    attachMenuOpen
                      ? "border-[#0E3A82] bg-[#0E3A82] text-[#FFFFFF]"
                      : "border-[rgba(14,58,130,0.2)] bg-[#F9FBFE] hover:bg-[#E9F1FC] text-[#0E3A82]"
                  }`}
                >
                  <Plus className="w-4 h-4" strokeWidth={2.2} />
                </button>

                {attachMenuOpen && (
                  <div className="absolute bottom-12 left-0 z-30 w-44 rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.18)] p-1.5 shadow-xl space-y-0.5">
                    <button
                      type="button"
                      onClick={() => imageInputRef.current?.click()}
                      className="w-full px-3 py-2 rounded-xl hover:bg-[#F4F7FC] text-xs font-medium text-[#07152E] flex items-center gap-2.5 cursor-pointer"
                    >
                      <ImagePlus className="w-4 h-4 text-[#0E3A82]" />
                      <span>Unggah Gambar</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full px-3 py-2 rounded-xl hover:bg-[#F4F7FC] text-xs font-medium text-[#07152E] flex items-center gap-2.5 cursor-pointer"
                    >
                      <FileText className="w-4 h-4 text-[#0E3A82]" />
                      <span>Unggah File</span>
                    </button>
                  </div>
                )}
              </div>

              <textarea
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={`Tanya ${selectedModel.name}...`}
                className="flex-1 resize-none max-h-28 min-h-[42px] px-4 py-2.5 rounded-2xl border border-[rgba(14,58,130,0.2)] bg-[#F9FBFE] text-sm text-[#07152E] placeholder:text-[#8CA0BF] focus:outline-none focus:border-[#0E3A82]"
              />
              <button
                type="submit"
                disabled={!input.trim() && pendingAttachments.length === 0}
                aria-label="Kirim pesan"
                className="h-[42px] w-[42px] rounded-full bg-[#0E3A82] hover:bg-[#174E9E] disabled:opacity-45 text-[#FFFFFF] inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[10px] text-[#6B7E9D] text-center">
              Prototype lokal: respons AI dan koneksi MCP disimulasikan (belum
              terhubung ke API model/server live).
            </p>
          </form>
        </div>

        {/* Right MCP Data & Pekerjaan Tim Sidebar */}
        {mcpDrawerOpen && (
          <>
            {/* Mobile backdrop */}
            <div
              className="md:hidden absolute inset-0 z-20 bg-[#07152E]/30 backdrop-blur-[1px]"
              onClick={() => setMcpDrawerOpen(false)}
            />
            <aside
              aria-label="Konektor MCP Data dan pekerjaan tim"
              className="absolute md:static inset-y-0 right-0 z-30 w-[82%] max-w-[290px] md:w-72 shrink-0 bg-[#F9FBFE] border-l border-[rgba(14,58,130,0.14)] flex flex-col min-h-0 h-full shadow-2xl md:shadow-none"
            >
              <div className="shrink-0 px-3.5 py-3 border-b border-[rgba(14,58,130,0.12)] flex items-start justify-between gap-2 bg-[#FFFFFF]">
                <div>
                  <p className="text-xs font-semibold text-[#07152E]">
                    MCP Data &amp; Tim
                  </p>
                  <p className="text-[10px] text-[#6B7E9D] mt-0.5">
                    {activeConnectors.length} / {TEAM_DATA_MCP_CONNECTORS.length}{" "}
                    aktif (simulasi)
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Tutup sidebar MCP"
                  onClick={() => setMcpDrawerOpen(false)}
                  className="w-7 h-7 rounded-full hover:bg-[#F4F7FC] text-[#6B7E9D] hover:text-[#07152E] inline-flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 min-h-0 overflow-y-auto p-2.5 space-y-1.5">
                {TEAM_DATA_MCP_CONNECTORS.map((connector) => {
                  const active = connectedMcpIds.includes(connector.id);
                  return (
                    <button
                      key={connector.id}
                      type="button"
                      onClick={() => onToggleMcp(connector.id)}
                      className={`w-full p-2.5 rounded-xl border text-left flex items-center gap-2.5 transition-colors cursor-pointer ${
                        active
                          ? "border-[#0E3A82] bg-[#E9F1FC]/75"
                          : "border-[rgba(14,58,130,0.12)] bg-[#FFFFFF] hover:border-[#0E3A82]/35"
                      }`}
                    >
                      <div className="w-7 h-7 rounded-lg bg-[#FFFFFF] border border-[rgba(14,58,130,0.08)] flex items-center justify-center p-1 shrink-0 [&>svg]:w-4 [&>svg]:h-4">
                        <BrandLogo id={connector.logoId} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-[#07152E] truncate">
                          {connector.name}
                        </p>
                        <p className="text-[10px] text-[#6B7E9D]">
                          {active ? "Terhubung" : connector.category}
                        </p>
                      </div>
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                          active
                            ? "bg-[#0E3A82] border-[#0E3A82] text-[#FFFFFF]"
                            : "border-[rgba(14,58,130,0.25)] bg-[#FFFFFF]"
                        }`}
                      >
                        {active && <Check className="w-2.5 h-2.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </aside>
          </>
        )}
      </div>
    </section>
  );
}
