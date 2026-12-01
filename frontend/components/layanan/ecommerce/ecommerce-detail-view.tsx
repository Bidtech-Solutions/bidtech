"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Database,
  Globe,
  Package,
  RefreshCw,
  ShoppingBag,
  Truck,
  Wallet,
} from "lucide-react";

import { Reveal } from "@/components/animations/reveal";
import { SolutionCard } from "@/components/home/components/solution-card";
import { OperationalCtaSection } from "@/components/home/sections/operational-cta-section";
import { SplitText } from "@/components/react-bits/split-text";
import {
  ECOMMERCE_DETAIL_COPY,
  ECOMMERCE_FEATURED_PROJECT_IDS,
  ECOMMERCE_FLOW_STEPS,
  ECOMMERCE_REASONS,
  MARKETPLACE_PAINS,
  OWN_STORE_ADVANTAGES,
  type OwnStoreAdvantage,
} from "@/lib/data/ecommerce-detail";
import { FEATURED_SOLUTIONS_DATA } from "@/lib/data/featured-solutions";
import { useLanguage, type Lang } from "@/lib/i18n";

const ADVANTAGE_ICONS: Record<OwnStoreAdvantage["icon"], typeof Wallet> = {
  margin: Wallet,
  brand: Globe,
  data: Database,
  sync: RefreshCw,
};

function formatRupiah(amount: number) {
  return `Rp ${Math.round(amount).toLocaleString("id-ID")}`;
}

interface EcommerceDetailViewProps {
  initialLang: Lang;
}

