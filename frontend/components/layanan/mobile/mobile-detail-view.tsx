"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  BarChart2,
  Bell,
  CheckCircle2,
  Home,
  Package,
  Receipt,
  Smartphone,
  User,
} from "lucide-react";

import { Reveal } from "@/components/animations/reveal";
import { SolutionCard } from "@/components/home/components/solution-card";
import { OperationalCtaSection } from "@/components/home/sections/operational-cta-section";
import { MobileTechLogo } from "@/components/layanan/mobile/tech-stack-logos";
import { SplitText } from "@/components/react-bits/split-text";
import { FEATURED_SOLUTIONS_DATA } from "@/lib/data/featured-solutions";
import {
  MOBILE_BENEFIT_CARDS,
  MOBILE_DETAIL_COPY,
  MOBILE_FEATURED_PROJECT_IDS,
  MOBILE_TECH_STACK,
} from "@/lib/data/mobile-detail";
import { useLanguage, type Lang } from "@/lib/i18n";

function AndroidMark({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.551 0 .9993.4482.9993.9993.0001.5511-.4483.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993 0 .5511-.4482.9997-.9993.9997m11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1521-.5676.416.416 0 00-.5676.1521l-2.0223 3.503C15.5902 8.4116 13.8533 8 12 8s-3.5902.4116-5.1368.9507L4.841 5.4477a.416.416 0 00-.5677-.1521.4157.4157 0 00-.152.5676l1.9972 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3432-4.1021-2.6889-7.5743-6.1185-9.4396" />
    </svg>
  );
}

function AppleMark({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.63-.78 1.06-1.85.94-2.94-1 .04-2.22.67-2.91 1.48-.59.69-1.12 1.8-1 2.89 1.12.09 2.34-.65 2.97-1.43z" />
    </svg>
  );
}

interface MobileDetailViewProps {
  initialLang: Lang;
}

