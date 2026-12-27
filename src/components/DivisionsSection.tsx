"use client";

import type { MouseEvent } from "react";
import { Building2, Cpu, DraftingCompass, Landmark } from "lucide-react";

const DIVISIONS = [
  {
    id: "labs",
    tag: "Technology",
    title: "HYPERION LABS",
    desc: "Zero-PII marketplace telemetry, deterministic decimal reconciliation, and real-time MCP intelligence pipelines.",
    footer: "Core Engine",
    Icon: Cpu,
  },
  {
    id: "atelier",
    tag: "Sartorial",
    title: "HYPERION ATELIER",
    desc: "Bespoke tailoring and archival textile provenance engineered with classical proportion and enduring material craft.",
    footer: "Bespoke House",
    Icon: DraftingCompass,
  },
  {
    id: "house",
    tag: "Hospitality",
    title: "HYPERION HOUSE",
    desc: "Private sanctuaries and architectural residences curated for quiet permanence, discretion, and classical calm.",
    footer: "Private Sanctuaries",
    Icon: Building2,
  },
  {
    id: "capital",
    tag: "Stewardship",
    title: "HYPERION CAPITAL",
    desc: "Long-horizon holding company governance, sovereign-grade risk discipline, and multi-generational capital preservation.",
    footer: "Holding Governance",
    Icon: Landmark,
  },
];

export function DivisionsSection() {
  const handleMove = (e: MouseEvent<HTMLElement>) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;
    card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
  };

  const handleLeave = (e: MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform =
      "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
  };

  return (
    <section
      className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28"
      id="divisions"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
        <div>
          <h2 className="font-headline text-3xl md:text-4xl text-[#091834] font-medium">
            Four Pillars of{" "}
            <span className="font-cormorant italic font-semibold">
              Sovereign
            </span>{" "}
            Stewardship
          </h2>
        </div>
        <p className="text-sm text-[#0F2B5C]/75 max-w-md">
          Each division operates with mathematical autonomy while reporting
          unified margin truth to the central Hyperion ledger.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {DIVISIONS.map(({ id, tag, title, desc, footer, Icon }) => (
          <article
            key={id}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            className="tilt-card group relative rounded-lg bg-[#FFFFFF] border border-[rgba(157,173,213,0.45)] hover:border-[#285699] p-8 md:p-10"
          >
            <div className="tilt-card-inner flex flex-col justify-between h-full gap-8">
              <div className="flex items-start justify-between">
                <span className="font-spec text-xs tracking-[0.16em] uppercase text-[#285699]">
                  {tag}
                </span>
                <Icon className="w-5 h-5 text-[#7399C6]" strokeWidth={1.6} />
              </div>
              <div>
                <h3 className="font-cinzel text-xl md:text-2xl tracking-[0.18em] text-[#091834] mb-3">
                  {title}
                </h3>
                <p className="text-sm text-[#0F2B5C]/80 leading-relaxed">
                  {desc}
                </p>
              </div>
              <div className="pt-4 border-t border-[rgba(157,173,213,0.28)] flex items-center justify-between">
                <span className="font-spec text-xs text-[#285699] uppercase tracking-[0.12em]">
                  {footer}
                </span>
                <span className="text-xs font-medium text-[#091834] group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
