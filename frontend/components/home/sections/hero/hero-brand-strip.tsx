"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useLanguage } from "@/lib/i18n";

const FOUNDING_YEAR = 2021;
const CURRENT_YEAR = 2026;
const EXPERIENCE_YEARS = CURRENT_YEAR - FOUNDING_YEAR;
const SECTION_EASE = [0.22, 1, 0.36, 1] as const;
const SECTION_VIEWPORT = { once: true, amount: 0.18 } as const;

const OFFICE_PHOTOS = [
  {
    src: "/images/hd/brand/bidtech-real-office.webp",
    gridClass: "col-span-6",
    objectClass: "object-center",
    captionId: "Suasana Kantor & Tim Developer BidTech",
    captionEn: "BidTech Office & Engineering Team",
    altId: "Suasana kantor BidTech dengan tim developer bekerja",
    altEn: "BidTech office atmosphere with engineering team at work",
  },
  {
    src: "/images/hd/brand/bidtech-real-office-2.webp",
    gridClass: "col-span-6",
    objectClass: "object-center",
    captionId: "Ruang Operasional & Tim Kreatif BidTech",
    captionEn: "BidTech Operations & Creative Workspace",
    altId: "Ruang operasional dan tim BidTech sedang bekerja di kantor",
    altEn: "BidTech operations and team working at the office",
  },
  {
    src: "/images/hd/brand/bidtech-real-semestapro.webp",
    gridClass: "col-span-4",
    objectClass: "object-[50%_58%]",
    captionId: "Serah Terima & Demo Klien SemestaPro",
    captionEn: "Client Handover & Demo — SemestaPro",
    altId: "Tim BidTech saat serah terima proyek bersama klien SemestaPro",
    altEn: "BidTech team during project handover with SemestaPro client",
  },
  {
    src: "/images/hd/brand/bidtech-real-mou-ibn.webp",
    gridClass: "col-span-4",
    objectClass: "object-[50%_48%]",
    captionId: "Kerja Sama Indobaru Nasional",
    captionEn: "Partnership with Indobaru Nasional",
    altId: "Penandatanganan kerja sama BidTech bersama Institut Teknologi & Bisnis Indobaru Nasional",
    altEn: "BidTech partnership signing with Indobaru Nasional Institute",
  },
  {
    src: "/images/hd/brand/bidtech-real-meeting.webp",
    gridClass: "col-span-4",
    objectClass: "object-center",
    captionId: "Diskusi & Review Proyek Klien",
    captionEn: "Client Project Review Session",
    altId: "Sesi diskusi dan review proyek tim BidTech bersama klien",
    altEn: "BidTech team project review meeting with client",
  },
] as const;

type AnimatedNumberProps = {
  to: number;
  duration?: number;
  active: boolean;
};

function AnimatedNumber({ to, duration = 950, active }: AnimatedNumberProps) {
  const [value, setValue] = useState(to);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!active || hasAnimated.current) return;
    hasAnimated.current = true;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(to * eased));
      if (progress < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, duration, to]);

  return <span className="tabular-nums">{value}</span>;
}

type StatItem = {
  id: string;
  value: number;
  suffix: string;
  label: string;
};

