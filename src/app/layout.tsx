import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, EB_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-eb-garamond",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "HYPERION · PT Hiperion Artha Kapital",
  description:
    "Classical clarity meets modern precision, uniting marketplace analytics, margin truth, and enduring luxury holdings.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${cinzel.variable} ${cormorant.variable} ${ebGaramond.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="antialiased selection:bg-[#7399C6]/30 selection:text-[#091834]">
        {children}
      </body>
    </html>
  );
}
