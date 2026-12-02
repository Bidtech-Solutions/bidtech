"use client";

import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Zap } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Magnet, SplitText, TiltedCard } from "@/components/react-bits";
import { useLanguage } from "@/lib/i18n";

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

type FloatingCardProps = {
  icon: ReactNode;
  iconBgClass: string;
  title: string;
  description: string;
};

function HeroFloatingCard({
  icon,
  iconBgClass,
  title,
  description,
}: FloatingCardProps) {
  return (
    <div className="rounded-[15px] border-[1.5px] border-[#0f172a] bg-white px-4 py-3.5 xl:px-[18px] xl:py-4 text-left shadow-[4px_5px_0_#0f172a] transition-transform duration-200 hover:-translate-y-0.5">
      <div className="flex items-center gap-2.5">
        <span
          className={`flex size-[26px] xl:size-[28px] shrink-0 items-center justify-center rounded-[7px] border-[1.5px] border-[#0f172a] ${iconBgClass}`}
        >
          {icon}
        </span>
        <span className="text-[12.5px] sm:text-[13px] xl:text-[14px] font-bold leading-tight text-[#0f172a]">
          {title}
        </span>
      </div>
      <p className="mt-2 text-[11px] xl:text-[12px] leading-[1.45] text-[#475569]">
        {description}
      </p>
    </div>
  );
}

