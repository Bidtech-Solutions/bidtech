"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { SectionHeadingAccent } from "@/components/home/components/section-heading-accent";
import { SolutionCard } from "@/components/home/components/solution-card";
import { SplitText } from "@/components/react-bits";
import { FEATURED_SOLUTIONS_DATA } from "@/lib/data/featured-solutions";
import { useLanguage } from "@/lib/i18n";

const MAX_HOME_SOLUTIONS = 9;
const MVP_IDS = ["ayo-cuci", "sapa-kerja", "semestapro"];

const featuredMvpSolutions = MVP_IDS.flatMap((id) =>
  FEATURED_SOLUTIONS_DATA.filter((item) => item.id === id),
);
const otherSolutions = FEATURED_SOLUTIONS_DATA.filter((item) => !MVP_IDS.includes(item.id));
const homeSolutions = [...featuredMvpSolutions, ...otherSolutions].slice(0, MAX_HOME_SOLUTIONS);

const MVP_COUNT = featuredMvpSolutions.length;
const CAROUSEL_BUFFER = 2;
const SLIDE_DURATION = 400;
const carouselSolutions = [
  ...featuredMvpSolutions.slice(-CAROUSEL_BUFFER),
  ...featuredMvpSolutions,
  ...featuredMvpSolutions.slice(0, CAROUSEL_BUFFER),
];

const arrowClassName = "flex size-10 cursor-pointer items-center justify-center rounded-full border-2 border-[#0f172a] bg-white text-[#0f172a] transition hover:bg-[#f2fbef] active:scale-90";

function FeaturedSolutionsCarousel({ isEn }: { isEn: boolean }) {
  const [position, setPosition] = useState({ index: CAROUSEL_BUFFER, animate: false });
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const activeIndex = (position.index - CAROUSEL_BUFFER + MVP_COUNT) % MVP_COUNT;
  const isWrapping = position.index < CAROUSEL_BUFFER || position.index >= CAROUSEL_BUFFER + MVP_COUNT;

  function move(offset: number) {
    if (!offset) return;
    setPosition((current) => {
      if (current.index < CAROUSEL_BUFFER || current.index >= CAROUSEL_BUFFER + MVP_COUNT) return current;
      return { index: current.index + offset, animate: true };
    });
  }

  const normalizedIndex = CAROUSEL_BUFFER + activeIndex;
  useEffect(() => {
    if (!isWrapping) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => {
      setPosition({ index: normalizedIndex, animate: false });
    }, reducedMotion ? 0 : SLIDE_DURATION + 50);
    return () => window.clearTimeout(timer);
  }, [isWrapping, normalizedIndex]);

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    const end = event.changedTouches[0];
    if (!start || !end) return;

    const dx = start.x - end.clientX;
    const dy = start.y - end.clientY;
    if (Math.abs(dx) >= 40 && Math.abs(dx) >= Math.abs(dy) * 1.2) {
      move(dx > 0 ? 1 : -1);
    }
  }

  return (
    <div className="-mx-4 sm:-mx-6 md:hidden" aria-label={isEn ? "Featured MVP apps" : "Aplikasi MVP unggulan"} role="region">
      <div
        className="relative w-full overflow-clip [--card-w:300px] [touch-action:pan-y_pinch-zoom] sm:[--card-w:330px]"
        onTouchStart={(event) => {
          const touch = event.touches[0];
          touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
        }}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => { touchStart.current = null; }}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white via-white/85 to-transparent before:absolute before:inset-0 before:backdrop-blur-md before:[mask-image:linear-gradient(to_right,black,transparent)] sm:w-20" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white via-white/85 to-transparent before:absolute before:inset-0 before:backdrop-blur-md before:[mask-image:linear-gradient(to_left,black,transparent)] sm:w-20" />
        <div
          className={`relative left-1/2 flex items-stretch py-2 motion-reduce:transition-none ${position.animate ? "transition-transform duration-[400ms] ease-[cubic-bezier(0.25,1,0.5,1)]" : ""}`}
          style={{ transform: `translateX(calc(-1 * (${position.index} + 0.5) * var(--card-w)))` }}
          onTransitionEnd={(event) => {
            if (event.target === event.currentTarget && event.propertyName === "transform" && isWrapping) {
              setPosition({ index: normalizedIndex, animate: false });
            }
          }}
        >
          {carouselSolutions.map((item, index) => {
            const offset = index - position.index;
            return (
              <div key={`${item.id}-${index}`} className="relative w-[var(--card-w)] shrink-0 px-2.5">
                <div inert={offset !== 0} className={`h-full transition-transform duration-300 motion-reduce:transition-none ${offset === 0 ? "" : "scale-[0.94]"}`}>
                  <SolutionCard item={item} isEn={isEn} />
                </div>
                {Math.abs(offset) === 1 && (
                  <button type="button" tabIndex={-1} aria-label={item.title} onClick={() => move(offset)} className="absolute inset-0 cursor-pointer" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button type="button" onClick={() => move(-1)} aria-label={isEn ? "Previous" : "Sebelumnya"} className={arrowClassName}>
          <ChevronLeft className="size-4" />
        </button>
        <div className="flex items-center gap-1.5">
          {featuredMvpSolutions.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                const offset = index - activeIndex;
                move(Math.abs(offset) > MVP_COUNT / 2 ? offset - Math.sign(offset) * MVP_COUNT : offset);
              }}
              aria-label={item.title}
              aria-current={index === activeIndex ? "true" : undefined}
              className="group/dot flex h-6 min-w-5 cursor-pointer items-center justify-center"
            >
              <span className={`block rounded-full border-[1.5px] border-[#0f172a] transition-all duration-300 motion-reduce:transition-none ${index === activeIndex ? "h-2.5 w-6 bg-[#45a02e]" : "size-2.5 bg-white group-hover/dot:bg-[#f2fbef]"}`} />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => move(1)} aria-label={isEn ? "Next" : "Berikutnya"} className={arrowClassName}>
          <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  );
}

export function FeaturedSolutionsSection() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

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

        <FeaturedSolutionsCarousel isEn={isEn} />

        <div className="hidden items-stretch md:grid md:grid-cols-2 md:gap-6 lg:grid-cols-3 lg:gap-7">
          {homeSolutions.map((item, index) => (
            <Reveal
              key={item.id}
              delay={(index % 3) * 120}
              y={24}
              className="min-w-0"
            >
              <SolutionCard item={item} isEn={isEn} />
            </Reveal>
          ))}
        </div>

        {/* 3. Tautan ke halaman solusi (khusus mobile, karena di web semua kartu sudah tampil) */}
        <Reveal y={10} delay={200} className="md:hidden">
          <div className="mt-6 flex justify-center">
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