export function EcommerceDetailView({ initialLang }: EcommerceDetailViewProps) {
  const { lang: contextLang } = useLanguage();
  const lang = contextLang || initialLang;
  const isEn = lang === "en";
  const copy = ECOMMERCE_DETAIL_COPY[lang];

  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [monthlyRevenue, setMonthlyRevenue] = useState(50_000_000);
  const [commissionPct, setCommissionPct] = useState(10);
  const [activeAdvIdx, setActiveAdvIdx] = useState(0);

  const monthlyCommission = (monthlyRevenue * commissionPct) / 100;
  const yearlyCommission = monthlyCommission * 12;

  const featuredProjects = ECOMMERCE_FEATURED_PROJECT_IDS.map((id) =>
    FEATURED_SOLUTIONS_DATA.find((item) => item.id === id)
  ).filter((item): item is (typeof FEATURED_SOLUTIONS_DATA)[number] => Boolean(item));

  const scrollToCta = () => {
    const target = document.getElementById("cta-operational");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const handleRevenueChange = (raw: string) => {
    const digits = raw.replace(/\D/g, "");
    const parsed = digits ? Math.min(Number(digits), 10_000_000_000) : 0;
    setMonthlyRevenue(parsed);
  };

  const handleCommissionChange = (raw: string) => {
    const parsed = Number(raw);
    if (!Number.isNaN(parsed)) {
      setCommissionPct(Math.max(0, Math.min(40, parsed)));
    }
  };

  return (
    <main className="relative overflow-x-clip bg-white">
      {/* ====================================================================
          SECTION 1: HERO E-COMMERCE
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
            {/* Left Copy */}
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

            {/* Right HD E-Commerce Illustration */}
            <div className="lg:col-span-6 relative flex items-center justify-center">
              <Reveal y={22} delay={100}>
                <Image
                  src="/images/services/ecommerce-hd.webp"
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
          SECTION 2: APA ITU E-COMMERCE? (INTERACTIVE 4-STEP FLOW + LIVE PREVIEW)
      ==================================================================== */}
      <section className="relative bg-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-14">
            <SplitText
              as="h2"
              className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-[-0.025em] text-slate-900 leading-tight"
              segments={[
                { text: copy.whatIs.titleLead },
                {
                  text: copy.whatIs.titleHighlight,
                  className:
                    "bg-gradient-to-r from-[#45a02e] via-[#5fc94a] to-[#22c55e] bg-clip-text text-transparent",
                },
                { text: copy.whatIs.titleEnd },
              ]}
            />
            <Reveal y={12} delay={80}>
              <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {copy.whatIs.subtitle}
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Interactive 4-Step Accordion List */}
            <div className="lg:col-span-5 space-y-3">
              {ECOMMERCE_FLOW_STEPS.map((item, idx) => {
                const isActive = idx === activeStepIdx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    className={`w-full rounded-2xl border p-4 sm:p-5 text-left transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "border-[#45a02e] bg-[#f4fbf2] shadow-[0_10px_24px_rgba(69,160,46,0.12)]"
                        : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70"
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold transition-colors ${
                          isActive
                            ? "bg-[#45a02e] text-white"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {item.step}
                      </span>
                      <div>
                        <p className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-sm sm:text-base font-bold text-slate-900">
                          {isEn ? item.titleEn : item.title}
                        </p>
                        {isActive && (
                          <p className="mt-1.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                            {isEn ? item.descriptionEn : item.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Dynamic Storefront Visual Preview */}
            <div className="lg:col-span-7">
              <div className="relative rounded-[28px] bg-gradient-to-br from-[#e7f8e3] via-[#f4fbf2] to-[#dcfce7] p-5 sm:p-8 lg:p-10 border border-emerald-200/70 shadow-inner">
                <div className="mx-auto max-w-md rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-[0_18px_40px_rgba(15,23,42,0.09)]">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3.5 mb-4">
                    <span className="text-xs sm:text-sm font-bold text-slate-900">
                      {isEn
                        ? ECOMMERCE_FLOW_STEPS[activeStepIdx].previewLabelEn
                        : ECOMMERCE_FLOW_STEPS[activeStepIdx].previewLabel}
                    </span>
                    <span className="rounded-full bg-[#f0fdf4] border border-emerald-200 px-2.5 py-0.5 text-[10px] font-bold text-[#15803d]">
                      Step 0{activeStepIdx + 1} / 04
                    </span>
                  </div>

                  {/* Step 1: Katalog Produk */}
                  {activeStepIdx === 0 && (
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { bg: "bg-emerald-100/80", price: "Rp 185K" },
                        { bg: "bg-amber-100/80", price: "Rp 240K" },
                        { bg: "bg-sky-100/80", price: "Rp 310K" },
                        { bg: "bg-purple-100/80", price: "Rp 145K" },
                        { bg: "bg-lime-100/90", price: "Rp 290K" },
                        { bg: "bg-orange-100/80", price: "Rp 199K" },
                      ].map((card, i) => (
                        <div
                          key={i}
                          className="rounded-xl border border-slate-100 bg-slate-50/70 p-2 text-left"
                        >
                          <div className={`h-14 sm:h-16 w-full rounded-lg ${card.bg} flex items-center justify-center`}>
                            <ShoppingBag className="size-4 text-slate-600/60" />
                          </div>
                          <div className="mt-2 h-2 w-4/5 rounded-full bg-slate-200" />
                          <p className="mt-1 text-[10px] font-bold text-[#45a02e]">{card.price}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Step 2: Checkout & Pembayaran */}
                  {activeStepIdx === 1 && (
                    <div className="space-y-3 text-left">
                      <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/60 p-3">
                        <div className="flex items-center gap-2.5">
                          <CreditCard className="size-5 text-[#45a02e]" />
                          <div>
                            <p className="text-xs font-bold text-slate-900">QRIS / Virtual Account</p>
                            <p className="text-[11px] text-slate-500">
                              {isEn ? "Instant auto-verification" : "Verifikasi otomatis instan"}
                            </p>
                          </div>
                        </div>
                        <CheckCircle2 className="size-4 text-[#45a02e]" />
                      </div>
                      <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 flex items-center justify-between">
                        <span className="text-xs text-slate-600">
                          {isEn ? "Total Payment" : "Total Pembayaran"}
                        </span>
                        <span className="text-sm font-extrabold text-slate-900">Rp 425.000</span>
                      </div>
                      <div className="w-full rounded-xl bg-[#45a02e] py-2.5 text-center text-xs font-bold text-white">
                        {isEn ? "Payment Confirmed ✓" : "Pembayaran Terkonfirmasi ✓"}
                      </div>
                    </div>
                  )}

                  {/* Step 3: Pesanan Diproses */}
                  {activeStepIdx === 2 && (
                    <div className="space-y-2.5 text-left">
                      {[
                        isEn ? "Order #BT-2041 received" : "Pesanan #BT-2041 masuk otomatis",
                        isEn ? "Warehouse stock updated (-2)" : "Stok gudang berkurang otomatis (-2)",
                        isEn ? "Shipping invoice generated" : "Label pengiriman siap cetak",
                      ].map((row) => (
                        <div
                          key={row}
                          className="flex items-center gap-2.5 rounded-xl border border-emerald-100 bg-emerald-50/50 px-3.5 py-2.5 text-xs font-semibold text-slate-700"
                        >
                          <Package className="size-4 shrink-0 text-[#45a02e]" />
                          <span>{row}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Step 4: Barang Dikirim */}
                  {activeStepIdx === 3 && (
                    <div className="space-y-3 text-left">
                      <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-[#f0fdf4] p-3.5">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-[#45a02e] text-white">
                          <Truck className="size-5" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-900">
                            {isEn ? "On the way to customer" : "Sedang dikirim ke pelanggan"}
                          </p>
                          <p className="text-[11px] text-slate-600">Resi: JNE-BT8842109 · Live Tracking</p>
                        </div>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                        <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#45a02e] to-[#84cc16]" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 3: MENGAPA BISNIS ANDA BUTUH E-COMMERCE SENDIRI (01-04)
      ==================================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#edf9ea] via-[#f4fbf2] to-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl text-left mb-10 sm:mb-12">
            <Reveal y={14}>
              <h2 className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-[-0.025em] text-slate-900 leading-tight">
                {copy.whyNeed.titleLead} <br />
                <span className="text-[#45a02e]">{copy.whyNeed.titleHighlight}</span>
              </h2>
            </Reveal>
            <Reveal y={12} delay={70}>
              <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {copy.whyNeed.subtitle}
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ECOMMERCE_REASONS.map((card, idx) => (
              <Reveal key={card.number} y={16} delay={idx * 60} className="h-full">
                <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-emerald-100 bg-white p-6 text-left shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#45a02e]/40 hover:shadow-[0_14px_30px_rgba(69,160,46,0.09)]">
                  <div className="flex justify-end">
                    <span
                      aria-hidden="true"
                      className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-4xl font-extrabold tracking-tight text-transparent [-webkit-text-stroke:1.5px_#86efac]"
                    >
                      {card.number}
                    </span>
                  </div>
                  <div className="mt-2">
                    <h3 className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-base font-bold text-slate-900 leading-snug">
                      {isEn ? card.titleEn : card.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                      {isEn ? card.descriptionEn : card.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 4: MARKETPLACE STICKY NOTES + LIVE COMMISSION CALCULATOR
      ==================================================================== */}
      <section className="relative bg-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12 sm:mb-14">
            <SplitText
              as="h2"
              className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-[-0.025em] text-slate-900 leading-tight"
              segments={[
                { text: copy.marketplace.titleLead },
                {
                  text: copy.marketplace.titleHighlight,
                  className:
                    "bg-gradient-to-r from-[#45a02e] via-[#5fc94a] to-[#22c55e] bg-clip-text text-transparent",
                },
              ]}
            />
            <Reveal y={12} delay={80}>
              <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {copy.marketplace.subtitle}
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: 4 Pastel Sticky Notes with Top Tape */}
            <div className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {MARKETPLACE_PAINS.map((note, idx) => (
                <Reveal key={note.id} y={16} delay={idx * 60}>
                  <article
                    className={`relative rounded-2xl border p-6 pt-7 text-left shadow-[0_8px_20px_rgba(15,23,42,0.05)] ${note.bgClass}`}
                  >
                    {/* Cute top tape strip matching mockup */}
                    <span
                      aria-hidden="true"
                      className={`absolute -top-2 left-1/2 -translate-x-1/2 h-4 w-14 rounded-xs ${note.tapeClass}`}
                    />
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${note.tagClass}`}
                    >
                      {isEn ? note.tagEn : note.tag}
                    </span>
                    <h3 className="mt-3 font-[family-name:var(--font-plus-jakarta),sans-serif] text-base font-bold text-slate-900 leading-snug">
                      {isEn ? note.titleEn : note.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                      {isEn ? note.descriptionEn : note.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>

            {/* Right: Live Interactive Commission Calculator */}
            <Reveal y={20} delay={100} className="lg:col-span-5">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 text-left shadow-[0_18px_45px_rgba(15,23,42,0.08)]">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#45a02e]">
                  {copy.marketplace.calcEyebrow}
                </span>
                <h3 className="mt-1.5 font-[family-name:var(--font-plus-jakarta),sans-serif] text-lg sm:text-xl font-extrabold text-slate-900">
                  {copy.marketplace.calcTitle}
                </h3>

                <div className="mt-5 space-y-4">
                  {/* Monthly Revenue Input */}
                  <div>
                    <label
                      htmlFor="ecom-monthly-revenue"
                      className="block text-xs font-semibold text-slate-600 mb-1.5"
                    >
                      {copy.marketplace.revenueLabel}
                    </label>
                    <input
                      id="ecom-monthly-revenue"
                      type="text"
                      inputMode="numeric"
                      value={monthlyRevenue.toLocaleString("id-ID")}
                      onChange={(e) => handleRevenueChange(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-bold text-slate-900 focus:border-[#45a02e] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#45a02e]/20 transition"
                    />
                  </div>

                  {/* Commission % Input + Slider */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="ecom-commission-pct"
                        className="text-xs font-semibold text-slate-600"
                      >
                        {copy.marketplace.commissionLabel}
                      </label>
                      <span className="text-xs font-extrabold text-[#45a02e]">{commissionPct}%</span>
                    </div>
                    <input
                      id="ecom-commission-pct"
                      type="number"
                      min={0}
                      max={40}
                      step={0.5}
                      value={commissionPct}
                      onChange={(e) => handleCommissionChange(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-bold text-slate-900 focus:border-[#45a02e] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#45a02e]/20 transition"
                    />
                    <input
                      type="range"
                      min={1}
                      max={25}
                      step={1}
                      value={Math.min(25, Math.max(1, commissionPct))}
                      onChange={(e) => setCommissionPct(Number(e.target.value))}
                      aria-label={copy.marketplace.commissionLabel}
                      className="mt-2.5 w-full accent-[#45a02e] cursor-pointer"
                    />
                  </div>

                  {/* Live Calculated Result Box */}
                  <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-[#effbe9] to-[#dcfce7] p-4 sm:p-5 space-y-2.5">
                    <div>
                      <p className="text-[11px] font-semibold text-slate-600">
                        {copy.marketplace.perMonthLabel}
                      </p>
                      <p className="text-base sm:text-lg font-extrabold text-slate-900">
                        {formatRupiah(monthlyCommission)}
                      </p>
                    </div>
                    <div className="border-t border-emerald-200/80 pt-2.5">
                      <p className="text-[11px] font-semibold text-slate-600">
                        {copy.marketplace.perYearLabel}
                      </p>
                      <p className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#15803d]">
                        {formatRupiah(yearlyCommission)}
                      </p>
                    </div>
                  </div>

                  <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed">
                    {copy.marketplace.calcFootnote}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 5: KELEBIHAN PUNYA TOKO ONLINE SENDIRI (CAROUSEL)
      ==================================================================== */}
      <section className="relative bg-[#f4f8f3] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-10">
            <div className="text-left max-w-xl">
              <h2 className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-[-0.025em] text-slate-900 leading-tight">
                {copy.advantages.titleLead}{" "}
                <span className="text-[#45a02e]">{copy.advantages.titleHighlight}</span>{" "}
                {copy.advantages.titleEnd}
              </h2>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                {copy.advantages.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setActiveAdvIdx(
                    (prev) => (prev - 1 + OWN_STORE_ADVANTAGES.length) % OWN_STORE_ADVANTAGES.length
                  )
                }
                aria-label="Sebelumnya"
                className="flex size-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 hover:border-[#45a02e] hover:text-[#45a02e] transition cursor-pointer"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveAdvIdx((prev) => (prev + 1) % OWN_STORE_ADVANTAGES.length)
                }
                aria-label="Berikutnya"
                className="flex size-10 items-center justify-center rounded-full bg-[#45a02e] text-white hover:bg-[#388e22] transition cursor-pointer"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
            {OWN_STORE_ADVANTAGES.map((adv, idx) => {
              const Icon = ADVANTAGE_ICONS[adv.icon];
              const isActive = idx === activeAdvIdx;
              return (
                <article
                  key={adv.id}
                  onClick={() => setActiveAdvIdx(idx)}
                  className={`flex flex-col justify-between rounded-2xl p-6 text-left transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "lg:col-span-5 bg-[#e8f8e3] text-slate-900 border-2 border-[#45a02e]/40 shadow-[0_18px_36px_rgba(20,83,45,0.12)]"
                      : "lg:col-span-2 bg-[#1a4913] text-white border border-emerald-900/60 hover:bg-[#225c19]"
                  }`}
                >
                  <div>
                    <div
                      className={`flex size-11 items-center justify-center rounded-xl ${
                        isActive ? "bg-[#1a4913] text-[#a3e635]" : "bg-white/15 text-[#bef264]"
                      }`}
                    >
                      <Icon className="size-5" />
                    </div>
                    <h3
                      className={`mt-5 font-[family-name:var(--font-plus-jakarta),sans-serif] font-bold leading-snug ${
                        isActive ? "text-xl text-slate-900" : "text-base text-white"
                      }`}
                    >
                      {isEn ? adv.titleEn : adv.title}
                    </h3>
                    {isActive && (
                      <p className="mt-2.5 text-sm text-slate-700 leading-relaxed">
                        {isEn ? adv.descriptionEn : adv.description}
                      </p>
                    )}
                  </div>

                  {isActive && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        scrollToCta();
                      }}
                      className="mt-6 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#15803d] hover:underline cursor-pointer"
                    >
                      <span>{copy.advantages.learnMore}</span>
                      <ArrowRight className="size-3.5" />
                    </button>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 6: IMPLEMENTASI E-COMMERCE YANG KAMI KERJAKAN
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
            {featuredProjects.map((solution, idx) => (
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
          SECTION 7: OPERATIONAL CTA
      ==================================================================== */}
      <OperationalCtaSection
        customWaMessage={ECOMMERCE_DETAIL_COPY.id.waMessage}
        customWaMessageEn={ECOMMERCE_DETAIL_COPY.en.waMessage}
      />
    </main>
  );
}
