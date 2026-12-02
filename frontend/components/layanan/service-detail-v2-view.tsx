"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Calculator, Check, ChevronRight, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/animations/reveal";
import { SolutionCard } from "@/components/home/components/solution-card";
import { OperationalCtaSection } from "@/components/home/sections/operational-cta-section";
import { MobileTechLogo } from "@/components/layanan/mobile/tech-stack-logos";
import { SplitText } from "@/components/react-bits";
import { FEATURED_SOLUTIONS_DATA } from "@/lib/data/featured-solutions";
import {
  SERVICE_DETAILS_V2,
  type ServiceDetailSlug,
} from "@/lib/data/service-details-v2";
import { useLanguage } from "@/lib/i18n";

const WHATSAPP_NUMBER = "628217601455";
const EASE = [0.22, 1, 0.36, 1] as const;

const MOBILE_TECH_STACK = [
  { name: "Flutter", roleId: "Cross-platform Android & iOS", roleEn: "Cross-platform Android & iOS" },
  { name: "React Native", roleId: "Ekosistem JavaScript/TypeScript", roleEn: "JavaScript / TypeScript Ecosystem" },
  { name: "Kotlin", roleId: "Native Android Modern", roleEn: "Modern Native Android" },
  { name: "Swift / SwiftUI", roleId: "Native iOS Performa Tinggi", roleEn: "High-Performance Native iOS" },
  { name: "Go / Node.js", roleId: "Backend API Cepat & Skalabel", roleEn: "Fast Scalable Backend API" },
  { name: "PostgreSQL", roleId: "Database Relasional Andal", roleEn: "Reliable Relational Database" },
];

function formatRupiah(amount: number): string {
  return `Rp ${Math.round(amount).toLocaleString("id-ID")}`;
}