export function HeroShowcase() {
  const { t, lang } = useLanguage();
  const reduceMotion = useReducedMotion();

  const heroCopy = t.heroShowcase as typeof t.heroShowcase & {
    titlePart1?: string;
    titlePart2?: string;
    titlePartGreen?: string;
    subtitleMain?: string;
    ctaSolutions?: string;
    floatingBadges?: {
      badge1Title: string;
      badge1Sub: string;
      badge2Title: string;
      badge2Sub: string;
    };
  };

  const titlePart1 = heroCopy.titlePart1 || "Tingkatkan Skala";
  const titlePart2 = heroCopy.titlePart2 || "Bisnis Anda dengan";
  const titlePartGreen = heroCopy.titlePartGreen || "Solusi Digital Cerdas";
  const subtitle =
    heroCopy.subtitleMain ||
    "Software house terdepan untuk pengembangan web skala enterprise, aplikasi mobile kustom, dan sistem automasi bisnis berbasis analitik cerdas.";
  const ctaPrimary = heroCopy.ctaSolutions || "Jelajahi Solusi";

  const floatingBadges = heroCopy.floatingBadges || {
    badge1Title: "High-Performance Arch",
    badge1Sub: "Arsitektur modern Next.js & Cloud-Native berkecepatan tinggi.",
    badge2Title: "Terima Beres & Tinggal Pakai",
    badge2Sub: "Tanpa repot urus teknis & server—sistem langsung siap dipakai tim Anda.",
  };

  const heroHighlightBoxClass =
    "hero-highlight-badge inline-flex items-center justify-center rounded-[10px] border-2 border-[#0f172a] bg-[#45a02e] px-3 sm:px-4 pt-0.5 pb-1.5 text-[0.9em] leading-none text-white shadow-[3px_3px_0_#0f172a] sm:shadow-[4px_4px_0_#0f172a] align-middle ml-1 sm:ml-1.5";

  const idLine1Words = titlePart1.trim().split(/\s+/);
  const idLead = idLine1Words.slice(0, -1).join(" ") || "Tingkatkan";
  const idHighlight = idLine1Words.at(-1) || "Skala";

  const enLine2Words = titlePart2.trim().split(/\s+/);
  const enHighlight = enLine2Words[0] || "Business";
  const enLine2Rest = enLine2Words.slice(1).join(" ") || "Forward With";

  const headlineSegments =
    lang === "en"
      ? [
          { text: titlePart1 },
          { text: enHighlight, className: "text-white", boxClassName: heroHighlightBoxClass },
          { text: enLine2Rest, newLine: true },
          { text: titlePartGreen, className: "text-[#45a02e]", newLine: true },
        ]
      : [
          { text: idLead },
          { text: idHighlight, className: "text-white", boxClassName: heroHighlightBoxClass },
          { text: titlePart2, newLine: true },
          { text: titlePartGreen, className: "text-[#45a02e]", newLine: true },
        ];

  return (
    <div className="relative w-full">
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.03fr_0.97fr] items-center gap-8 sm:gap-10 lg:gap-8 xl:gap-10">
        {/* KOLOM KIRI: Headline 3 Baris (Humanist Bold + Green Neo-Brutalism Highlight Box), Subtitle & CTA */}
        <div className="flex flex-col justify-center items-center lg:items-start text-center lg:text-left max-w-[620px] mx-auto lg:mx-0 w-full">
          <SplitText
            as="h1"
            animateOn="load"
            className={`font-[family-name:var(--font-inter),sans-serif] ${
              lang === "en"
                ? "text-[clamp(1.75rem,7.2vw,2.85rem)] lg:text-[48px] xl:text-[54px] 2xl:text-[60px]"
                : "text-[clamp(1.85rem,7.8vw,3rem)] lg:text-[50px] xl:text-[56px] 2xl:text-[62px]"
            } [@media(max-height:800px)]:lg:text-[48px] font-bold tracking-[-0.025em] text-[#0f172a] leading-[1.22] text-center lg:text-left`}
            lineClassName="whitespace-nowrap lg:whitespace-normal [&:first-child]:mb-1.5 sm:[&:first-child]:mb-2"
            segments={headlineSegments}
          />

          <p
            className="hero-fade-up mt-4 sm:mt-5 xl:mt-6 text-[14.5px] sm:text-base lg:text-[17px] xl:text-[18px] [@media(max-height:800px)]:lg:text-[16px] text-[#475569] leading-[1.65] max-w-[560px] text-center lg:text-left"
            style={{ animationDelay: "0.25s" }}
          >
            {subtitle}
          </p>

          <div
            className="hero-fade-up mt-6 sm:mt-8 xl:mt-9 [@media(max-height:800px)]:lg:mt-6 flex items-center justify-center lg:justify-start w-full"
            style={{ animationDelay: "0.38s" }}
          >
            <Magnet padding={28} magnetStrength={4} className="w-full sm:w-auto">
              <Link
                href={`/${lang}/solusi`}
                className="neo-btn inline-flex w-full sm:w-auto items-center justify-center rounded-[14px] bg-[#45a02e] hover:bg-[#3c8e27] px-9 py-4 text-[15px] xl:text-[16px] font-bold text-white cursor-pointer"
              >
                {ctaPrimary}
              </Link>
            </Magnet>
          </div>
        </div>

        {/* KOLOM KANAN: Komposisi Hero Berlapis Terpisah (Skala Besar Proporsional 1 Layar) */}
        <div className="relative mx-auto lg:ml-auto lg:mr-0 w-full max-w-[620px] xl:max-w-[660px]">
          <div className="relative w-full sm:min-h-[470px] lg:min-h-[500px] xl:min-h-[560px] [@media(max-height:800px)]:lg:min-h-[456px] flex items-center justify-end">
            {/* Layer 1 & 2: Kartu Gradasi Hijau Terpisah + Model Cutout Transparan */}
            <div className="relative mx-auto sm:ml-auto sm:mr-0 w-full max-w-[440px] sm:w-[84%] sm:max-w-[490px] lg:max-w-[500px] xl:max-w-[556px] 2xl:max-w-[584px] [@media(max-height:800px)]:lg:max-w-[460px]">
              <TiltedCard
                maxAngle={5}
                scaleOnHover={1.01}
                perspective={1100}
                className="relative w-full aspect-[492/478]"
              >
                {/* Layer 1: Background Kartu Hijau Deco (Lossless HD WebP, terpisah dari model) */}
                <motion.div
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.65, ease: HERO_EASE }}
                  className="absolute inset-0 z-10"
                >
                  <Image
                    src="/images/hd/brand/hero-card-bg.webp"
                    alt=""
                    fill
                    priority
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 490px, 584px"
                    className="object-contain select-none pointer-events-none"
                  />
                </motion.div>

                {/* Layer 2: Cutout Model Transparan (tengah di mobile, kanan di sm+) */}
                <div className="pointer-events-none absolute top-[2px] left-[2px] right-[1.45%] bottom-[1.9%] z-20 overflow-hidden rounded-[24px]">
                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.72, delay: 0.14, ease: HERO_EASE }}
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[94%] w-[78%] sm:left-auto sm:translate-x-0 sm:right-[1%] sm:h-[95%] sm:w-[74%]"
                  >
                    <Image
                      src="/images/hd/brand/hero-model.webp"
                      alt="BidTech Solusi Digital"
                      fill
                      priority
                      fetchPriority="high"
                      sizes="(max-width: 640px) 76vw, (max-width: 1024px) 365px, 430px"
                      className="object-contain object-bottom select-none pointer-events-none"
                    />
                  </motion.div>
                </div>

                {/* Mobile (< 640px): 2 Mini Badges (ikon + judul ringkas) di dalam kartu hijau */}
                <div className="sm:hidden pointer-events-none absolute top-3 left-3 z-30">
                  <div className="inline-flex items-center gap-1.5 rounded-[10px] border-[1.5px] border-[#0f172a] bg-white/95 px-2.5 py-1.5 shadow-[2px_3px_0_#0f172a]">
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-[5px] border border-[#0f172a] bg-[#a3e635]">
                      <Zap className="size-3 text-[#0f172a] stroke-[2.5]" aria-hidden="true" />
                    </span>
                    <span className="text-[10.5px] font-bold leading-none text-[#0f172a] whitespace-nowrap">
                      {floatingBadges.badge1Title}
                    </span>
                  </div>
                </div>

                <div className="sm:hidden pointer-events-none absolute bottom-3.5 right-3.5 z-30">
                  <div className="inline-flex items-center gap-1.5 rounded-[10px] border-[1.5px] border-[#0f172a] bg-white/95 px-2.5 py-1.5 shadow-[2px_3px_0_#0f172a]">
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-[5px] border border-[#0f172a] bg-[#45a02e]">
                      <Check className="size-3 text-white stroke-[2.8]" aria-hidden="true" />
                    </span>
                    <span className="text-[10.5px] font-bold leading-none text-[#0f172a] whitespace-nowrap">
                      {floatingBadges.badge2Title}
                    </span>
                  </div>
                </div>
              </TiltedCard>
            </div>

            {/* Layer 3: Tilted Floating Card 1 (-4.5deg, kiri tengah-atas) — Desktop & Tablet */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: -22, y: 10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: HERO_EASE }}
              className="hidden sm:block absolute left-0 top-[28%] z-30 w-[224px] lg:w-[236px] xl:w-[254px] [@media(max-height:800px)]:lg:w-[224px]"
            >
              <div className="-rotate-[4.5deg]">
                <div
                  className="hero-float"
                  style={{ "--float-y": "-6px", animationDuration: "4.2s" } as CSSProperties}
                >
                  <HeroFloatingCard
                    icon={<Zap className="size-3.5 text-[#0f172a] stroke-[2.5]" aria-hidden="true" />}
                    iconBgClass="bg-[#a3e635]"
                    title={floatingBadges.badge1Title}
                    description={floatingBadges.badge1Sub}
                  />
                </div>
              </div>
            </motion.div>

            {/* Layer 4: Tilted Floating Card 2 (+3.5deg, kiri bawah) — Desktop & Tablet */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: -18, y: 14 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.6, delay: 0.44, ease: HERO_EASE }}
              className="hidden sm:block absolute left-[2.5%] bottom-[13%] z-30 w-[224px] lg:w-[236px] xl:w-[254px] [@media(max-height:800px)]:lg:w-[224px]"
            >
              <div className="rotate-[3.5deg]">
                <div
                  className="hero-float"
                  style={
                    {
                      "--float-y": "6px",
                      animationDuration: "4.8s",
                      animationDelay: "0.7s",
                    } as CSSProperties
                  }
                >
                  <HeroFloatingCard
                    icon={<Check className="size-3.5 text-white stroke-[2.8]" aria-hidden="true" />}
                    iconBgClass="bg-[#45a02e]"
                    title={floatingBadges.badge2Title}
                    description={floatingBadges.badge2Sub}
                  />
                </div>
              </div>
            </motion.div>

            {/* Layer 5: Ornamen Panah Putus-Putus Vektor (Pojok Kiri Bawah Kartu) */}
            <motion.div
              aria-hidden="true"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.55, ease: HERO_EASE }}
              className="pointer-events-none select-none hidden sm:block absolute left-[2.5%] bottom-[0.5%] z-10 w-[86px] xl:w-[96px]"
            >
              <Image
                src="/images/hd/icons/hero-doodle-arrow.svg"
                alt=""
                width={96}
                height={22}
                className="h-auto w-full"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
