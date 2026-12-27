import type { Metadata } from "next";
import { DashboardHome } from "@/components/DashboardHome";

export const metadata: Metadata = {
  title: "Beranda · HYPERION",
};

export default function BerandaPage() {
  return <DashboardHome />;
}
