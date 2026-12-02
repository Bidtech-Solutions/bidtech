"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { SectionHeadingAccent } from "@/components/home/components/section-heading-accent";
import { SolutionCard } from "@/components/home/components/solution-card";
import { SplitText } from "@/components/react-bits";
import { FEATURED_SOLUTIONS_DATA } from "@/lib/data/featured-solutions";
import { useLanguage } from "@/lib/i18n";

// Beranda (web) menampilkan maksimal 9 solusi; di mobile hanya 3, sisanya lewat tombol ke halaman solusi.
const MAX_HOME_SOLUTIONS = 9;
const MOBILE_SOLUTIONS = 3;

export function FeaturedSolutionsSection() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const visibleSolutions = FEATURED_SOLUTIONS_DATA.slice(0, MAX_HOME_SOLUTIONS);

  return (
    <section
      id="featured-solutions"
      className="landing-panel cv-auto relative overflow-hidden py-16 sm:py-20 lg:py-24 bg-white border-y border-slate-200/80"
    >
      {/* Anchor alias so existing #portfolio links scroll here seamlessly */}
      <span id="portfolio" className="absolute -top-24 left-0 pointer-events-none" aria-hidden />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 1. SECTION HEADER */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 lg:mb-16">
          <SplitText
            as="h2"
            className="font-[family-name:var(--font-inter),sans-serif] text-2xl sm:text-3xl lg:text-[38px] font-bold tracking-[-0.025em] text-[#0f172a] leading-tight"
            segments={
              isEn
                ? [
                    { text: "Our Featured" },
                    { text: "Engineered Solutions", className: "text-[#45a02e]" },
                  ]
                : [
                    { text: "Produk & Solusi" },
                    { text: "Unggulan Rekayasa", className: "text-[#45a02e]" },
                    { text: "Kami" },
                  ]
            }
          />
          <SectionHeadingAccent className="mt-3.5" />
          <Reveal y={14} delay={120}>
            <p className="mt-4 text-xs sm:text-sm md:text-[15px] text-slate-600 leading-relaxed max-w-xl mx-auto">
              {isEn
                ? "Precision-designed, engineered to the highest code standards, and proven to deliver real business impact."
                : "Dirancang presisi, direkayasa dengan standar kode tertinggi, dan terbukti menghasilkan dampak bisnis nyata."}
            </p>
          </Reveal>
        </div>

        {/* 2. GRID KARTU PRODUK UNGGULAN (maks. 9 di web, 3 di mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {visibleSolutions.map((item, index) => (
            <Reveal
              key={item.id}
              delay={(index % 3) * 120}
              y={24}
              // Mobile: hanya 3 kartu pertama; sisanya tampil mulai tablet (md).
              className={`h-full ${index >= MOBILE_SOLUTIONS ? "hidden md:block" : ""}`}
            >
              <SolutionCard item={item} isEn={isEn} />
            </Reveal>
          ))}
        </div>

        {/* 3. Tautan ke halaman solusi (khusus mobile, karena di web semua kartu sudah tampil) */}
        <Reveal y={10} delay={200} className="md:hidden">
          <div className="mt-10 sm:mt-12 flex justify-center">
            <Link
              href={`/${lang}/solusi`}
              className="group inline-flex items-center gap-2 rounded-full border-2 border-[#0f172a] bg-white px-6 py-3 text-sm font-bold text-[#0f172a] shadow-[3px_3px_0_#0f172a] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f2fbef]"
            >
              <span>{isEn ? "See Other Solutions" : "Lihat Solusi Lainnya"}</span>
              <ArrowRight className="size-4 text-[#45a02e] transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
