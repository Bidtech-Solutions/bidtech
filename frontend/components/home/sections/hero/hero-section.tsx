"use client";

import { LogoLoop, type LogoLoopItem } from "@/components/react-bits";
import { useLanguage } from "@/lib/i18n";
import { HeroBlueprintOrnaments } from "./hero-blueprint-ornaments";
import { HeroBrandStrip } from "./hero-brand-strip";
import { HeroShowcase } from "./hero-showcase";

const HERO_PARTNER_LOGOS: LogoLoopItem[] = [
  {
    src: "/images/hd/partners/partner-01-kadin-batam.webp",
    alt: "Kadin Batam",
    width: 140,
    height: 60,
  },
  {
    src: "/images/hd/partners/partner-02-batamnow.webp",
    alt: "Koran Digital BatamNow",
    width: 210,
    height: 56,
  },
  {
    src: "/images/hd/partners/partner-03-appeknas.webp",
    alt: "APPEKNAS",
    width: 140,
    height: 60,
  },
  {
    src: "/images/hd/partners/partner-04-apindo.webp",
    alt: "APINDO - Asosiasi Pengusaha Indonesia",
    width: 190,
    height: 60,
  },
];

export function HeroSection() {
  const { t, lang } = useLanguage();
  const partnerCaption =
    (t.heroShowcase as typeof t.heroShowcase & { partnerCaption?: string }).partnerCaption ??
    "Dipercaya pelaku usaha & asosiasi strategis di Indonesia";

  return (
    <section
      className="landing-panel relative overflow-hidden bg-white text-slate-950 pb-0"
      id="hero"
    >
      {/* Wrapper 1 Layar Penuh (Opsi A): Hero Stage + Partner Strip mengisi tepat 100svh di bawah Sticky Header */}
      <div className="flex min-h-[calc(100svh-64px)] sm:min-h-[calc(100svh-68px)] flex-col">
        {/* Clean Neo-Brutalism Hero Stage dengan Ornamen SVG Responsif (tanpa garis pembatas bawah) */}
        <div className="relative flex flex-1 items-center overflow-hidden bg-white neo-blueprint-bg py-8 sm:py-10 lg:py-8 xl:py-10 [@media(max-height:800px)]:lg:py-5">
          {/* Layer 0: Ornamen Sudut & Sisi Blueprint Hero sebagai SVG Responsif */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-b from-transparent to-white"
          />
          <HeroBlueprintOrnaments />

          {/* Centered Hero Showcase Container (lega untuk skala besar, tetap aman dari ornamen SVG tepi) */}
          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 md:px-16 lg:px-20 xl:px-24 min-[1440px]:px-[108px]">
            <HeroShowcase key={lang} />
          </div>
        </div>

        {/* Bottom Hero Partner & Community Logo Loop Bar (menempel rapi di bawah layar pertama) */}
        <div className="relative z-20 shrink-0 border-b border-slate-200/80 bg-white py-4 sm:py-5 xl:py-5.5 [@media(max-height:800px)]:lg:py-3.5">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="mb-3 text-center text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
              {partnerCaption}
            </p>
            <LogoLoop logos={HERO_PARTNER_LOGOS} speedSeconds={24} />
          </div>
        </div>
      </div>

      {/* Bottom Hero Brand Credibility Strip (Sejak 2021 • 5+ Tahun — muncul saat mulai scroll) */}
      <HeroBrandStrip />
    </section>
  );
}
