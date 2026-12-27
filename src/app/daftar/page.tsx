import type { Metadata } from "next";
import { AuthCard } from "@/components/AuthCard";

export const metadata: Metadata = {
  title: "Daftar · HYPERION",
};

export default function DaftarPage() {
  return <AuthCard mode="register" />;
}