export function HeroBrandStrip() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const reduceMotion = useReducedMotion();

  const sectionRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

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
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const stats: StatItem[] = [
    {
      id: "years",
      value: EXPERIENCE_YEARS,
      suffix: "+",
      label: isEn ? "Years of Experience" : "Tahun Pengalaman",
    },
    {
      id: "offices",
      value: 2,
      suffix: "",
      label: isEn ? "Offices · Jakarta & Batam" : "Kantor · Jakarta & Batam",
    },
    {
      id: "turnkey",
      value: 100,
      suffix: "%",
      label: isEn ? "Turnkey, Ready to Use" : "Terima Beres, Tinggal Pakai",
    },
    {
      id: "support",
      value: 24,
      suffix: "/7",
      label: isEn ? "Support · 99.9% Uptime" : "Support · Uptime 99.9%",
    },
  ];

  const sectionLabel = isEn
    ? `Over ${EXPERIENCE_YEARS} Years Building Business Digital Solutions`
    : `Lebih dari ${EXPERIENCE_YEARS} Tahun Membangun Solusi Digital Bisnis`;

  return (
    <div
      ref={sectionRef}
      aria-label={sectionLabel}
      className="relative z-20 overflow-hidden border-b-[1.5px] border-[#0f172a] bg-[#fafaf8] py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[0.86fr_1.14fr] items-center gap-10 lg:gap-12 xl:gap-16">
          {/* KOLOM KIRI */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SECTION_VIEWPORT}
            transition={{ duration: 0.55, ease: SECTION_EASE }}
            className="flex flex-col items-start text-left max-w-[460px]"
          >
            <div className="mb-4 inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-block size-2.5 shrink-0 border-[1.5px] border-[#0f172a] bg-[#45a02e] shadow-[2px_2px_0_#0f172a]"
              />
              <span className="font-[family-name:var(--font-inter),sans-serif] text-[11px] font-bold uppercase tracking-[0.1em] text-[#475569]">
                {isEn ? "BidTech Track Record" : "Rekam Jejak BidTech"}
              </span>
            </div>

            <h2 className="font-[family-name:var(--font-inter),sans-serif] text-[30px] sm:text-[36px] xl:text-[42px] font-bold leading-[1.14] tracking-[-0.028em] text-[#0f172a]">
              {isEn ? (
                <>
                  Over <span className="text-[#45a02e]">{EXPERIENCE_YEARS} Years</span>
                  <span className="block">Building Business</span>
                  <span className="block">Digital Solutions</span>
                </>
              ) : (
                <>
                  Lebih dari <span className="text-[#45a02e]">{EXPERIENCE_YEARS} Tahun</span>
                  <span className="block">Membangun Solusi</span>
                  <span className="block">Digital Bisnis</span>
                </>
              )}
            </h2>

            <p className="mt-4 sm:mt-5 text-[14.5px] sm:text-[15.5px] leading-[1.68] text-[#475569]">
              {isEn
                ? `Operating since ${FOUNDING_YEAR} with official offices in Jakarta & Batam, we deliver turnkey web platforms, mobile apps, and business systems—fully managed so your team simply uses them.`
                : `Beroperasi sejak ${FOUNDING_YEAR} dengan kantor resmi di Jakarta & Batam, kami menghadirkan website, aplikasi mobile, dan sistem bisnis terima beres—tanpa ribet teknis, tim Anda tinggal pakai.`}
            </p>

            <div className="mt-6 sm:mt-8">
              <Link
                href={`/${lang}/kontak`}
                className="neo-btn group inline-flex items-center gap-2.5 rounded-full bg-white hover:bg-[#f2fbef] px-6 py-3 text-[14px] font-bold text-[#0f172a]"
              >
                <span>{isEn ? "Free Consultation" : "Konsultasi Gratis"}</span>
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>

          {/* KOLOM KANAN: Kolase 4 foto asli BidTech interaktif (Opsi A: memanjang saat ditekan) + baris angka */}
          <div className="relative flex w-full flex-col gap-5 sm:gap-6">
            {/* Kolase 4 foto asli BidTech */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={SECTION_VIEWPORT}
              transition={{ duration: 0.55, delay: 0.06, ease: SECTION_EASE }}
              className={`relative grid gap-2.5 sm:gap-3.5 ${
                expandedIndex !== null
                  ? "grid-cols-4 grid-rows-[2.8fr_1fr] h-[410px] sm:h-[490px]"
                  : "grid-cols-12 grid-rows-2 h-[330px] sm:h-[400px]"
              }`}
            >
              {(expandedIndex !== null
                ? [
                    { photo: OFFICE_PHOTOS[expandedIndex], originalIndex: expandedIndex },
                    ...OFFICE_PHOTOS.map((photo, originalIndex) => ({ photo, originalIndex })).filter(
                      (item) => item.originalIndex !== expandedIndex,
                    ),
                  ]
                : OFFICE_PHOTOS.map((photo, originalIndex) => ({ photo, originalIndex }))
              ).map(({ photo, originalIndex }) => {
                const isExpanded = expandedIndex === originalIndex;
                const spanClass =
                  expandedIndex !== null
                    ? isExpanded
                      ? "col-span-4"
                      : ""
                    : photo.gridClass;

                return (
                  <motion.button
                    key={photo.src}
                    type="button"
                    layout={!reduceMotion}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { duration: 0.34, ease: SECTION_EASE }
                    }
                    onClick={() =>
                      setExpandedIndex((prev) =>
                        prev === originalIndex ? null : originalIndex,
                      )
                    }
                    aria-expanded={isExpanded}
                    aria-label={
                      isExpanded
                        ? isEn
                          ? `Collapse ${photo.altEn}`
                          : `Perkecil ${photo.altId}`
                        : isEn
                          ? `Expand ${photo.altEn}`
                          : `Perbesar ${photo.altId}`
                    }
                    className={`group relative overflow-hidden rounded-[16px] border-2 border-[#0f172a] shadow-[4px_5px_0_#0f172a] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#45a02e] focus-visible:ring-offset-2 ${
                      isExpanded ? "bg-[#0f172a]" : "bg-[#e8f5e4]"
                    } ${spanClass}`}
                  >
                    {/* Latar blur halus saat expanded agar foto portrait maupun landscape tampil utuh 100% tanpa terpotong */}
                    {isExpanded ? (
                      <Image
                        src={photo.src}
                        alt=""
                        aria-hidden="true"
                        fill
                        sizes="(min-width: 1024px) 660px, 95vw"
                        className="object-cover scale-110 blur-xl opacity-45 pointer-events-none select-none"
                      />
                    ) : null}

                    <Image
                      src={photo.src}
                      alt={isEn ? photo.altEn : photo.altId}
                      fill
                      sizes={
                        isExpanded
                          ? "(min-width: 1024px) 660px, 95vw"
                          : "(min-width: 1024px) 380px, 55vw"
                      }
                      className={
                        isExpanded
                          ? "relative z-10 object-contain select-none"
                          : `object-cover transition-transform duration-300 group-hover:scale-103 motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${photo.objectClass}`
                      }
                    />
                    {isExpanded ? (
                      <>
                        <span className="absolute left-3 top-3 z-20 inline-flex items-center gap-1 rounded-full border-[1.5px] border-[#0f172a] bg-[#a3e635] px-2.5 py-1 text-[10.5px] font-bold text-[#0f172a] shadow-[2px_2px_0_#0f172a]">
                          <span>{isEn ? "Close" : "Tutup"}</span>
                          <X className="size-3 stroke-[2.6]" aria-hidden="true" />
                        </span>
                        <span className="absolute bottom-2.5 left-3 z-20 max-w-[calc(100%-1.5rem)] truncate rounded-full border-[1.5px] border-[#0f172a] bg-white/95 px-3 py-1 text-[11px] font-bold text-[#0f172a] shadow-[2px_2px_0_#0f172a]">
                          {isEn ? photo.captionEn : photo.captionId}
                        </span>
                      </>
                    ) : null}
                  </motion.button>
                );
              })}
              <svg
                aria-hidden="true"
                viewBox="0 0 48 48"
                fill="none"
                className="pointer-events-none absolute -right-3 -top-5 z-10 size-10 sm:-right-4 sm:size-12"
              >
                <path d="M25.5 5.5L29 16L39.5 11.5L34.5 21.5L45 25.5L34.5 29.5L39.5 39.5L29 35L25.5 45.5L21 35L10.5 39.5L15.5 29.5L5.5 25.5L15.5 21.5L10.5 11.5L21 16L25.5 5.5Z" fill="#0f172a" />
                <path d="M23.5 3.5L27 14L37.5 9.5L32.5 19.5L43 23.5L32.5 27.5L37.5 37.5L27 33L23.5 43.5L19 33L8.5 37.5L13.5 27.5L3.5 23.5L13.5 19.5L8.5 9.5L19 14L23.5 3.5Z" fill="#facc15" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
              </svg>
              <svg
                aria-hidden="true"
                viewBox="0 0 36 36"
                fill="none"
                className="pointer-events-none absolute -bottom-4 -left-3 z-10 size-8 sm:size-9"
              >
                <g transform="rotate(-14 18 18)">
                  <rect x="8.5" y="8.5" width="21" height="21" rx="2" fill="#0f172a" />
                  <rect x="6" y="6" width="21" height="21" rx="2" fill="#a3e635" stroke="#0f172a" strokeWidth="2" />
                </g>
              </svg>
              <svg
                aria-hidden="true"
                viewBox="0 0 52 20"
                fill="none"
                className="pointer-events-none absolute -bottom-5 right-8 hidden h-auto w-12 text-[#0f172a] sm:block"
              >
                <path d="M3 14L13 5L24 15L36 5L49 14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <svg
                aria-hidden="true"
                viewBox="0 0 14 14"
                fill="none"
                className="pointer-events-none absolute -left-5 top-10 hidden size-3.5 text-[#94a3b8] sm:block"
              >
                <path d="M7 1V13M1 7H13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </motion.div>
            {/* Baris angka */}
            <motion.dl
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SECTION_VIEWPORT}
              transition={{ duration: 0.55, delay: 0.22, ease: SECTION_EASE }}
              className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4"
            >
              {stats.map((stat) => (
                <div key={stat.id} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 inline-block h-9 w-1 shrink-0 rounded-full bg-[#45a02e]"
                  />
                  <div className="min-w-0">
                    <dd className="font-[family-name:var(--font-inter),sans-serif] text-[28px] sm:text-[30px] font-bold leading-none tracking-[-0.02em] text-[#0f172a]">
                      <AnimatedNumber to={stat.value} active={inView} />
                      {stat.suffix}
                    </dd>
                    <dt className="mt-1.5 text-[11.5px] font-medium leading-snug text-[#64748b]">
                      {stat.label}
                    </dt>
                  </div>
                </div>
              ))}
            </motion.dl>
          </div>
        </div>
      </div>
    </div>
  );
}
