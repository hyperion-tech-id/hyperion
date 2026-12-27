"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, Eye, EyeOff, Lock, LogOut, User, X } from "lucide-react";

export interface UserProfileData {
  name: string;
  email: string;
}

const PROFILE_KEY = "hyperion_sim_profile";

export function loadStoredProfile(): UserProfileData {
  try {
    const raw = window.sessionStorage.getItem(PROFILE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<UserProfileData>;
      if (parsed.name && parsed.email) {
        return { name: parsed.name, email: parsed.email };
      }
    }
  } catch {
    // Ignore storage errors
  }
  return { name: "delle.cloth", email: "pemilik@delle.cloth" };
}

export function saveStoredProfile(profile: UserProfileData) {
  try {
    window.sessionStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage errors
  }
}

export function getInitials(name: string) {
  const parts = name
    .trim()
    .split(/[\s._-]+/)
    .filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return (name.trim().slice(0, 2) || "HY").toUpperCase();
}

interface ProfileModalProps {
  open: boolean;
  profile: UserProfileData;
  onClose: () => void;
  onSaveProfile: (next: UserProfileData) => void;
  onPasswordChanged: () => void;
}

export function ProfileModal({
  open,
  profile,
  onClose,
  onSaveProfile,
  onPasswordChanged,
}: ProfileModalProps) {
  const [tab, setTab] = useState<"profile" | "password">("profile");
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [profileSuccess, setProfileSuccess] = useState<string | null>(null);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [pwError, setPwError] = useState<string | null>(null);
  const [pwSuccess, setPwSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setTab("profile");
    setName(profile.name);
    setEmail(profile.email);
    setProfileError(null);
    setProfileSuccess(null);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setPwError(null);
    setPwSuccess(null);
    setShowCurrent(false);
    setShowNew(false);
  }, [open, profile]);

  if (!open) return null;

  const handleSaveProfile = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setProfileError(null);
    setProfileSuccess(null);
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setProfileError("Nama / organisasi minimal 2 karakter.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setProfileError("Masukkan alamat email yang valid.");
      return;
    }

    onSaveProfile({ name: trimmedName, email: trimmedEmail });
    setProfileSuccess("Profil & email diperbarui (simulasi lokal).");
  };

  const handleSavePassword = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPwError(null);
    setPwSuccess(null);

    if (!currentPassword) {
      setPwError("Masukkan kata sandi saat ini.");
      return;
    }
    if (newPassword.length < 8) {
      setPwError("Kata sandi baru minimal 8 karakter.");
      return;
    }
    if (newPassword === currentPassword) {
      setPwError("Kata sandi baru harus berbeda dari kata sandi saat ini.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwError("Konfirmasi kata sandi baru tidak cocok.");
      return;
    }

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setPwSuccess("Kata sandi berhasil diperbarui (simulasi lokal).");
    onPasswordChanged();
  };

  const initials = getInitials(name || profile.name);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#07152E]/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-3 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
    >
      <div
        className="w-full max-w-md rounded-2xl bg-[#FFFFFF] border border-[rgba(14,58,130,0.2)] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 pt-5 pb-4 flex items-start justify-between gap-3 border-b border-[rgba(14,58,130,0.1)]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-full bg-[#0E3A82] text-[#FFFFFF] flex items-center justify-center font-cinzel text-sm font-semibold shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2
                  id="profile-modal-title"
                  className="text-sm font-semibold text-[#07152E] truncate"
                >
                  {profile.name}
                </h2>
                <span className="font-spec text-[9.5px] px-2 py-0.5 rounded-full bg-[#E9F1FC] text-[#0E3A82] shrink-0">
                  Prototype
                </span>
              </div>
              <p className="text-xs text-[#4B6084] truncate">{profile.email}</p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Tutup modal profil"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-[#F1F5FC] text-[#4B6084] flex items-center justify-center cursor-pointer shrink-0 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-5 pt-3.5">
          <div className="grid grid-cols-2 gap-1 p-1 rounded-full bg-[#F1F5FC]">
            <button
              type="button"
              onClick={() => {
                setTab("profile");
                setPwError(null);
                setPwSuccess(null);
              }}
              className={`h-8 rounded-full text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                tab === "profile"
                  ? "bg-[#FFFFFF] text-[#0E3A82] shadow-sm"
                  : "text-[#4B6084] hover:text-[#0E3A82]"
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Profil &amp; Email</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setTab("password");
                setProfileError(null);
                setProfileSuccess(null);
              }}
              className={`h-8 rounded-full text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                tab === "password"
                  ? "bg-[#FFFFFF] text-[#0E3A82] shadow-sm"
                  : "text-[#4B6084] hover:text-[#0E3A82]"
              }`}
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Kata Sandi</span>
            </button>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-5">
          {tab === "profile" ? (
            <form onSubmit={handleSaveProfile} className="space-y-3.5">
              <div>
                <label
                  htmlFor="profile-name"
                  className="block text-[11px] font-medium text-[#091834] mb-1"
                >
                  Nama / Organisasi
                </label>
                <input
                  id="profile-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setProfileError(null);
                    setProfileSuccess(null);
                  }}
                  placeholder="Nama bisnis Anda"
                  className="w-full h-10 px-3.5 rounded-xl border border-[rgba(14,58,130,0.2)] bg-[#F9FBFE] text-sm text-[#07152E] placeholder:text-[#8CA0BF] focus:outline-none focus:border-[#0E3A82]"
                />
              </div>

              <div>
                <label
                  htmlFor="profile-email"
                  className="block text-[11px] font-medium text-[#091834] mb-1"
                >
                  Email
                </label>
                <input
                  id="profile-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setProfileError(null);
                    setProfileSuccess(null);
                  }}
                  placeholder="nama@domain.com"
                  className="w-full h-10 px-3.5 rounded-xl border border-[rgba(14,58,130,0.2)] bg-[#F9FBFE] text-sm text-[#07152E] placeholder:text-[#8CA0BF] focus:outline-none focus:border-[#0E3A82]"
                />
                <p className="text-[10.5px] text-[#6B7E9D] mt-1">
                  Perubahan tersimpan sementara di browser (verifikasi email
                  aktif setelah backend terhubung).
                </p>
              </div>

              {profileError && (
                <div className="rounded-xl bg-[#FDF2F2] border border-[#E5A3A3] px-3 py-2 text-xs text-[#9B2C2C]">
                  {profileError}
                </div>
              )}

              {profileSuccess && (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-700 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{profileSuccess}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full h-10 rounded-full bg-[#0E3A82] hover:bg-[#174E9E] text-[#FFFFFF] text-xs font-medium cursor-pointer transition-colors"
              >
                Simpan Perubahan
              </button>
            </form>
          ) : (
            <form onSubmit={handleSavePassword} className="space-y-3">
              <div>
                <label
                  htmlFor="pw-current"
                  className="block text-[11px] font-medium text-[#091834] mb-1"
                >
                  Kata sandi saat ini
                </label>
                <div className="relative">
                  <input
                    id="pw-current"
                    type={showCurrent ? "text" : "password"}
                    required
                    value={currentPassword}
                    onChange={(e) => {
                      setCurrentPassword(e.target.value);
                      setPwError(null);
                      setPwSuccess(null);
                    }}
                    placeholder="Masukkan kata sandi lama"
                    className="w-full h-10 pl-3.5 pr-9 rounded-xl border border-[rgba(14,58,130,0.2)] bg-[#F9FBFE] text-sm text-[#07152E] placeholder:text-[#8CA0BF] focus:outline-none focus:border-[#0E3A82]"
                  />
                  <button
                    type="button"
                    aria-label={
                      showCurrent ? "Sembunyikan sandi" : "Lihat sandi"
                    }
                    onClick={() => setShowCurrent((v) => !v)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7E9D] hover:text-[#0E3A82] cursor-pointer"
                  >
                    {showCurrent ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="pw-new"
                  className="block text-[11px] font-medium text-[#091834] mb-1"
                >
                  Kata sandi baru
                </label>
                <div className="relative">
                  <input
                    id="pw-new"
                    type={showNew ? "text" : "password"}
                    required
                    value={newPassword}
                    onChange={(e) => {
                      setNewPassword(e.target.value);
                      setPwError(null);
                      setPwSuccess(null);
                    }}
                    placeholder="Minimal 8 karakter"
                    className="w-full h-10 pl-3.5 pr-9 rounded-xl border border-[rgba(14,58,130,0.2)] bg-[#F9FBFE] text-sm text-[#07152E] placeholder:text-[#8CA0BF] focus:outline-none focus:border-[#0E3A82]"
                  />
                  <button
                    type="button"
                    aria-label={showNew ? "Sembunyikan sandi" : "Lihat sandi"}
                    onClick={() => setShowNew((v) => !v)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7E9D] hover:text-[#0E3A82] cursor-pointer"
                  >
                    {showNew ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="pw-confirm"
                  className="block text-[11px] font-medium text-[#091834] mb-1"
                >
                  Konfirmasi kata sandi baru
                </label>
                <input
                  id="pw-confirm"
                  type={showNew ? "text" : "password"}
                  required
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    setPwError(null);
                    setPwSuccess(null);
                  }}
                  placeholder="Ulangi kata sandi baru"
                  className="w-full h-10 px-3.5 rounded-xl border border-[rgba(14,58,130,0.2)] bg-[#F9FBFE] text-sm text-[#07152E] placeholder:text-[#8CA0BF] focus:outline-none focus:border-[#0E3A82]"
                />
              </div>

              <p className="text-[10.5px] text-[#6B7E9D]">
                Mode prototype: perubahan kata sandi belum terhubung ke database
                pengguna asli.
              </p>

              {pwError && (
                <div className="rounded-xl bg-[#FDF2F2] border border-[#E5A3A3] px-3 py-2 text-xs text-[#9B2C2C]">
                  {pwError}
                </div>
              )}

              {pwSuccess && (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-700 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{pwSuccess}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full h-10 rounded-full bg-[#0E3A82] hover:bg-[#174E9E] text-[#FFFFFF] text-xs font-medium cursor-pointer transition-colors"
              >
                Ubah Kata Sandi (Simulasi)
              </button>
            </form>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 bg-[#F6F8FC] border-t border-[rgba(14,58,130,0.1)] flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onClose}
            className="h-8 px-4 rounded-full border border-[rgba(14,58,130,0.2)] bg-[#FFFFFF] hover:bg-[#E9F1FC] text-xs font-medium text-[#0E3A82] cursor-pointer transition-colors"
          >
            Tutup
          </button>
          <Link
            href="/masuk"
            className="h-8 px-4 rounded-full bg-[#07152E] hover:bg-[#0E3A82] text-[#FFFFFF] text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
