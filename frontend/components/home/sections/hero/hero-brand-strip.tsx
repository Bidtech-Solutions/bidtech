"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/animations/reveal";
import { SplitText } from "@/components/react-bits";
import { FEATURED_SOLUTIONS_DATA } from "@/lib/data/featured-solutions";
import { SOLUTIONS_DATA } from "@/lib/data/solutions-carousel";
import { useLanguage } from "@/lib/i18n";
import {
  BentoExperienceIcon,
  BentoInHouseIcon,
  BentoScalableIcon,
  BentoSolutionsIcon,
} from "./hero-bento-illustrations";

const FOUNDING_YEAR = 2021;
const CURRENT_YEAR = 2026;
const EXPERIENCE_YEARS = CURRENT_YEAR - FOUNDING_YEAR;
const BENTO_EASE = [0.22, 1, 0.36, 1] as const;
const BENTO_VIEWPORT = { once: true, amount: 0.18 } as const;

interface AnimatedNumberProps {
  from?: number;
  to: number;
  duration?: number;
  active: boolean;
}

function AnimatedNumber({
  from = 0,
  to,
  duration = 1000,
  active,
}: AnimatedNumberProps) {
  const [value, setValue] = useState(to);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!active || hasAnimated.current) return;
    hasAnimated.current = true;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(from + (to - from) * eased));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, duration, from, to]);

  return <span className="tabular-nums">{value}</span>;
}

