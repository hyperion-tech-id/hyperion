"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, Eye, EyeOff, Loader2, X } from "lucide-react";
import { HyperionMark } from "./HyperionMark";
import { PlanetCanvas } from "./PlanetCanvas";
import { RocketCanvas } from "./RocketCanvas";
import { StarfieldCanvas } from "./StarfieldCanvas";

function GoogleGIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

interface AuthCardProps {
  mode: "login" | "register";
}

export function AuthCard({ mode }: AuthCardProps) {
  const router = useRouter();
  const isRegister = mode === "register";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGoogle = () => {
    setError(null);
    setMessage(null);
    setGoogleLoading(true);
    window.setTimeout(() => {
      setGoogleLoading(false);
      router.push("/beranda");
    }, 650);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    if (isRegister && name.trim().length < 2) {
      setError("Nama lengkap minimal 2 karakter.");
      return;
    }
    if (!email.trim().includes("@")) {
      setError("Masukkan alamat email yang valid.");
      return;
    }
    if (password.length < 8) {
      setError("Kata sandi minimal 8 karakter.");
      return;
    }
    if (isRegister && password !== confirmPassword) {
      setError("Konfirmasi kata sandi tidak cocok.");
      return;
    }

    setMessage(
      isRegister
        ? `Simulasi Prototype: Akun ${email.trim()} siap. Mengarahkan ke Beranda...`
        : `Simulasi Prototype: Berhasil masuk. Mengarahkan ke Beranda...`,
    );
    window.setTimeout(() => {
      router.push("/beranda");
    }, 650);
  };

  return (
    <div className="min-h-[100dvh] lg:h-[100dvh] lg:overflow-hidden w-full grid grid-cols-1 lg:grid-cols-12 bg-[#F6F8FC] overflow-x-clip [@media(min-width:1024px)_and_(max-height:460px)]:h-auto [@media(min-width:1024px)_and_(max-height:460px)]:overflow-y-auto">
      {/* Left Royal Navy Brand Panel */}
      <div className="hidden lg:flex lg:col-span-5 min-h-0 relative overflow-hidden flex-col justify-between p-7 xl:p-12 bg-gradient-to-br from-[#07152E] via-[#0E2B5E] to-[#17468F] text-[#FFFFFF]">
        <StarfieldCanvas className="absolute inset-0 w-full h-full opacity-90" />
        <RocketCanvas className="absolute top-6 right-2 w-36 h-36 xl:top-10 xl:right-6 xl:w-48 xl:h-48 opacity-85" />
        <PlanetCanvas className="absolute -bottom-14 -right-14 w-[240px] h-[240px] xl:-bottom-16 xl:-right-16 xl:w-[360px] xl:h-[360px] opacity-90 pointer-events-none" />

        <Link href="/" className="relative z-10 flex items-center gap-2.5 w-fit">
          <div className="w-8 h-8 xl:w-9 xl:h-9 rounded-full bg-[#FFFFFF] flex items-center justify-center p-1.5">
            <HyperionMark
              leftFill="#0E3A82"
              rightFill="#0E3A82"
              accentFill="#0E3A82"
            />
          </div>
          <span className="font-cinzel text-sm xl:text-base tracking-[0.24em] uppercase">
            HYPERION
          </span>
        </Link>

        <div className="relative z-10 max-w-sm space-y-2.5 xl:space-y-4">
          <h1 className="font-headline text-[28px] leading-[36px] xl:text-4xl xl:leading-[46px] font-medium">
            Kejelasan margin dalam satu ruang yang{" "}
            <span className="font-cormorant italic font-semibold text-[#A3CAF9]">
              tenang
            </span>
          </h1>
          <p className="text-[13px] xl:text-sm text-[#DCE7F7]/80 leading-relaxed">
            Akses ringkasan operasional lintas marketplace, analitik presisi
            desimal, dan konektor MCP tanpa menyimpan data pribadi pembeli.
          </p>
        </div>

        <p className="relative z-10 font-spec text-xs text-[#A3CAF9]/80">
          © 2026 HYPERION · Tahap Prototype
        </p>
      </div>

      {/* Right Auth Form */}
      <div className="lg:col-span-7 min-h-0 relative flex flex-col justify-center items-center px-4 py-4 sm:px-6 sm:py-5 lg:px-8 lg:py-2">
        {/* Quiet borderless close icon pinned top-right */}
        <Link
          href="/"
          aria-label="Kembali ke Beranda"
          title="Kembali ke Beranda"
          className="absolute top-4 right-4 lg:top-6 lg:right-6 w-9 h-9 rounded-full bg-[#FFFFFF] border border-[rgba(14,58,130,0.18)] shadow-sm flex items-center justify-center text-[#0E3A82] hover:bg-[#E9F1FC] hover:border-[#0E3A82]/40 transition-colors"
        >
          <X className="w-4 h-4" strokeWidth={1.8} />
        </Link>

        <div className="w-full max-w-[480px]">
          <div className="rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.16)] p-5 sm:p-6 lg:px-8 lg:py-6 shadow-[0_24px_60px_-24px_rgba(7,21,46,0.14)]">
            <div className="flex lg:hidden items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-full bg-[#0E3A82] flex items-center justify-center p-1.5">
                <HyperionMark
                  leftFill="#FFFFFF"
                  rightFill="#FFFFFF"
                  accentFill="#A3CAF9"
                />
              </div>
              <span className="font-cinzel text-xs tracking-[0.22em] text-[#0E3A82] font-semibold">
                HYPERION
              </span>
            </div>

            <h2 className="font-headline text-2xl font-medium text-[#07152E] leading-tight">
              {isRegister ? "Buat akun baru" : "Selamat datang kembali"}
            </h2>

            {/* Google Prototype Button */}
            <button
              type="button"
              onClick={handleGoogle}
              disabled={googleLoading}
              className="mt-6 w-full h-10 rounded-full border border-[rgba(14,58,130,0.22)] bg-[#FFFFFF] hover:bg-[#F4F7FC] text-xs sm:text-sm font-medium text-[#07152E] flex items-center justify-center gap-2.5 transition-colors cursor-pointer disabled:opacity-70"
            >
              {googleLoading ? (
                <Loader2 className="w-4 h-4 animate-spin text-[#0E3A82]" />
              ) : (
                <GoogleGIcon />
              )}
              <span>
                {isRegister
                  ? "Daftar dengan Google"
                  : "Lanjutkan dengan Google"}
              </span>
            </button>

            <div className="flex items-center gap-3 my-3.5">
              <div className="h-px flex-1 bg-[rgba(14,58,130,0.14)]" />
              <span className="text-[11px] text-[#6B7E9D]">
                atau dengan email
              </span>
              <div className="h-px flex-1 bg-[rgba(14,58,130,0.14)]" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              {isRegister && (
                <div>
                  <label
                    htmlFor="auth-name"
                    className="block text-[11px] leading-4 font-medium text-[#091834] mb-1"
                  >
                    Nama lengkap
                  </label>
                  <input
                    id="auth-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nama Anda"
                    className="w-full h-10 px-3.5 rounded-xl border border-[rgba(14,58,130,0.2)] bg-[#F9FBFE] text-sm text-[#07152E] placeholder:text-[#8CA0BF] focus:outline-none focus:border-[#0E3A82]"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="auth-email"
                  className="block text-[11px] leading-4 font-medium text-[#091834] mb-1"
                >
                  Email
                </label>
                <input
                  id="auth-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@domain.com"
                  className="w-full h-10 px-3.5 rounded-xl border border-[rgba(14,58,130,0.2)] bg-[#F9FBFE] text-sm text-[#07152E] placeholder:text-[#8CA0BF] focus:outline-none focus:border-[#0E3A82]"
                />
              </div>

              <div
                className={
                  isRegister
                    ? "grid grid-cols-1 sm:grid-cols-2 gap-3"
                    : "grid grid-cols-1"
                }
              >
                <div>
                  <label
                    htmlFor="auth-password"
                    className="block text-[11px] leading-4 font-medium text-[#091834] mb-1"
                  >
                    Kata sandi
                  </label>
                  <div className="relative">
                    <input
                      id="auth-password"
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Min. 8 karakter"
                      className="w-full h-10 pl-3.5 pr-9 rounded-xl border border-[rgba(14,58,130,0.2)] bg-[#F9FBFE] text-sm text-[#07152E] placeholder:text-[#8CA0BF] focus:outline-none focus:border-[#0E3A82]"
                    />
                    <button
                      type="button"
                      aria-label={
                        showPassword
                          ? "Sembunyikan kata sandi"
                          : "Lihat kata sandi"
                      }
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7E9D] hover:text-[#0E3A82] cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {isRegister && (
                  <div>
                    <label
                      htmlFor="auth-confirm"
                      className="block text-[11px] leading-4 font-medium text-[#091834] mb-1"
                    >
                      Konfirmasi sandi
                    </label>
                    <input
                      id="auth-confirm"
                      type={showPassword ? "text" : "password"}
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Ulangi sandi"
                      className="w-full h-10 px-3.5 rounded-xl border border-[rgba(14,58,130,0.2)] bg-[#F9FBFE] text-sm text-[#07152E] placeholder:text-[#8CA0BF] focus:outline-none focus:border-[#0E3A82]"
                    />
                  </div>
                )}
              </div>

              {error && (
                <div className="rounded-xl bg-[#FDF2F2] border border-[#E5A3A3] px-3.5 py-2 text-xs text-[#9B2C2C]">
                  {error}
                </div>
              )}

              {message && (
                <div className="rounded-xl bg-[#EEF4FD] border border-[#9DC2EE] px-3.5 py-2 text-xs text-[#0E3A82] flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#1E56B0]" />
                  <span>{message}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full h-10 rounded-full bg-[#0E3A82] hover:bg-[#174E9E] text-[#FFFFFF] text-sm font-medium tracking-[0.04em] transition-colors cursor-pointer mt-1"
              >
                {isRegister ? "Daftar Sekarang" : "Masuk"}
              </button>
            </form>

            <p className="text-center text-xs text-[#4B6084] mt-4">
              {isRegister ? "Sudah punya akun? " : "Belum punya akun? "}
              <Link
                href={isRegister ? "/masuk" : "/daftar"}
                className="font-semibold text-[#0E3A82] hover:underline"
              >
                {isRegister ? "Masuk di sini" : "Daftar sekarang"}
              </Link>
            </p>
          </div>

          <p className="text-center text-[11px] text-[#6B7E9D] mt-3 leading-snug">
            Prototype: Google OAuth dan database belum aktif ·{" "}
            <Link
              href="/"
              className="text-[#2C4F8A] hover:text-[#0E3A82] underline-offset-4 hover:underline"
            >
              Beranda
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
