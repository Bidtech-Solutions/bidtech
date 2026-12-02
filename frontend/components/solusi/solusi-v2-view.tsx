"use client";

import { useState } from "react";
import { Reveal } from "@/components/animations/reveal";
import { SolutionCard } from "@/components/home/components/solution-card";
import { MitraSection } from "@/components/home/sections/mitra-section";
import { OperationalCtaSection } from "@/components/home/sections/operational-cta-section";
import { SplitText } from "@/components/react-bits/split-text";
import { FEATURED_SOLUTIONS_DATA } from "@/lib/data/featured-solutions";
import { useLanguage } from "@/lib/i18n";

type FilterKey = "all" | "web" | "mobile" | "pos_hr";

const MOBILE_IDS = new Set(["ayo-cuci", "sapa-kerja"]);
const POS_HR_IDS = new Set(["ayo-cuci", "sapa-kerja"]);

export function SolusiV2View() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const [filter, setFilter] = useState<FilterKey>("all");

  const webOnlyCount = FEATURED_SOLUTIONS_DATA.filter((item) => !MOBILE_IDS.has(item.id)).length;
  const mobileCount = FEATURED_SOLUTIONS_DATA.filter((item) => MOBILE_IDS.has(item.id)).length;
  const posHrCount = FEATURED_SOLUTIONS_DATA.filter((item) => POS_HR_IDS.has(item.id)).length;

  const filteredItems = FEATURED_SOLUTIONS_DATA.filter((item) => {
    if (filter === "all") return true;
    if (filter === "web") return !MOBILE_IDS.has(item.id);
    if (filter === "mobile") return MOBILE_IDS.has(item.id);
    if (filter === "pos_hr") return POS_HR_IDS.has(item.id);
    return true;
  });

  const tabs: { key: FilterKey; label: string }[] = [
    {
      key: "all",
      label: isEn
        ? `All Solutions (${FEATURED_SOLUTIONS_DATA.length})`
        : `Semua Solusi (${FEATURED_SOLUTIONS_DATA.length})`,
    },
    {
      key: "web",
      label: `Website & Portal (${webOnlyCount})`,
    },
    {
      key: "mobile",
      label: isEn ? `Mobile Apps (${mobileCount})` : `Aplikasi Mobile (${mobileCount})`,
    },
    {
      key: "pos_hr",
      label: `POS & HR System (${posHrCount})`,
    },
  ];

  return (
    <main className="relative overflow-hidden bg-white">
      {/* SECTION 1: SOLUSI HERO & INTERACTIVE FILTER */}
      <section className="relative overflow-hidden border-b-2 border-[#0f172a]/10 bg-gradient-to-b from-[#f2fbef] via-white to-white neo-blueprint-bg py-14 sm:py-20">
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center rounded-full border-2 border-[#0f172a] bg-[#bef264] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0f172a]">
            {isEn ? "PORTFOLIO & DIGITAL SOLUTIONS · BIDTECH" : "PORTOFOLIO & SOLUSI DIGITAL · BIDTECH"}
          </span>

          <SplitText
            as="h1"
            animateOn="load"
            className="mt-5 font-[family-name:var(--font-inter),sans-serif] text-3xl sm:text-4xl lg:text-[48px] font-bold tracking-[-0.03em] text-[#0f172a] leading-tight"
            segments={
              isEn
                ? [
                    { text: "Our Featured" },
                    { text: "Products & Solutions", className: "text-[#45a02e]" },
                  ]
                : [
                    { text: "Produk & Solusi" },
                    { text: "Unggulan Kami", className: "text-[#45a02e]" },
                  ]
            }
          />
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-slate-600 leading-relaxed">
            {isEn
              ? "A curated portfolio of real systems we engineered with clients—designed with precision and proven to deliver measurable business results."
              : "Kumpulan solusi digital yang telah kami bangun bersama klien, dirancang presisi dan terbukti menghasilkan dampak bisnis nyata."}
          </p>

          {/* Interactive Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {tabs.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  aria-pressed={active}
                  className={`rounded-full border-2 px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    active
                      ? "border-[#0f172a] bg-[#45a02e] text-white shadow-[3px_3px_0px_#0f172a]"
                      : "border-[#0f172a]/20 bg-white text-slate-700 hover:border-[#0f172a] hover:bg-[#f2fbef]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: KATALOG PROYEK UNGGULAN */}
      <section className="relative bg-white py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
            {filteredItems.map((item, index) => (
              <Reveal key={item.id} delay={(index % 3) * 80} y={18} className="h-full">
                <SolutionCard item={item} isEn={isEn} priority={index < 3} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: MITRA + CTA */}
      <MitraSection />
      <OperationalCtaSection />
    </main>
  );
}
