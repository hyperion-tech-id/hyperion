"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { HyperionMark } from "./HyperionMark";

const LINKS = [
  { href: "#reality", label: "Masalah" },
  { href: "#produk", label: "Produk" },
  { href: "#pricing", label: "Harga" },
  { href: "#faq", label: "FAQ" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-3 md:top-4 left-0 right-0 z-50 px-3 sm:px-6 md:px-10 pointer-events-none">
      <nav className="max-w-2xl mx-auto pointer-events-auto flex items-center justify-between gap-2 md:gap-4 px-3 py-2 md:px-4 md:py-2 rounded-full bg-[#050E24]/65 backdrop-blur-md border border-[rgba(157,173,213,0.35)]">
        <a
          className="flex items-center gap-2 md:gap-2.5 shrink-0"
          href="#intelligence"
          onClick={() => setOpen(false)}
        >
          <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-[#FFFFFF] flex items-center justify-center p-1 md:p-1.5">
            <HyperionMark
              leftFill="#0E3A82"
              rightFill="#0E3A82"
              accentFill="#0E3A82"
            />
          </div>
          <span className="font-cinzel text-xs md:text-sm font-medium tracking-[0.16em] md:tracking-[0.24em] text-[#F6F8FC] uppercase">
            HYPERION
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6 text-[11px] font-medium tracking-[0.14em] uppercase text-[#DCE7F7]/85">
          {LINKS.slice(0, 3).map((link) => (
            <a
              key={link.href}
              className="hover:text-[#F6F8FC] transition-colors"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-1.5 md:gap-2 shrink-0">
          <Link
            className="hidden sm:inline-flex items-center px-3.5 md:px-4 py-1.5 rounded-full text-xs font-medium tracking-[0.06em] text-[#DCE7F7] hover:text-[#FFFFFF] hover:bg-[#FFFFFF]/10 transition-colors"
            href="/masuk"
          >
            Masuk
          </Link>
          <Link
            className="inline-flex items-center px-3.5 md:px-4 py-1.5 rounded-full bg-[#F6F8FC] text-[#091834] text-[11px] md:text-xs font-medium tracking-[0.04em] hover:bg-[#DCE7F7] transition-colors"
            href="/daftar"
          >
            Daftar
          </Link>
          <button
            type="button"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-full border border-[rgba(157,173,213,0.3)] text-[#DCE7F7] hover:text-[#FFFFFF] hover:bg-[#FFFFFF]/10 transition-colors cursor-pointer"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile frosted glass dropdown */}
      {open && (
        <div className="md:hidden max-w-2xl mx-auto mt-2 pointer-events-auto rounded-2xl bg-[#07152E]/90 backdrop-blur-lg border border-[rgba(157,173,213,0.3)] p-3 flex flex-col gap-1 shadow-xl">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="px-4 py-2.5 rounded-xl text-sm font-medium text-[#DCE7F7] hover:text-[#FFFFFF] hover:bg-[#FFFFFF]/10 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="border-t border-[rgba(157,173,213,0.18)] mt-1 pt-2 flex sm:hidden gap-2 px-1">
            <Link
              href="/masuk"
              onClick={() => setOpen(false)}
              className="flex-1 text-center py-2 rounded-full border border-[rgba(157,173,213,0.35)] text-xs font-medium text-[#DCE7F7]"
            >
              Masuk
            </Link>
            <Link
              href="/daftar"
              onClick={() => setOpen(false)}
              className="flex-1 text-center py-2 rounded-full bg-[#F6F8FC] text-xs font-medium text-[#091834]"
            >
              Daftar
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
