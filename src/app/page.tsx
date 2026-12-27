import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { IntegrationsSecuritySection } from "@/components/IntegrationsSecuritySection";
import { McpShowcaseSection } from "@/components/McpShowcaseSection";
import { MetricsRow } from "@/components/MetricsRow";
import { Navbar } from "@/components/Navbar";
import { NewsletterSection } from "@/components/NewsletterSection";
import { PricingSection } from "@/components/PricingSection";
import { ProductsSection } from "@/components/ProductsSection";
import { RealitySection } from "@/components/RealitySection";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function HomePage() {
  return (
    <>
      <ScrollProgressBar />
      <Navbar />
      <HeroSection />
      <main className="bg-[#F6F8FC] text-[#091834]">
        <ScrollReveal>
          <MetricsRow />
        </ScrollReveal>
        <ScrollReveal delayMs={40}>
          <RealitySection />
        </ScrollReveal>
        <ScrollReveal delayMs={40}>
          <ProductsSection />
        </ScrollReveal>
        <ScrollReveal delayMs={40}>
          <McpShowcaseSection />
        </ScrollReveal>
        <ScrollReveal delayMs={40}>
          <IntegrationsSecuritySection />
        </ScrollReveal>
        <ScrollReveal delayMs={40}>
          <PricingSection />
        </ScrollReveal>
        <ScrollReveal delayMs={40}>
          <FaqSection />
        </ScrollReveal>
        <ScrollReveal delayMs={40}>
          <NewsletterSection />
        </ScrollReveal>
      </main>
      <ScrollReveal>
        <Footer />
      </ScrollReveal>
    </>
  );
}
