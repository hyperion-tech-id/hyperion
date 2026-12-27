import type { Metadata } from "next";
import { AuthCard } from "@/components/AuthCard";

export const metadata: Metadata = {
  title: "Masuk · HYPERION",
};

export default function MasukPage() {
  return <AuthCard mode="login" />;
}
