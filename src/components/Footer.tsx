"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Clock, Mail, MapPin, Send, X } from "lucide-react";
import { HyperionMark } from "./HyperionMark";

const PRODUCT_LINKS = [
  { label: "HYPERION MCP", href: "#mcp", soon: false },
  { label: "Custom Web", href: "#produk", soon: false },
  { label: "Custom Web + MCP", href: "#produk", soon: false },
  { label: "HYPERION ERP", href: "#produk", soon: true },
] as const;

const NAV_LINKS = [
  { label: "Beranda", href: "#intelligence" },
  { label: "Masalah", href: "#reality" },
  { label: "Integrasi", href: "#integrations" },
  { label: "Harga", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
] as const;

const TOPICS = [
  "HYPERION MCP",
  "Custom Web",
  "Custom Web + MCP",
  "Waitlist ERP",
  "Pertanyaan Umum",
] as const;

export function Footer() {
  const [contactOpen, setContactOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const openContact = () => {
    setSent(false);
    setContactOpen(true);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <footer
      id="contact"
      className="bg-[#07152E] text-[#DCE7F7] border-t border-[rgba(163,202,249,0.16)]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-16 md:pt-20 pb-10">
        {/* Main 4-Column Architectural Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-[rgba(163,202,249,0.14)]">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#intelligence"
              className="inline-flex items-center gap-4 group"
            >
              <div className="w-11 h-11 flex items-center justify-center shrink-0">
                <HyperionMark
                  leftFill="#FFFFFF"
                  rightFill="#FFFFFF"
                  accentFill="#FFFFFF"
                  style={{
                    filter: "drop-shadow(0 0 10px rgba(255, 255, 255, 0.3))",
                  }}
                />
              </div>
              <span className="font-cinzel text-base tracking-[0.28em] text-[#F6F8FC] uppercase">
                HYPERION
              </span>
            </a>

            <p className="text-sm text-[#B7C9E6]/80 leading-relaxed max-w-xs">
              Konektor MCP, sistem web privat, dan analitik margin terukur untuk
              operasional marketplace dan bisnis Anda.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <Link
                href="/masuk"
                className="h-9 px-4 rounded-full border border-[rgba(163,202,249,0.28)] text-xs font-medium text-[#DCE7F7] hover:text-[#FFFFFF] hover:border-[#A3CAF9] inline-flex items-center transition-colors"
              >
                Masuk
              </Link>
              <Link
                href="/daftar"
                className="h-9 px-4 rounded-full bg-[#FFFFFF] text-[#07152E] text-xs font-medium hover:bg-[#E9F1FC] inline-flex items-center transition-colors"
              >
                Mulai Gratis
              </Link>
            </div>
          </div>

          {/* Produk Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-spec text-[11px] uppercase tracking-[0.16em] text-[#A3CAF9]">
              Produk
            </h3>
            <ul className="space-y-2.5 text-sm">
              {PRODUCT_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="inline-flex items-center gap-2 text-[#DCE7F7]/80 hover:text-[#FFFFFF] transition-colors"
                  >
                    <span>{item.label}</span>
                    {item.soon && (
                      <span className="font-spec text-[9px] px-1.5 py-0.5 rounded bg-[#FFFFFF]/10 text-[#A3CAF9]">
                        Soon
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigasi Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-spec text-[11px] uppercase tracking-[0.16em] text-[#A3CAF9]">
              Navigasi
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-[#DCE7F7]/80 hover:text-[#FFFFFF] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-spec text-[11px] uppercase tracking-[0.16em] text-[#A3CAF9]">
              Contact Us
            </h3>
            <p className="text-sm text-[#B7C9E6]/80 leading-relaxed">
              Ingin diskusi paket MCP, Custom Web, atau Custom Web + MCP privat?
              Kirim kebutuhan singkat Anda.
            </p>

            <ul className="space-y-2.5 text-xs text-[#DCE7F7]/85">
              <li className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-[#A3CAF9] shrink-0" strokeWidth={1.7} />
                <span>halo@hyperion.id</span>
                <span className="font-spec text-[10px] text-[#7D98C4]">
                  (contoh)
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-3.5 h-3.5 text-[#A3CAF9] shrink-0" strokeWidth={1.7} />
                <span>Senin – Jumat, 09.00 – 17.00 WIB</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-[#A3CAF9] shrink-0" strokeWidth={1.7} />
                <span>Indonesia</span>
              </li>
            </ul>

            <button
              type="button"
              onClick={openContact}
              className="mt-2 h-10 px-5 rounded-full bg-[#0E3A82] hover:bg-[#174E9E] border border-[rgba(163,202,249,0.28)] text-[#FFFFFF] text-xs font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>Kirim Pesan</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.8} />
            </button>
          </div>
        </div>

        {/* Bottom Legal & Back-to-Top Row */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7D98C4]">
          <p className="font-spec">
            © 2026 HYPERION. Seluruh hak cipta dilindungi.
          </p>
          <div className="flex items-center gap-6">
            <span className="hidden sm:inline text-[#7D98C4]/80">
              Mode prototype · belum terhubung ke layanan live
            </span>
            <a
              href="#intelligence"
              className="inline-flex items-center gap-1.5 text-[#DCE7F7]/80 hover:text-[#FFFFFF] transition-colors"
            >
              <span>Ke atas</span>
              <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.8} />
            </a>
          </div>
        </div>
      </div>

      {/* Contact Us Prototype Modal */}
      {contactOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#040B1A]/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setContactOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <div
            className="w-full max-w-md rounded-2xl bg-[#FFFFFF] text-[#07152E] border border-[rgba(14,58,130,0.18)] shadow-2xl p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="contact-modal-title"
                  className="font-headline text-2xl font-medium text-[#07152E]"
                >
                  Hubungi{" "}
                  <span className="font-cormorant italic font-semibold text-[#1E56B0]">
                    HYPERION
                  </span>
                </h2>
                <p className="text-xs text-[#4B6084] mt-1">
                  Form simulasi prototype — pesan belum dikirim ke email live.
                </p>
              </div>
              <button
                type="button"
                aria-label="Tutup form kontak"
                onClick={() => setContactOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-[#F1F5FC] text-[#4B6084] flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {sent ? (
              <div className="rounded-xl bg-[#F4F8FE] border border-[rgba(14,58,130,0.16)] p-5 text-center space-y-2">
                <p className="text-sm font-semibold text-[#0E3A82]">
                  Pesan tercatat (simulasi lokal)
                </p>
                <p className="text-xs text-[#4B6084] leading-relaxed">
                  Terima kasih sudah menghubungi HYPERION. Integrasi email/WhatsApp
                  resmi akan aktif saat peluncuran live.
                </p>
                <button
                  type="button"
                  onClick={() => setContactOpen(false)}
                  className="mt-2 h-9 px-5 rounded-full bg-[#0E3A82] hover:bg-[#174E9E] text-[#FFFFFF] text-xs font-medium cursor-pointer transition-colors"
                >
                  Tutup
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="space-y-1">
                  <label
                    htmlFor="contact-name"
                    className="text-xs font-medium text-[#0F2B5C]"
                  >
                    Nama
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nama lengkap atau bisnis"
                    className="w-full h-10 px-3.5 rounded-xl border border-[rgba(14,58,130,0.2)] bg-[#F8FAFE] text-sm text-[#07152E] placeholder:text-[#8CA0BF] focus:outline-none focus:border-[#0E3A82]"
                  />
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="contact-email"
                    className="text-xs font-medium text-[#0F2B5C]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@bisnis.com"
                    className="w-full h-10 px-3.5 rounded-xl border border-[rgba(14,58,130,0.2)] bg-[#F8FAFE] text-sm text-[#07152E] placeholder:text-[#8CA0BF] focus:outline-none focus:border-[#0E3A82]"
                  />
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="contact-topic"
                    className="text-xs font-medium text-[#0F2B5C]"
                  >
                    Topik
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-[rgba(14,58,130,0.2)] bg-[#F8FAFE] text-sm text-[#07152E] focus:outline-none focus:border-[#0E3A82]"
                  >
                    {TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-medium text-[#0F2B5C]"
                  >
                    Pesan
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ceritakan singkat kebutuhan bisnis atau integrasi Anda..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[rgba(14,58,130,0.2)] bg-[#F8FAFE] text-sm text-[#07152E] placeholder:text-[#8CA0BF] focus:outline-none focus:border-[#0E3A82] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full h-10 rounded-full bg-[#0E3A82] hover:bg-[#174E9E] text-[#FFFFFF] text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" strokeWidth={1.8} />
                  <span>Kirim Pesan (Simulasi)</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