function CommissionCalculatorWidget({ isEn }: { isEn: boolean }) {
  const [monthlyRevenue, setMonthlyRevenue] = useState(50_000_000);
  const [feePercent, setFeePercent] = useState(12);

  const monthlyCost = (monthlyRevenue * feePercent) / 100;
  const yearlyCost = monthlyCost * 12;

  return (
    <section className="relative bg-white py-12 sm:py-16 border-b border-slate-200/80">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal y={16}>
          <div className="neo-card rounded-[24px] bg-[#f5fcf3] p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] items-center gap-6 lg:gap-8">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#0f172a] bg-[#bef264] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0f172a]">
                  <Calculator className="size-3.5" />
                  {isEn ? "SIMULATION" : "SIMULASI KOMISI"}
                </span>
                <h2 className="mt-3.5 font-[family-name:var(--font-plus-jakarta),sans-serif] text-2xl sm:text-3xl font-extrabold text-[#0f172a] leading-tight">
                  {isEn ? "How much commission are you paying?" : "Berapa biaya komisi yang Anda bayar?"}
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {isEn
                    ? "Estimate how much margin you can save every year by moving repeat buyers to your own 0%-commission store."
                    : "Hitung estimasi biaya potongan marketplace yang bisa Anda hemat setiap tahun dengan punya toko online mandiri."}
                </p>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ecom-rev" className="block text-xs font-bold text-[#0f172a] mb-1.5">
                      {isEn ? "Monthly Revenue (Rp)" : "Omzet per bulan (Rp)"}
                    </label>
                    <input
                      id="ecom-rev"
                      type="number"
                      min={0}
                      step={5000000}
                      value={monthlyRevenue}
                      onChange={(e) => setMonthlyRevenue(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full rounded-xl border-2 border-[#0f172a] bg-white px-3.5 py-2.5 text-sm font-bold text-[#0f172a] tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="ecom-fee" className="block text-xs font-bold text-[#0f172a] mb-1.5">
                      {isEn ? "Marketplace Fee (%)" : "Persentase komisi (%)"}
                    </label>
                    <input
                      id="ecom-fee"
                      type="number"
                      min={1}
                      max={35}
                      value={feePercent}
                      onChange={(e) => setFeePercent(Math.min(35, Math.max(1, Number(e.target.value) || 1)))}
                      className="w-full rounded-xl border-2 border-[#0f172a] bg-white px-3.5 py-2.5 text-sm font-bold text-[#0f172a] tabular-nums"
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border-2 border-[#0f172a] bg-[#133a1b] p-5 sm:p-6 text-white shadow-[4px_5px_0px_#49ad00]">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-200/80">
                  {isEn ? "Estimated Fees / Month" : "Potongan Komisi / Bulan"}
                </p>
                <p className="mt-1 font-[family-name:var(--font-plus-jakarta),sans-serif] text-2xl sm:text-3xl font-extrabold text-[#bef264] tabular-nums">
                  {formatRupiah(monthlyCost)}
                </p>

                <div className="my-4 border-t border-white/15" />

                <p className="text-xs font-bold uppercase tracking-wider text-emerald-200/80">
                  {isEn ? "Potential Savings / Year" : "Potensi Penghematan / Tahun"}
                </p>
                <p className="mt-1 font-[family-name:var(--font-plus-jakarta),sans-serif] text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                  {formatRupiah(yearlyCost)}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function MobileTechStackStrip({ isEn }: { isEn: boolean }) {
  return (
    <section className="relative bg-white py-12 sm:py-16 border-b border-slate-200/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-8 sm:mb-10">
          <h2 className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#0f172a]">
            {isEn ? (
              <>
                Modern Tech Stack Without <span className="text-[#49ad00]">Legacy Code</span>
              </>
            ) : (
              <>
                Teknologi Terpilih Tanpa <span className="text-[#49ad00]">Legacy Code</span>
              </>
            )}
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {MOBILE_TECH_STACK.map((tech, idx) => (
            <Reveal key={tech.name} delay={idx * 50} y={14} className="h-full">
              <div className="neo-card flex h-full flex-col items-center justify-center rounded-2xl bg-white p-4 text-center">
                <div className="flex size-12 items-center justify-center rounded-xl border border-slate-200 bg-slate-50/80">
                  <MobileTechLogo name={tech.name} className="size-7" />
                </div>
                <p className="mt-3 font-[family-name:var(--font-plus-jakarta),sans-serif] text-xs sm:text-sm font-extrabold text-[#0f172a]">
                  {tech.name}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                  {isEn ? tech.roleEn : tech.roleId}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServiceDetailV2View({ slug }: { slug: ServiceDetailSlug }) {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const reduceMotion = useReducedMotion();
  const spec = SERVICE_DETAILS_V2[slug];

  const t = (text: { id: string; en: string }) => (isEn ? text.en : text.id);

  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    t(spec.hero.waMessage)
  )}`;

  const relatedSolutions = useMemo(() => {
    return spec.relatedSolutionIds
      .map((id) => FEATURED_SOLUTIONS_DATA.find((item) => item.id === id))
      .filter((item): item is NonNullable<typeof item> => Boolean(item));
  }, [spec.relatedSolutionIds]);

  const relatedGridClass =
    relatedSolutions.length === 1
      ? "grid-cols-1 max-w-lg mx-auto"
      : relatedSolutions.length === 2
        ? "grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto"
        : "grid-cols-1 md:grid-cols-3";

  return (
    <main className="relative overflow-hidden bg-white">
      {/* SECTION 1: HERO EDUKATIF */}
      <section className="relative overflow-hidden border-b-2 border-[#0f172a]/10 bg-gradient-to-b from-[#f2fbef] via-white to-white neo-blueprint-bg py-12 sm:py-16 lg:py-20">
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-bold text-slate-500"
          >
            <Link href={`/${lang}`} className="hover:text-[#49ad00] transition-colors">
              {isEn ? "Home" : "Beranda"}
            </Link>
            <ChevronRight className="size-3.5 text-slate-400" />
            <Link href={`/${lang}/layanan`} className="hover:text-[#49ad00] transition-colors">
              {isEn ? "Services" : "Layanan"}
            </Link>
            <ChevronRight className="size-3.5 text-slate-400" />
            <span className="text-[#0f172a]">{t(spec.breadcrumb)}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] items-center gap-8 lg:gap-12">
            <div>
              <SplitText
                as="h1"
                animateOn="load"
                className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.03em] text-[#0f172a] leading-[1.15]"
                segments={[
                  { text: t(spec.hero.titleLine1) },
                  { text: t(spec.hero.titleHighlight), className: "text-[#49ad00]", newLine: true },
                ]}
              />

              <p className="mt-4 max-w-xl text-sm sm:text-base text-slate-600 leading-relaxed">
                {t(spec.hero.description)}
              </p>

              <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-btn inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#45a02e] hover:bg-[#3a8c26] px-6 py-3.5 sm:py-3 text-sm font-bold text-white"
                >
                  <span>{t(spec.hero.primaryCta)}</span>
                  <ArrowRight className="size-4" />
                </a>
                <a
                  href="#fitur-utama"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border-2 border-[#0f172a] bg-white px-5 py-3.5 sm:py-3 text-sm font-bold text-[#0f172a] shadow-[3px_3px_0_#0f172a] hover:bg-[#f2fbef] transition"
                >
                  <span>{t(spec.hero.secondaryCta)}</span>
                  <ArrowDown className="size-4" />
                </a>
              </div>
            </div>

            <div className="flex items-center justify-center">
              <div className="neo-card relative aspect-[4/3] w-full max-w-[460px] overflow-hidden rounded-[24px] bg-white p-3">
                <Image
                  src={spec.hero.image}
                  alt={t(spec.breadcrumb)}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-contain p-2"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: ANALOGI VISUAL (PAHAM DALAM 1 MENIT) */}
      <section className="relative bg-white py-14 sm:py-20 border-b border-slate-200/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
            <Reveal y={18} className="lg:col-span-5">
              <div className="neo-card relative aspect-[4/3] w-full overflow-hidden rounded-[24px] bg-[#f7fcf5] p-3">
                <Image
                  src={spec.analogy.image}
                  alt={t(spec.analogy.title)}
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-contain p-2"
                />
              </div>
            </Reveal>

            <Reveal delay={90} y={18} className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full border-2 border-[#0f172a] bg-[#bef264] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0f172a]">
                {t(spec.analogy.eyebrow)}
              </span>

              <h2 className="mt-4 font-[family-name:var(--font-plus-jakarta),sans-serif] text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#0f172a] leading-snug">
                {t(spec.analogy.title)}
              </h2>

              <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {t(spec.analogy.description)}
              </p>

              <ul className="mt-5 space-y-3">
                {spec.analogy.bullets.map((bullet) => (
                  <li
                    key={bullet.id}
                    className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-[#f9fdf8] px-4 py-3 text-xs sm:text-sm font-medium text-slate-700"
                  >
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#49ad00] text-white">
                      <Check className="size-3 stroke-[3]" />
                    </span>
                    <span>{t(bullet)}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 3: SEBELUM VS SESUDAH (BERGAMBAR) */}
      <section className="relative overflow-hidden bg-[#fafdf9] neo-dots-bg py-14 sm:py-20 border-b border-slate-200/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-12">
            <h2 className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-2xl sm:text-3xl lg:text-[38px] font-extrabold tracking-[-0.025em] text-[#0f172a] leading-tight">
              {t(spec.comparison.titleLine1)}{" "}
              <span className="text-[#49ad00]">{t(spec.comparison.titleHighlight)}</span>
            </h2>
            <p className="mt-3 text-xs sm:text-sm md:text-[15px] text-slate-600 leading-relaxed">
              {t(spec.comparison.subtitle)}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* BEFORE CARD — Slide from Left */}
            <motion.div
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.65, ease: EASE }}
              className="h-full"
            >
              <div className="flex h-full flex-col justify-between rounded-[24px] border-2 border-red-300 bg-white p-5 sm:p-6 shadow-[4px_5px_0px_#fca5a5]">
                <div>
                  <span className="inline-flex items-center rounded-full border border-red-300 bg-red-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-red-700">
                    {t(spec.comparison.before.badge)}
                  </span>

                  <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-red-200 bg-red-50/40 p-2">
                    <Image
                      src={spec.comparison.before.image}
                      alt={t(spec.comparison.before.title)}
                      fill
                      sizes="(max-width: 1024px) 100vw, 520px"
                      className="object-contain p-2"
                    />
                  </div>

                  <h3 className="mt-5 font-[family-name:var(--font-plus-jakarta),sans-serif] text-lg sm:text-xl font-extrabold text-[#0f172a]">
                    {t(spec.comparison.before.title)}
                  </h3>

                  <ul className="mt-3.5 space-y-2.5 text-xs sm:text-[13.5px] text-slate-600">
                    {spec.comparison.before.points.map((pt) => (
                      <li key={pt.id} className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
                          <X className="size-3 stroke-[3]" />
                        </span>
                        <span>{t(pt)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* AFTER CARD — Slide from Right */}
            <motion.div
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
              className="h-full"
            >
              <div className="neo-card flex h-full flex-col justify-between rounded-[24px] bg-[#f5fcf3] p-5 sm:p-6">
                <div>
                  <span className="inline-flex items-center rounded-full border-2 border-[#0f172a] bg-[#bef264] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0f172a]">
                    {t(spec.comparison.after.badge)}
                  </span>

                  <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-2xl border-2 border-[#0f172a]/15 bg-white p-2">
                    <Image
                      src={spec.comparison.after.image}
                      alt={t(spec.comparison.after.title)}
                      fill
                      sizes="(max-width: 1024px) 100vw, 520px"
                      className="object-contain p-2"
                    />
                  </div>

                  <h3 className="mt-5 font-[family-name:var(--font-plus-jakarta),sans-serif] text-lg sm:text-xl font-extrabold text-[#0f172a]">
                    {t(spec.comparison.after.title)}
                  </h3>

                  <ul className="mt-3.5 space-y-2.5 text-xs sm:text-[13.5px] font-medium text-slate-700">
                    {spec.comparison.after.points.map((pt) => (
                      <li key={pt.id} className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#49ad00] text-white">
                          <Check className="size-3 stroke-[3]" />
                        </span>
                        <span>{t(pt)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SIGNATURE INTERACTIVE WIDGETS: Commission Calculator on E-Commerce, Official SVG Logos on Mobile */}
      {slug === "ecommerce" ? <CommissionCalculatorWidget isEn={isEn} /> : null}
      {slug === "mobile" ? <MobileTechStackStrip isEn={isEn} /> : null}

      {/* SECTION 4: FITUR / MODUL UTAMA (01 - 04) */}
      <section id="fitur-utama" className="relative bg-white py-14 sm:py-20 border-b border-slate-200/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-12">
            <h2 className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-2xl sm:text-3xl lg:text-[38px] font-extrabold tracking-[-0.025em] text-[#0f172a] leading-tight">
              {t(spec.features.titleLine1)}{" "}
              <span className="text-[#49ad00]">{t(spec.features.titleHighlight)}</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 items-stretch">
            {spec.features.items.map((feat, idx) => (
              <Reveal key={feat.num} delay={(idx % 2) * 80} y={16} className="h-full">
                <div className="neo-card flex h-full flex-col justify-between rounded-[22px] bg-white p-6">
                  <div>
                    <span className="inline-flex items-center rounded-lg bg-[#0f172a] px-2.5 py-1 text-xs font-extrabold text-[#bef264]">
                      {feat.num}
                    </span>
                    <h3 className="mt-3.5 font-[family-name:var(--font-plus-jakarta),sans-serif] text-lg sm:text-xl font-extrabold text-[#0f172a]">
                      {t(feat.title)}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {t(feat.description)}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: COCOK UNTUK BISNIS APA & ESTIMASI */}
      <section className="relative bg-[#f7fcf5] py-14 sm:py-20 border-b border-slate-200/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-12">
            <h2 className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-2xl sm:text-3xl lg:text-[38px] font-extrabold tracking-[-0.025em] text-[#0f172a] leading-tight">
              {t(spec.useCases.titleLine1)}{" "}
              <span className="text-[#49ad00]">{t(spec.useCases.titleHighlight)}</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {spec.useCases.items.map((uc, idx) => (
              <Reveal key={uc.title.id} delay={idx * 70} y={16} className="h-full">
                <div className="neo-card flex h-full flex-col justify-between rounded-[20px] bg-white p-5">
                  <div>
                    <h3 className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-base font-extrabold text-[#0f172a] leading-snug">
                      {t(uc.title)}
                    </h3>
                    <p className="mt-2 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                      {t(uc.description)}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

        </div>
      </section>

      {/* RELATED PORTFOLIO SHOWCASE (hanya tampil jika ada portofolio yang sesuai) */}
      {relatedSolutions.length > 0 ? (
        <section className="relative bg-white py-14 sm:py-18">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
              <h2 className="font-[family-name:var(--font-inter),sans-serif] text-2xl sm:text-3xl font-bold text-[#0f172a]">
                {isEn ? "Related Portfolio" : "Portofolio Terkait"}
              </h2>
              <Link
                href={`/${lang}/solusi`}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#45a02e] hover:underline"
              >
                <span>{isEn ? "See All Solutions" : "Lihat Semua Solusi"}</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className={`grid gap-6 items-stretch ${relatedGridClass}`}>
              {relatedSolutions.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 80} y={16} className="h-full">
                  <SolutionCard item={item} isEn={isEn} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* SECTION 6: OPERATIONAL CTA */}
      <OperationalCtaSection
        customWaMessage={spec.hero.waMessage.id}
        customWaMessageEn={spec.hero.waMessage.en}
      />
    </main>
  );
}