export function HeroBrandStrip() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const reduceMotion = useReducedMotion();

  const sectionRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const projectCount = FEATURED_SOLUTIONS_DATA.length;
  const serviceCount = SOLUTIONS_DATA.length;

  const bullets = isEn
    ? [
        `Operating consistently and reliably since ${FOUNDING_YEAR}`,
        "Clean, secure code with full IP ownership",
        "Dedicated technical support & ongoing maintenance",
      ]
    : [
        `Beroperasi konsisten dan terpercaya sejak ${FOUNDING_YEAR}`,
        "Kode rapi, aman, & hak cipta penuh milik Anda",
        "Pendampingan teknis dan maintenance berkelanjutan",
      ];

  const subMetrics = [
    {
      id: "years",
      count: EXPERIENCE_YEARS,
      suffix: "+",
      unit: isEn ? "Years" : "Tahun",
      caption: isEn ? `Building since ${FOUNDING_YEAR}` : `Berkarya sejak ${FOUNDING_YEAR}`,
      duration: 950,
    },
    {
      id: "projects",
      count: projectCount,
      suffix: "+",
      unit: isEn ? "Projects" : "Proyek",
      caption: isEn ? "Live active implementations" : "Implementasi aktif & live",
      duration: 1100,
    },
    {
      id: "services",
      count: serviceCount,
      suffix: "",
      unit: isEn ? "Services" : "Layanan",
      caption: "ERP, CRM, Mobile & Web",
      duration: 900,
    },
  ];

  return (
    <div
      ref={sectionRef}
      aria-label={
        isEn
          ? `Over ${EXPERIENCE_YEARS} Years Engineering Business Digital Solutions`
          : `Lebih dari ${EXPERIENCE_YEARS} Tahun Membangun Solusi Digital Bisnis`
      }
      className="relative z-20 overflow-hidden border-b border-slate-200/80 bg-white py-10 sm:py-12 lg:py-16"
    >
      {/* Subtle curved decorative lines matching BidTech clean light aesthetic */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1200 720"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-60 155 C240 120, 480 235, 760 280 C980 315, 1120 380, 1260 440"
          stroke="#49ad00"
          strokeOpacity="0.11"
          strokeWidth="1.6"
        />
        <path
          d="M-80 620 C220 560, 460 520, 740 560 C970 592, 1120 545, 1270 495"
          stroke="#49ad00"
          strokeOpacity="0.10"
          strokeWidth="1.5"
        />
        <path
          d="M-40 675 C140 645, 290 670, 420 715"
          stroke="#49ad00"
          strokeOpacity="0.18"
          strokeWidth="1.5"
          strokeDasharray="5 5"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Centered Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-8 sm:mb-10">
          <SplitText
            as="h2"
            className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-2xl sm:text-3xl lg:text-[36px] font-extrabold tracking-[-0.025em] text-slate-900 leading-[1.2]"
            segments={
              isEn
                ? [
                    { text: "Over" },
                    {
                      text: `${EXPERIENCE_YEARS} Years Engineering`,
                      className:
                        "bg-gradient-to-r from-[#45a02e] via-[#49ad00] to-[#2e851b] bg-clip-text text-transparent",
                    },
                    { text: "Business Digital Solutions" },
                  ]
                : [
                    { text: "Lebih dari" },
                    {
                      text: `${EXPERIENCE_YEARS} Tahun Membangun`,
                      className:
                        "bg-gradient-to-r from-[#45a02e] via-[#49ad00] to-[#2e851b] bg-clip-text text-transparent",
                    },
                    { text: "Solusi Digital Bisnis" },
                  ]
            }
          />
          <Reveal y={12} delay={100}>
            <p className="mt-3 text-xs sm:text-sm lg:text-[15px] text-slate-500 leading-relaxed max-w-xl mx-auto">
              {isEn
                ? `Since ${FOUNDING_YEAR}, BidTech has helped companies build clean, secure, and scalable systems for real operational growth.`
                : `Sejak ${FOUNDING_YEAR}, BidTech membantu perusahaan merancang sistem yang rapi, aman, dan siap mendukung pertumbuhan operasional.`}
            </p>
          </Reveal>
        </div>

        {/* ROW 1: Asymmetric 12-Col Bento (col-span-5 + col-span-7) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          {/* CARD 1: Primary Brand Green Gradient Card — Slide from Left */}
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -56, scale: 0.98 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={BENTO_VIEWPORT}
            transition={{ duration: 0.7, delay: 0.05, ease: BENTO_EASE }}
            className="lg:col-span-5 h-full"
          >
            <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] bg-gradient-to-br from-[#49ad00] via-[#3a9216] to-[#1d5e19] p-6 sm:p-7 text-white shadow-[0_14px_36px_rgba(46,133,27,0.26)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_42px_rgba(46,133,27,0.32)]">
              {/* Subtle inner geometric arc */}
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 420 380"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="315"
                  cy="95"
                  r="165"
                  stroke="#ffffff"
                  strokeOpacity="0.16"
                  strokeWidth="1.3"
                  strokeDasharray="4 5"
                />
                <circle cx="70" cy="340" r="120" fill="#a3e635" fillOpacity="0.12" />
              </svg>

              <div className="relative z-10">
                <div className="flex items-start gap-3.5">
                  <BentoExperienceIcon className="size-12 shrink-0 drop-shadow-[0_6px_14px_rgba(15,48,14,0.28)] transition-transform duration-300 group-hover:scale-105" />
                  <h3 className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-lg sm:text-[19px] font-bold leading-snug tracking-[-0.015em]">
                    <AnimatedNumber to={EXPERIENCE_YEARS} duration={950} active={inView} />+{" "}
                    {isEn
                      ? "Years of Digital Engineering Experience"
                      : "Tahun Pengalaman Rekayasa Digital"}
                  </h3>
                </div>

                <p className="mt-3.5 text-xs sm:text-[13px] text-white/85 leading-relaxed">
                  {isEn
                    ? "More than just writing code, we make sure your business systems stay fast, reliable, and built for the long haul."
                    : "Bukan sekadar membuat aplikasi, kami memastikan sistem bisnis Anda berjalan stabil untuk jangka panjang."}
                </p>

                <ul className="mt-4 space-y-2.5 text-xs sm:text-[13px] font-medium text-white/95">
                  {bullets.map((point) => (
                    <li key={point} className="flex items-center gap-2.5">
                      <span className="flex size-4.5 shrink-0 items-center justify-center rounded-full bg-white/20">
                        <Check className="size-3 text-white stroke-[3]" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 mt-5 pt-4 border-t border-white/20">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-white/70">
                  {isEn ? "Added Value" : "Nilai Lebih"}
                </p>
                <p className="mt-1 font-[family-name:var(--font-plus-jakarta),sans-serif] text-sm sm:text-[15px] font-bold text-white">
                  {isEn
                    ? "Proven, Secure, & Built to Scale"
                    : "Teruji, Aman, & Siap Skalasi"}
                </p>
              </div>
            </div>
          </motion.div>

          {/* CARD 2: White Elevated Card + 3 Soft Metric Sub-Cards — Slide from Right */}
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 56, scale: 0.98 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={BENTO_VIEWPORT}
            transition={{ duration: 0.7, delay: 0.15, ease: BENTO_EASE }}
            className="lg:col-span-7 h-full"
          >
            <div className="group flex h-full flex-col justify-between rounded-[22px] border border-slate-200/80 bg-white p-6 sm:p-7 shadow-[0_8px_32px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#49ad00]/40 hover:shadow-[0_12px_36px_rgba(69,160,46,0.09)]">
              <div>
                <BentoSolutionsIcon className="size-12 transition-transform duration-300 group-hover:scale-105" />

                <h3 className="mt-5 font-[family-name:var(--font-plus-jakarta),sans-serif] text-lg sm:text-[21px] font-bold tracking-[-0.02em] text-slate-900 leading-snug">
                  {isEn
                    ? "Real Track Record & Integrated Solutions"
                    : "Rekam Jejak Nyata & Solusi Terintegrasi"}
                </h3>
                <p className="mt-2 text-xs sm:text-[13.5px] text-slate-500 leading-relaxed max-w-lg">
                  {isEn
                    ? "Engineered around your company's actual workflow so teams adopt it effortlessly and gain measurable efficiency."
                    : "Dirancang mengikuti alur kerja perusahaan Anda agar cepat diadopsi tim dan berdampak langsung pada efisiensi."}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {subMetrics.map((metric, index) => (
                  <motion.div
                    key={metric.id}
                    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={BENTO_VIEWPORT}
                    transition={{
                      duration: 0.45,
                      delay: 0.3 + index * 0.08,
                      ease: BENTO_EASE,
                    }}
                    className="rounded-2xl border border-[#49ad00]/12 bg-[#f5faf3] p-4"
                  >
                    <p className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-base sm:text-lg font-extrabold tracking-[-0.02em] text-[#388e22]">
                      <AnimatedNumber
                        to={metric.count}
                        duration={metric.duration}
                        active={inView}
                      />
                      {metric.suffix} {metric.unit}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 leading-snug">
                      {metric.caption}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* ROW 2: Balanced 2-Column Clean White Cards — Slide from Left & Right */}
        <div className="mt-4 sm:mt-5 grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 items-stretch">
          {/* CARD 3: Bottom Left — Slide from Left */}
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -56, scale: 0.98 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={BENTO_VIEWPORT}
            transition={{ duration: 0.68, delay: 0.22, ease: BENTO_EASE }}
            className="h-full"
          >
            <div className="group flex h-full items-start gap-4 rounded-[22px] border border-slate-200/80 bg-white p-5 sm:p-6 shadow-[0_8px_30px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#49ad00]/40 hover:shadow-[0_12px_32px_rgba(69,160,46,0.08)]">
              <BentoInHouseIcon className="size-12 shrink-0 transition-transform duration-300 group-hover:scale-105" />
              <div>
                <h3 className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-base sm:text-[17px] font-bold text-slate-900 leading-snug">
                  {isEn
                    ? "Built Directly by In-House Engineers"
                    : "Dikerjakan Langsung Tim In-House"}
                </h3>
                <p className="mt-1.5 text-xs sm:text-[13.5px] text-slate-500 leading-relaxed">
                  {isEn
                    ? "From business analysis and UI/UX design to engineering and launch, handled directly by our permanent team at BidTech Batam."
                    : "Dari riset alur bisnis, desain UI/UX, pengembangan, hingga rilis ditangani langsung oleh tim engineer tetap di kantor BidTech Batam."}
                </p>
              </div>
            </div>
          </motion.div>

          {/* CARD 4: Bottom Right — Slide from Right */}
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 56, scale: 0.98 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={BENTO_VIEWPORT}
            transition={{ duration: 0.68, delay: 0.32, ease: BENTO_EASE }}
            className="h-full"
          >
            <div className="group flex h-full items-start gap-4 rounded-[22px] border border-slate-200/80 bg-white p-5 sm:p-6 shadow-[0_8px_30px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#49ad00]/40 hover:shadow-[0_12px_32px_rgba(69,160,46,0.08)]">
              <BentoScalableIcon className="size-12 shrink-0 transition-transform duration-300 group-hover:scale-105" />
              <div>
                <h3 className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-base sm:text-[17px] font-bold text-slate-900 leading-snug">
                  {isEn
                    ? "Scalable Across Web, Android & iOS"
                    : "Skalabel di Web, Android & iOS"}
                </h3>
                <p className="mt-1.5 text-xs sm:text-[13.5px] text-slate-500 leading-relaxed">
                  {isEn
                    ? "Cloud-ready modular architecture flexible enough for new features, branches, or API integrations whenever your business scales."
                    : "Arsitektur modular siap cloud yang fleksibel ditambah fitur, cabang baru, atau integrasi API kapan saja seiring pertumbuhan bisnis Anda."}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
