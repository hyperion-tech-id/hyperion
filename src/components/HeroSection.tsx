import { HyperionMark } from "./HyperionMark";
import { OceanShader } from "./OceanShader";
import { StarfieldCanvas } from "./StarfieldCanvas";

export function HeroSection() {
  return (
    <section
      className="relative abyssal-hero min-h-[100svh] flex flex-col justify-center overflow-hidden pt-20 pb-8"
      id="intelligence"
    >
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <OceanShader />
        <div
          className="absolute inset-0 w-full h-full opacity-95"
          style={{
            maskImage:
              "linear-gradient(to bottom, black 0%, black 44%, transparent 62%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, black 44%, transparent 62%)",
          }}
        >
          <StarfieldCanvas className="w-full h-full" />
        </div>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 56% 42% at 50% 45%, rgba(5, 18, 46, 0.32) 0%, rgba(5, 18, 46, 0.08) 58%, transparent 100%)",
          }}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center px-6 py-6 md:py-10">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <div className="w-12 h-12 md:w-14 md:h-14 xl:w-20 xl:h-20 mb-4 xl:mb-6 flex items-center justify-center">
            <HyperionMark
              style={{ filter: "drop-shadow(0 0 14px rgba(255, 255, 255, 0.45))" }}
            />
          </div>

          <h1
            className="font-headline text-[30px] leading-[36px] md:text-[38px] md:leading-[44px] xl:text-[52px] xl:leading-[60px] tracking-[0.02em] text-[#FFFFFF] font-medium mb-3 xl:mb-5 max-w-2xl xl:max-w-3xl"
            style={{ textShadow: "0 4px 26px rgba(4, 16, 44, 0.55)" }}
          >
            <span className="font-cormorant italic font-semibold text-[#E8F1FF]">
              Sovereign intelligence
            </span>{" "}
            for every{" "}
            <span className="font-cormorant italic font-semibold text-[#E8F1FF]">
              venture &amp; channel
            </span>
          </h1>

          <p
            className="text-xs md:text-[13px] xl:text-[15px] text-[rgba(232,241,255,0.88)] max-w-lg xl:max-w-2xl leading-relaxed"
            style={{ textShadow: "0 2px 16px rgba(4, 16, 44, 0.65)" }}
          >
            Menghubungkan data marketplace ke AI melalui MCP, membangun sistem
            web privat sesuai alur bisnis, dan menjaga kejelasan margin dalam
            satu tempat.
          </p>
        </div>
      </div>
    </section>
  );
}
