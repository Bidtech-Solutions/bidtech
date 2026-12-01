"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Boxes,
  Calculator,
  CheckCircle2,
  ClipboardList,
  FolderKanban,
  ShoppingCart,
  Users,
} from "lucide-react";

import { Reveal } from "@/components/animations/reveal";
import { SolutionCard } from "@/components/home/components/solution-card";
import { OperationalCtaSection } from "@/components/home/sections/operational-cta-section";
import { SplitText } from "@/components/react-bits/split-text";
import {
  ERP_DETAIL_COPY,
  ERP_FEATURED_PROJECT_IDS,
  ERP_MODULES_DATA,
  type ErpModuleIconKey,
} from "@/lib/data/erp-detail";
import { FEATURED_SOLUTIONS_DATA } from "@/lib/data/featured-solutions";
import { useLanguage, type Lang } from "@/lib/i18n";

const MODULE_ICONS: Record<ErpModuleIconKey, typeof Boxes> = {
  inventory: Boxes,
  finance: Calculator,
  purchasing: ClipboardList,
  sales: ShoppingCart,
  hrm: Users,
  project: FolderKanban,
};

interface ErpDetailViewProps {
  initialLang: Lang;
}

export function ErpDetailView({ initialLang }: ErpDetailViewProps) {
  const { lang: contextLang } = useLanguage();
  const lang = contextLang || initialLang;
  const isEn = lang === "en";
  const copy = ERP_DETAIL_COPY[lang];

  const featuredErpProjects = ERP_FEATURED_PROJECT_IDS.map((id) =>
    FEATURED_SOLUTIONS_DATA.find((item) => item.id === id)
  ).filter((item): item is (typeof FEATURED_SOLUTIONS_DATA)[number] => Boolean(item));

  const scrollToCta = () => {
    const target = document.getElementById("cta-operational");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <main className="relative overflow-x-clip bg-white">
      {/* ====================================================================
          SECTION 1: HERO ERP
      ==================================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#f3fbf1] via-white to-[#e6f6e2] pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        {/* Ambient Soft Green Blobs */}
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
                  <span className="text-[#45a02e]">{copy.hero.highlight}</span>{" "}
                  {copy.hero.titleRest}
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

            {/* Right 3D ERP Illustration */}
            <div className="lg:col-span-6 relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-4 bottom-8 h-24 w-44 rounded-full bg-[#bbf7d0]/60 blur-xl"
              />
              <Reveal y={22} delay={100}>
                <div className="relative mx-auto flex items-center justify-center">
                  <Image
                    src="/images/services/erp-hd.webp"
                    alt={copy.hero.imageAlt}
                    width={640}
                    height={560}
                    priority
                    className="relative z-10 h-auto w-[300px] sm:w-[390px] lg:w-[460px] object-contain drop-shadow-[0_18px_36px_rgba(20,83,45,0.12)] select-none"
                  />
                </div>
              </Reveal>
            </div>
          </div>

          {/* Subtle Bottom Decorative Indicator Pills (matching mockup) */}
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
          SECTION 2: APA ITU ERP & BAGAIMANA CARA KERJANYA?
      ==================================================================== */}
      <section className="relative bg-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Centered Section Header */}
          <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-14">
            <SplitText
              as="h2"
              className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-[-0.025em] text-slate-900 leading-tight"
              segments={[
                { text: copy.about.titleLead },
                {
                  text: copy.about.titleHighlight,
                  className:
                    "bg-gradient-to-r from-[#45a02e] via-[#5fc94a] to-[#22c55e] bg-clip-text text-transparent",
                },
                { text: copy.about.titleEnd },
              ]}
            />
            <Reveal y={12} delay={80}>
              <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {copy.about.subtitle}
              </p>
            </Reveal>
          </div>

          {/* 2-Column Split: Left Explanation + Right BidTech Office Photo */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy & Key Benefits */}
            <Reveal y={18} className="lg:col-span-6 text-left">
              <h3 className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-xl sm:text-2xl font-bold tracking-[-0.02em] text-slate-900 leading-snug">
                {copy.about.heading}
              </h3>

              <p className="mt-4 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {copy.about.paragraph1}
              </p>
              <p className="mt-3.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {copy.about.paragraph2}
              </p>

              <div className="mt-6 pt-1">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#45a02e]">
                  {copy.about.benefitsEyebrow}
                </p>
                <ul className="mt-3.5 space-y-3">
                  {copy.about.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#45a02e]" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Right Framed HD Office Photo with BIDTECH Logo */}
            <Reveal y={20} delay={100} className="lg:col-span-6">
              <div className="relative rounded-[24px] border border-slate-200/90 bg-white p-2.5 sm:p-3 shadow-[0_18px_45px_rgba(15,23,42,0.09)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-slate-100">
                  <Image
                    src="/images/services/erp-office-team.webp"
                    alt={copy.about.officeImageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 600px"
                    loading="lazy"
                    decoding="async"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 3: JENIS-JENIS APLIKASI & MODUL ERP BIDTECH (6 MODUL)
      ==================================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#edf9ea] via-[#f3fbf1] to-[#edf9ea] py-14 sm:py-20 lg:py-24">
        {/* Subtle Contour Wave Lines */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 240"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-8 w-full h-44 opacity-50"
        >
          <path
            d="M -40 140 C 320 60, 680 210, 1080 120 C 1260 80, 1380 110, 1480 95"
            stroke="#86efac"
            strokeWidth="1.4"
          />
          <path
            d="M -40 175 C 340 105, 700 230, 1120 145 C 1290 110, 1400 135, 1480 125"
            stroke="#bbf7d0"
            strokeWidth="1.2"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-14">
            <SplitText
              as="h2"
              className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-[-0.025em] text-slate-900 leading-tight"
              segments={[
                { text: copy.modules.titleLead },
                {
                  text: copy.modules.titleHighlight,
                  className:
                    "bg-gradient-to-r from-[#45a02e] via-[#5fc94a] to-[#22c55e] bg-clip-text text-transparent",
                },
                { text: copy.modules.titleEnd },
              ]}
            />
            <Reveal y={12} delay={80}>
              <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {copy.modules.subtitle}
              </p>
            </Reveal>
          </div>

          {/* 2x3 Modules Grid */}
          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:gap-6">
            {ERP_MODULES_DATA.map((mod, idx) => {
              const Icon = MODULE_ICONS[mod.icon];
              return (
                <Reveal key={mod.id} y={16} delay={idx * 45}>
                  <article className="group flex h-full items-start gap-4 sm:gap-5 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-[0_6px_22px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#45a02e]/35 hover:shadow-[0_14px_30px_rgba(69,160,46,0.09)]">
                    <div
                      className={`flex size-12 shrink-0 items-center justify-center rounded-xl border ${mod.iconBgClass} ${mod.iconColorClass} transition-transform duration-300 group-hover:scale-105`}
                    >
                      <Icon className="size-5" />
                    </div>
                    <div className="text-left">
                      <h3 className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-base sm:text-[17px] font-bold tracking-tight text-slate-900 group-hover:text-[#45a02e] transition-colors">
                        {mod.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {isEn ? mod.descriptionEn : mod.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 4: IMPLEMENTASI ERP YANG KAMI KERJAKAN (3 STUDI KASUS)
      ==================================================================== */}
      <section className="relative bg-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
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
            {featuredErpProjects.map((solution, idx) => (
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
          SECTION 5: OPERATIONAL CTA (NEO-BRUTALISM + PAPER AIRPLANE)
      ==================================================================== */}
      <OperationalCtaSection
        customWaMessage={ERP_DETAIL_COPY.id.waMessage}
        customWaMessageEn={ERP_DETAIL_COPY.en.waMessage}
      />
    </main>
  );
}
