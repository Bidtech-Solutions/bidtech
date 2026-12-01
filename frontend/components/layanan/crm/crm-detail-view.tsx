"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  GitBranch,
  Target,
  Users,
} from "lucide-react";

import { Reveal } from "@/components/animations/reveal";
import { SolutionCard } from "@/components/home/components/solution-card";
import { OperationalCtaSection } from "@/components/home/sections/operational-cta-section";
import { SplitText } from "@/components/react-bits/split-text";
import {
  CRM_BENEFITS_DATA,
  CRM_DETAIL_COPY,
  CRM_ESSENTIAL_CARDS,
  CRM_FEATURED_PROJECT_IDS,
  CRM_FUNCTIONS_DATA,
  type CrmFunctionIconKey,
} from "@/lib/data/crm-detail";
import { FEATURED_SOLUTIONS_DATA } from "@/lib/data/featured-solutions";
import { useLanguage, type Lang } from "@/lib/i18n";

const FUNCTION_ICONS: Record<CrmFunctionIconKey, typeof Users> = {
  customer: Users,
  pipeline: GitBranch,
  lead: Target,
  analytics: BarChart3,
};

interface CrmDetailViewProps {
  initialLang: Lang;
}

export function CrmDetailView({ initialLang }: CrmDetailViewProps) {
  const { lang: contextLang } = useLanguage();
  const lang = contextLang || initialLang;
  const isEn = lang === "en";
  const copy = CRM_DETAIL_COPY[lang];

  const [activeFnIdx, setActiveFnIdx] = useState(0);

  const featuredCrmProjects = CRM_FEATURED_PROJECT_IDS.map((id) =>
    FEATURED_SOLUTIONS_DATA.find((item) => item.id === id)
  ).filter((item): item is (typeof FEATURED_SOLUTIONS_DATA)[number] => Boolean(item));

  const scrollToCta = () => {
    const target = document.getElementById("cta-operational");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const handlePrevFn = () => {
    setActiveFnIdx((prev) => (prev - 1 + CRM_FUNCTIONS_DATA.length) % CRM_FUNCTIONS_DATA.length);
  };

  const handleNextFn = () => {
    setActiveFnIdx((prev) => (prev + 1) % CRM_FUNCTIONS_DATA.length);
  };

  return (
    <main className="relative overflow-x-clip bg-white">
      {/* ====================================================================
          SECTION 1: HERO CRM
      ==================================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#f3fbf1] via-white to-[#e6f6e2] pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#45a02e]/12 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-[#a3e635]/15 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy & CTA */}
            <div className="lg:col-span-6 text-left">
              <Reveal y={18}>
                <h1 className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-[-0.03em] text-[#0f172a] leading-[1.15]">
                  {copy.hero.titleLead}{" "}
                  <span className="text-[#45a02e]">{copy.hero.titleHighlight}</span>
                  {copy.hero.titleEnd ? ` ${copy.hero.titleEnd}` : ""}
                </h1>
              </Reveal>

              <Reveal y={18} delay={80}>
                <p className="mt-5 max-w-xl text-sm sm:text-base text-slate-600 leading-relaxed">
                  {copy.hero.description}
                </p>
              </Reveal>

              <Reveal y={18} delay={150}>
                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={scrollToCta}
                    className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-[#49ad00] hover:bg-[#3f9800] active:translate-y-0.5 px-6 py-3.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(73,173,0,0.28)] hover:shadow-[0_10px_24px_rgba(73,173,0,0.36)] transition-all duration-200 cursor-pointer"
                  >
                    <span>{copy.hero.cta}</span>
                    <ArrowDown className="size-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                  </button>
                </div>
              </Reveal>
            </div>

            {/* Right HD CRM Illustration */}
            <div className="lg:col-span-6 relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-4 bottom-8 h-24 w-44 rounded-full bg-[#bbf7d0]/60 blur-xl"
              />
              <Reveal y={22} delay={100}>
                <div className="relative mx-auto flex items-center justify-center">
                  <Image
                    src="/images/services/crm-hd.webp"
                    alt={copy.hero.imageAlt}
                    width={560}
                    height={560}
                    priority
                    className="relative z-10 h-auto w-[280px] sm:w-[360px] lg:w-[410px] object-contain drop-shadow-[0_18px_36px_rgba(20,83,45,0.13)] select-none"
                  />
                </div>
              </Reveal>
            </div>
          </div>

          {/* Bottom Decorative Pill Indicators */}
          <div
            aria-hidden="true"
            className="mt-10 sm:mt-12 flex items-center justify-center gap-2"
          >
            <span className="h-1.5 w-6 rounded-full bg-[#45a02e]" />
            <span className="h-1.5 w-6 rounded-full bg-[#f59e0b]" />
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 2: APA ITU CRM & MENGAPA ESENSIAL? (3 NEO-BRUTALISM CARDS)
      ==================================================================== */}
      <section className="relative bg-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-14">
            <SplitText
              as="h2"
              className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-[-0.025em] text-slate-900 leading-tight"
              segments={[
                { text: copy.essential.titleLead },
                {
                  text: copy.essential.titleHighlight,
                  className:
                    "bg-gradient-to-r from-[#45a02e] via-[#5fc94a] to-[#22c55e] bg-clip-text text-transparent",
                },
                { text: copy.essential.titleEnd },
              ]}
            />
            <Reveal y={12} delay={80}>
              <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {copy.essential.subtitle}
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3">
            {CRM_ESSENTIAL_CARDS.map((card, idx) => (
              <Reveal key={card.id} y={16} delay={idx * 70} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border-2 border-[#0f172a] bg-white p-6 sm:p-7 text-left shadow-[4px_5px_0px_#0f172a] transition-[transform,box-shadow] duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_7px_0px_#14532d]">
                  <h3 className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-base sm:text-lg font-extrabold tracking-tight text-[#0f172a] leading-snug">
                    {isEn ? card.titleEn : card.title}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {isEn ? card.descriptionEn : card.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 3: FUNGSI UTAMA CRM (DARK-GREEN INTERACTIVE CAROUSEL BAND)
      ==================================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2d7f18] via-[#348f1c] to-[#1e5f10] py-14 sm:py-20 lg:py-24 text-white">
        {/* Subtle Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#a3e635]/15 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Header Row with Controls */}
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-10 sm:mb-12">
            <div className="max-w-2xl text-left">
              <Reveal y={14}>
                <h2 className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-[-0.025em] text-white leading-tight">
                  {copy.functions.title}
                </h2>
              </Reveal>
              <Reveal y={14} delay={70}>
                <p className="mt-3 text-sm sm:text-[15px] text-emerald-50/85 leading-relaxed">
                  {copy.functions.subtitle}
                </p>
              </Reveal>
            </div>

            {/* Progress Dots + Arrow Controls */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="flex items-center gap-1.5 mr-1">
                {CRM_FUNCTIONS_DATA.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveFnIdx(idx)}
                    aria-label={item.title}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeFnIdx
                        ? "w-7 bg-[#a3e635]"
                        : "w-2 bg-white/30 hover:bg-white/55"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={handlePrevFn}
                aria-label={isEn ? "Previous function" : "Fungsi sebelumnya"}
                className="flex size-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white hover:bg-white/20 active:scale-95 transition cursor-pointer"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={handleNextFn}
                aria-label={isEn ? "Next function" : "Fungsi berikutnya"}
                className="flex size-10 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white hover:bg-white hover:text-[#1e5f10] active:scale-95 transition cursor-pointer"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>

          {/* 4 Interactive Feature Cards (Active = Crisp White, Others = Glass Green) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {CRM_FUNCTIONS_DATA.map((fn, idx) => {
              const Icon = FUNCTION_ICONS[fn.icon];
              const isActive = idx === activeFnIdx;
              const highlights = isEn ? fn.highlightsEn : fn.highlights;

              return (
                <article
                  key={fn.id}
                  onClick={() => setActiveFnIdx(idx)}
                  className={`group relative flex flex-col justify-between rounded-2xl p-6 text-left transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-white text-slate-900 shadow-[0_20px_40px_rgba(10,35,8,0.28)] ring-2 ring-[#a3e635] -translate-y-1"
                      : "bg-white/10 text-white border border-white/20 backdrop-blur-xs hover:bg-white/16"
                  }`}
                >
                  <div>
                    {/* Top Row: Icon Badge + Step Number */}
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex size-11 items-center justify-center rounded-xl transition-colors ${
                          isActive
                            ? "bg-[#ecfccb] text-[#2d7f18]"
                            : "bg-white/15 text-[#d9f99d]"
                        }`}
                      >
                        <Icon className="size-5" />
                      </div>
                      <span
                        className={`text-xs font-bold tracking-wider ${
                          isActive ? "text-[#45a02e]" : "text-white/50"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </div>

                    <h3
                      className={`mt-5 font-[family-name:var(--font-plus-jakarta),sans-serif] text-lg font-bold tracking-tight ${
                        isActive ? "text-slate-900" : "text-white"
                      }`}
                    >
                      {fn.title}
                    </h3>

                    <p
                      className={`mt-2.5 text-xs sm:text-[13px] leading-relaxed ${
                        isActive ? "text-slate-600" : "text-emerald-50/80"
                      }`}
                    >
                      {isEn ? fn.descriptionEn : fn.description}
                    </p>

                    {/* Micro Highlights */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {highlights.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                            isActive
                              ? "bg-emerald-50 text-emerald-800 border border-emerald-200/70"
                              : "bg-white/10 text-emerald-50 border border-white/15"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer Action */}
                  <div
                    className={`mt-6 pt-4 border-t flex items-center justify-between text-xs font-bold ${
                      isActive
                        ? "border-slate-100 text-[#45a02e]"
                        : "border-white/15 text-[#d9f99d]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        scrollToCta();
                      }}
                      className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
                    >
                      <span>{copy.functions.detailLink}</span>
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 4: MANFAAT NYATA CRM (3 ZIG-ZAG ROWS WITH REAL OFFICE PHOTOS)
      ==================================================================== */}
      <section className="relative bg-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12 sm:mb-16">
            <SplitText
              as="h2"
              className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-[-0.025em] text-slate-900 leading-tight"
              segments={[
                { text: copy.benefits.titleLead },
                {
                  text: copy.benefits.titleHighlight,
                  className:
                    "bg-gradient-to-r from-[#45a02e] via-[#5fc94a] to-[#22c55e] bg-clip-text text-transparent",
                },
              ]}
            />
            <Reveal y={12} delay={80}>
              <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {copy.benefits.subtitle}
              </p>
            </Reveal>
          </div>

          <div className="space-y-12 sm:space-y-16 lg:space-y-20">
            {CRM_BENEFITS_DATA.map((benefit, idx) => {
              const isImageRight = benefit.imagePosition === "right";
              return (
                <div
                  key={benefit.id}
                  className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
                >
                  {/* Photo Column */}
                  <Reveal
                    y={20}
                    delay={idx * 60}
                    className={`lg:col-span-6 ${isImageRight ? "lg:order-2" : "lg:order-1"}`}
                  >
                    <div className="relative rounded-[24px] border border-slate-200/90 bg-white p-2.5 sm:p-3 shadow-[0_18px_45px_rgba(15,23,42,0.08)]">
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-slate-100">
                        <Image
                          src={benefit.imageSrc}
                          alt={isEn ? benefit.imageAltEn : benefit.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 560px"
                          loading="lazy"
                          decoding="async"
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </Reveal>

                  {/* Text Column */}
                  <Reveal
                    y={18}
                    delay={idx * 60 + 80}
                    className={`lg:col-span-6 text-left ${isImageRight ? "lg:order-1" : "lg:order-2"}`}
                  >
                    <h3 className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-xl sm:text-2xl lg:text-[26px] font-bold tracking-[-0.02em] text-slate-900 leading-snug">
                      {isEn ? benefit.titleEn : benefit.title}
                    </h3>
                    <p className="mt-3.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-lg">
                      {isEn ? benefit.descriptionEn : benefit.description}
                    </p>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 5: PORTOFOLIO SISTEM CRM
      ==================================================================== */}
      <section className="relative overflow-hidden bg-white pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pb-24">
        {/* Subtle Contour Wave Separator */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 120"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-0 w-full h-24 opacity-60"
        >
          <path
            d="M -40 84 C 340 20, 740 112, 1140 44 C 1300 18, 1400 32, 1480 24"
            stroke="#bbf7d0"
            strokeWidth="1.5"
          />
          <path
            d="M -40 102 C 360 44, 760 124, 1160 62 C 1310 38, 1400 50, 1480 42"
            stroke="#dcfce7"
            strokeWidth="1.2"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-6">
          <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-14">
            <SplitText
              as="h2"
              className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-[-0.025em] text-slate-900 leading-tight"
              segments={[
                { text: copy.cases.titleLead },
                {
                  text: copy.cases.titleHighlight,
                  className:
                    "bg-gradient-to-r from-[#45a02e] via-[#5fc94a] to-[#22c55e] bg-clip-text text-transparent",
                },
                { text: copy.cases.titleEnd },
              ]}
            />
            <Reveal y={12} delay={80}>
              <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {copy.cases.subtitle}
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredCrmProjects.map((solution, idx) => (
              <Reveal key={solution.id} y={18} delay={idx * 70} className="h-full">
                <SolutionCard item={solution} isEn={isEn} />
              </Reveal>
            ))}
          </div>

          <Reveal y={14} delay={160}>
            <div className="mt-10 sm:mt-12 flex justify-center">
              <Link
                href={`/${lang}/solusi`}
                className="group inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-xs sm:text-sm font-bold text-slate-800 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#45a02e] hover:text-[#45a02e] hover:shadow-md"
              >
                <span>{copy.cases.viewAllCta}</span>
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ====================================================================
          SECTION 6: OPERATIONAL CTA (NEO-BRUTALISM + PAPER AIRPLANE)
      ==================================================================== */}
      <OperationalCtaSection
        customWaMessage={CRM_DETAIL_COPY.id.waMessage}
        customWaMessageEn={CRM_DETAIL_COPY.en.waMessage}
      />
    </main>
  );
}