export function MobileDetailView({ initialLang }: MobileDetailViewProps) {
  const { lang: contextLang } = useLanguage();
  const lang = contextLang || initialLang;
  const isEn = lang === "en";
  const copy = MOBILE_DETAIL_COPY[lang];

  const leftCards = MOBILE_BENEFIT_CARDS.filter((c) => c.side === "left");
  const rightCards = MOBILE_BENEFIT_CARDS.filter((c) => c.side === "right");

  const featuredMobileProjects = MOBILE_FEATURED_PROJECT_IDS.map((id) =>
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
          SECTION 1: HERO APLIKASI MOBILE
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
            <div className="lg:col-span-6 text-left">
              <Reveal y={18}>
                <h1 className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.03em] text-[#0f172a] leading-[1.15]">
                  {copy.hero.titleLead}{" "}
                  <span className="text-[#45a02e]">{copy.hero.titleHighlight}</span>{" "}
                  {copy.hero.titleEnd}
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

            <div className="lg:col-span-6 relative flex items-center justify-center">
              <Reveal y={22} delay={100}>
                <Image
                  src="/images/services/android-hd.webp"
                  alt={copy.hero.imageAlt}
                  width={560}
                  height={520}
                  priority
                  className="relative z-10 h-auto w-[290px] sm:w-[370px] lg:w-[430px] object-contain drop-shadow-[0_18px_36px_rgba(20,83,45,0.12)] select-none"
                />
              </Reveal>
            </div>
          </div>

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
          SECTION 2: SMARTPHONE CENTERPIECE + 4 VALUE CARDS
      ==================================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#eefae9] to-[#dcf6d6]/70 py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12 sm:mb-16">
            <SplitText
              as="h2"
              className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-[-0.025em] text-slate-900 leading-tight"
              segments={[
                { text: copy.whyMobile.titleLead },
                {
                  text: copy.whyMobile.titleHighlight,
                  className:
                    "bg-gradient-to-r from-[#45a02e] via-[#5fc94a] to-[#22c55e] bg-clip-text text-transparent",
                },
                { text: copy.whyMobile.titleEnd },
              ]}
            />
            <Reveal y={12} delay={80}>
              <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {copy.whyMobile.subtitle}
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-7">
            {/* Left 2 Benefit Cards */}
            <div className="lg:col-span-4 space-y-5">
              {leftCards.map((card, idx) => (
                <Reveal key={card.id} y={16} delay={idx * 80}>
                  <article className="rounded-2xl border border-emerald-100/90 bg-white/95 p-5 sm:p-6 text-left shadow-[0_12px_30px_rgba(15,23,42,0.06)] backdrop-blur-xs">
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#45a02e]">
                      {isEn ? card.eyebrowEn : card.eyebrow}
                    </span>
                    <h3 className="mt-1.5 font-[family-name:var(--font-plus-jakarta),sans-serif] text-base font-bold text-slate-900 leading-snug">
                      {isEn ? card.titleEn : card.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                      {isEn ? card.descriptionEn : card.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>

            {/* Center Sleek Smartphone Mockup */}
            <Reveal y={22} delay={100} className="lg:col-span-4 flex justify-center">
              <div className="relative w-[264px] sm:w-[278px] rounded-[40px] border-[7px] border-[#0f172a] bg-white p-3.5 shadow-[0_28px_60px_rgba(15,23,42,0.22)]">
                {/* Dynamic Island Notch */}
                <div className="mx-auto mb-3 h-5 w-24 rounded-full bg-[#0f172a]" />

                {/* App Header */}
                <div className="flex items-center justify-between px-1 mb-3">
                  <div className="text-left">
                    <p className="text-[10px] text-slate-400 font-medium">
                      {isEn ? "Welcome back," : "Selamat datang,"}
                    </p>
                    <p className="text-xs font-extrabold text-slate-900">BidTech Mobile</p>
                  </div>
                  <div className="flex size-8 items-center justify-center rounded-full bg-[#f0fdf4] text-[#45a02e]">
                    <Bell className="size-3.5" />
                  </div>
                </div>

                {/* Green KPI Hero Card Inside Phone */}
                <div className="rounded-2xl bg-gradient-to-br from-[#45a02e] via-[#54b838] to-[#2e7d19] p-4 text-white shadow-md">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex size-14 shrink-0 items-center justify-center rounded-full border-4 border-white/30 bg-white/15">
                      <span className="text-sm font-extrabold">80%</span>
                    </div>
                    <div className="text-left flex-1">
                      <p className="text-[10px] uppercase tracking-wider text-emerald-100 font-bold">
                        {isEn ? "Monthly Target" : "Target Bulan Ini"}
                      </p>
                      <p className="mt-0.5 text-sm font-extrabold">Rp 128,4 Jt</p>
                      <p className="text-[10px] text-emerald-100/90">
                        {isEn ? "+24% vs last month" : "+24% dari bulan lalu"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Mini Stats Strip */}
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-left">
                    <p className="text-[9px] text-slate-500">{isEn ? "Active Orders" : "Pesanan Aktif"}</p>
                    <p className="text-xs font-extrabold text-slate-900">142</p>
                  </div>
                  <div className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-left">
                    <p className="text-[9px] text-slate-500">{isEn ? "Customers" : "Pelanggan"}</p>
                    <p className="text-xs font-extrabold text-[#45a02e]">1.280+</p>
                  </div>
                </div>

                {/* 4 Quick Menu Tiles */}
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  {[
                    { icon: Receipt, label: isEn ? "Orders" : "Transaksi" },
                    { icon: BarChart2, label: isEn ? "Reports" : "Laporan" },
                    { icon: Package, label: isEn ? "Products" : "Produk" },
                    { icon: User, label: isEn ? "Profile" : "Profil" },
                  ].map((tile) => {
                    const TileIcon = tile.icon;
                    return (
                      <div
                        key={tile.label}
                        className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-emerald-100 bg-[#f6fcf4] py-3"
                      >
                        <div className="flex size-8 items-center justify-center rounded-lg bg-[#45a02e] text-white">
                          <TileIcon className="size-4" />
                        </div>
                        <span className="text-[10px] font-bold text-slate-700">{tile.label}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Phone Bottom Nav Bar */}
                <div className="mt-3.5 flex items-center justify-around rounded-2xl bg-[#14532d] px-3 py-2.5 text-emerald-100">
                  <Home className="size-4 text-[#a3e635]" />
                  <Receipt className="size-4 opacity-70" />
                  <Smartphone className="size-4 opacity-70" />
                  <User className="size-4 opacity-70" />
                </div>
              </div>
            </Reveal>

            {/* Right 2 Benefit Cards */}
            <div className="lg:col-span-4 space-y-5">
              {rightCards.map((card, idx) => (
                <Reveal key={card.id} y={16} delay={idx * 80 + 120}>
                  <article className="rounded-2xl border border-emerald-100/90 bg-white/95 p-5 sm:p-6 text-left shadow-[0_12px_30px_rgba(15,23,42,0.06)] backdrop-blur-xs">
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#45a02e]">
                      {isEn ? card.eyebrowEn : card.eyebrow}
                    </span>
                    <h3 className="mt-1.5 font-[family-name:var(--font-plus-jakarta),sans-serif] text-base font-bold text-slate-900 leading-snug">
                      {isEn ? card.titleEn : card.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                      {isEn ? card.descriptionEn : card.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 3: DUA EKOSISTEM TERBESAR (ANDROID & IOS)
      ==================================================================== */}
      <section className="relative bg-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-14">
            <SplitText
              as="h2"
              className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-[-0.025em] text-slate-900 leading-tight"
              segments={[
                { text: copy.ecosystems.titleLead },
                {
                  text: copy.ecosystems.titleHighlight,
                  className:
                    "bg-gradient-to-r from-[#45a02e] via-[#5fc94a] to-[#22c55e] bg-clip-text text-transparent",
                },
                { text: copy.ecosystems.titleEnd },
              ]}
            />
            <Reveal y={12} delay={80}>
              <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {copy.ecosystems.subtitle}
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Android Card */}
            <Reveal y={16}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 text-left shadow-[0_10px_28px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#45a02e]/40">
                <div>
                  <div className="flex items-center gap-3.5">
                    <div className="flex size-11 items-center justify-center rounded-full bg-[#45a02e] text-white shadow-sm">
                      <AndroidMark className="size-5" />
                    </div>
                    <h3 className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-xl font-bold text-slate-900">
                      {copy.ecosystems.android.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                    {copy.ecosystems.android.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700">
                    <CheckCircle2 className="size-4 text-[#45a02e]" />
                    {copy.ecosystems.android.storeBadge}
                  </span>
                  <span className="rounded-full bg-[#f0fdf4] border border-emerald-200 px-3 py-1 text-[11px] font-bold text-[#15803d]">
                    {copy.ecosystems.android.standardBadge}
                  </span>
                </div>
              </article>
            </Reveal>

            {/* iOS Card */}
            <Reveal y={16} delay={80}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 text-left shadow-[0_10px_28px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#45a02e]/40">
                <div>
                  <div className="flex items-center gap-3.5">
                    <div className="flex size-11 items-center justify-center rounded-full bg-[#45a02e] text-white shadow-sm">
                      <AppleMark className="size-5" />
                    </div>
                    <h3 className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-xl font-bold text-slate-900">
                      {copy.ecosystems.ios.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                    {copy.ecosystems.ios.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700">
                    <CheckCircle2 className="size-4 text-[#45a02e]" />
                    {copy.ecosystems.ios.storeBadge}
                  </span>
                  <span className="rounded-full bg-[#f0fdf4] border border-emerald-200 px-3 py-1 text-[11px] font-bold text-[#15803d]">
                    {copy.ecosystems.ios.standardBadge}
                  </span>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 4: TEKNOLOGI TERPILIH TANPA LEGACY CODE (6 STACK CARDS)
      ==================================================================== */}
      <section className="relative bg-white pb-14 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-left max-w-2xl mb-8">
            <h2 className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-slate-900">
              {copy.tech.titleLead}{" "}
              <span className="text-[#45a02e]">{copy.tech.titleHighlight}</span>
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">{copy.tech.subtitle}</p>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
            {MOBILE_TECH_STACK.map((tech, idx) => (
              <Reveal key={tech.name} y={12} delay={idx * 40}>
                <div className="group flex flex-col items-center justify-center rounded-2xl border border-slate-200/90 bg-white px-4 py-5 text-center shadow-[0_4px_14px_rgba(15,23,42,0.03)] transition-all duration-200 hover:-translate-y-1 hover:border-[#45a02e]/45 hover:bg-[#f4fbf2] hover:shadow-[0_10px_24px_rgba(69,160,46,0.08)]">
                  <div className="mb-3 flex size-12 items-center justify-center rounded-xl border border-slate-100 bg-slate-50/80 transition-transform duration-200 group-hover:scale-105 group-hover:bg-white">
                    <MobileTechLogo name={tech.name} className="size-7" />
                  </div>
                  <p className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-sm font-extrabold text-slate-900">
                    {tech.name}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-slate-500">
                    {isEn ? tech.roleEn : tech.role}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 5: IMPLEMENTASI APLIKASI MOBILE
      ==================================================================== */}
      <section className="relative bg-gradient-to-b from-[#edf9ea] via-[#f5fcf3] to-white py-14 sm:py-20 lg:py-24">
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
            {featuredMobileProjects.map((solution, idx) => (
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
          SECTION 6: OPERATIONAL CTA
      ==================================================================== */}
      <OperationalCtaSection
        customWaMessage={MOBILE_DETAIL_COPY.id.waMessage}
        customWaMessageEn={MOBILE_DETAIL_COPY.en.waMessage}
      />
    </main>
  );
}
