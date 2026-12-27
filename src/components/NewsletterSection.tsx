"use client";

import { useState, type FormEvent } from "react";
import { Mail } from "lucide-react";
import { RocketCanvas } from "./RocketCanvas";
import { StarfieldCanvas } from "./StarfieldCanvas";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section
      className="w-full bg-[#FFFFFF] py-16 md:py-20 px-4 md:px-12"
      id="newsletter"
    >
      <div className="relative overflow-hidden max-w-5xl mx-auto px-6 py-9 sm:px-8 md:px-14 md:py-16 flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8 text-left bg-gradient-to-br from-[#07152E] via-[#0B2A63] to-[#0E3A82] rounded-2xl text-[#FFFFFF] border border-[rgba(163,202,249,0.22)]">
        {/* Animated stars & constellation mesh (jaring) */}
        <StarfieldCanvas className="absolute inset-0 w-full h-full opacity-95" />

        {/* 3D rotating rocket: dedicated space on mobile, open upper-right sky on desktop */}
        <RocketCanvas className="relative md:absolute -my-4 self-center md:self-auto md:my-0 md:right-12 md:-top-3 w-36 h-36 md:w-52 md:h-52 opacity-90 shrink-0" />

        <div className="relative z-10 max-w-md md:max-w-lg">
          <p className="text-[11px] sm:text-xs font-spec tracking-[0.16em] uppercase text-[#A3CAF9] mb-2.5 md:mb-3">
            Insight mingguan ke inbox Anda
          </p>
          <h2 className="font-headline text-[30px] leading-[36px] md:text-[42px] md:leading-[50px] font-medium bg-gradient-to-r from-[#FFFFFF] to-[#A3CAF9] text-transparent bg-clip-text">
            Bergabung dengan newsletter kami
          </h2>
          <p className="text-xs sm:text-sm text-[#DCE7F7]/80 mt-2.5 md:mt-3 leading-relaxed">
            Ringkasan riset margin, strategi operasional marketplace, dan
            pembaruan produk HYPERION tanpa kebisingan.
          </p>
        </div>

        <div className="relative z-10 w-full md:w-auto shrink-0">
          {submitted ? (
            <div className="px-6 py-3 rounded-full bg-[#174E9E] border border-[#A3CAF9]/40 text-xs sm:text-sm text-[#FFFFFF] text-center">
              Terima kasih, email Anda sudah dicatat (simulasi lokal).
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-1.5 sm:gap-2 bg-[#0B2B61] border border-[rgba(163,202,249,0.28)] pl-3.5 sm:pl-4 h-11 sm:h-12 text-sm rounded-full overflow-hidden w-full md:w-[360px]"
            >
              <Mail className="w-4 h-4 text-[#A3CAF9] shrink-0" strokeWidth={1.75} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Anda..."
                className="outline-none h-11 sm:h-12 bg-transparent text-[#FFFFFF] placeholder:text-[#B7C9E6]/65 w-full min-w-0 text-xs sm:text-sm"
              />
              <button
                type="submit"
                className="px-4 sm:px-5 h-8 sm:h-9 mr-1.5 rounded-full border border-[#A3CAF9]/40 bg-[#174E9E] hover:bg-[#1E56B0] text-[#FFFFFF] text-xs font-medium tracking-[0.04em] transition-colors shrink-0 cursor-pointer"
              >
                Berlangganan
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
