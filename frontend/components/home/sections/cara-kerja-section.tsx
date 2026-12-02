"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/animations/reveal";
import { SectionHeadingAccent } from "@/components/home/components/section-heading-accent";
import { SplitText } from "@/components/react-bits";
import { useLanguage } from "@/lib/i18n";

const EASE = [0.22, 1, 0.36, 1] as const;

type StepItem = {
  num: string;
  panelTitle: string;
  panelDesc: string;
  stepTitle: string;
  stepDesc: string;
  image: string;
  frameBg: string;
};

export function CaraKerjaSection() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const reduceMotion = useReducedMotion();
  // Mulai dari Langkah 1 secara default
  const [activeStep, setActiveStep] = useState(0);

  const steps: StepItem[] = [
    {
      num: "1",
      panelTitle: isEn ? "Casual Chat, Zero IT Jargon." : "Cerita Santai, Tanpa Bahasa IT.",
      panelDesc: isEn
        ? "Chat via WhatsApp or meet us in Batam & Jakarta. We listen to your workflow pain points and map out the right solution."
        : "Chat lewat WhatsApp atau ketemu langsung di Batam & Jakarta. Kami dengarkan kendala usaha Anda dan carikan solusi terbaik.",
      stepTitle: isEn
        ? "Free Consultation via WA or In-Person"
        : "Ngobrol Gratis Lewat WA atau Tatap Muka",
      stepDesc: isEn
        ? "Share your operational bottlenecks without confusing technical terms. Free 15-minute initial consultation in Batam & Jakarta."
        : "Ceritakan masalah operasional usaha Anda tanpa istilah teknis yang membingungkan. Konsultasi awal 15 menit gratis di Batam & Jakarta.",
      image: "/images/hd/cara-kerja/cara-kerja-step1-chat.webp",
      frameBg: "bg-[#e9f8ec]",
    },
    {
      num: "2",
      panelTitle: isEn ? "Not Tech-Savvy? No Worries." : "Tidak Paham IT? Tenang Saja.",
      panelDesc: isEn
        ? "Simply tell us the manual work slowing your team down. BidTech handles everything until your system launches ready to use."
        : "Cukup ceritakan kendala kerja manual di usaha Anda. Tim BidTech yang urus sisanya sampai sistem meluncur siap pakai.",
      stepTitle: isEn
        ? "We Build the System to Fit Your Workflow"
        : "Kami Bangunkan Sistem Sesuai Alur Kerja Anda",
      stepDesc: isEn
        ? "Websites, mobile apps, POS, or inventory systems tailored to your team's real habits so daily work feels effortless."
        : "Website, aplikasi HP, kasir, atau sistem stok dirancang khusus mengikuti kebiasaan kerja tim Anda agar praktis dan nyaman dipakai.",
      image: "/images/hd/cara-kerja/cara-kerja-step2-workflow.webp",
      frameBg: "bg-[#e3faeb]",
    },
    {
      num: "3",
      panelTitle: isEn ? "Turnkey Launch & Full Support." : "Siap Pakai & Didampingi Penuh.",
      panelDesc: isEn
        ? "Once live, our team trains your staff hands-on until confident and stays ready whenever maintenance support is needed."
        : "Setelah sistem meluncur, tim kami latih karyawan Anda sampai lancar plus perawatan rutin kapan pun dibutuhkan.",
      stepTitle: isEn
        ? "Turnkey Delivery, Training & Full Support"
        : "Terima Beres, Diajari & Didampingi Penuh",
      stepDesc: isEn
        ? "Your platform launches ready for daily ops, your staff is trained until confident, backed by ongoing maintenance support anytime."
        : "Sistem langsung meluncur siap pakai, karyawan Anda kami latih sampai lancar, plus dukungan perawatan rutin kapan pun dibutuhkan.",
      image: "/images/hd/cara-kerja/cara-kerja-step3-training.webp",
      frameBg: "bg-[#ebfdf3]",
    },
  ];

  const current = steps[activeStep] ?? steps[0];

  return (
    <section
      id="cara-kerja"
      className="landing-panel cv-auto relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24 border-y border-slate-200/80"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center mb-12 sm:mb-14">
          <SplitText
            as="h2"
            className="font-[family-name:var(--font-inter),sans-serif] text-2xl sm:text-3xl lg:text-[40px] font-bold tracking-[-0.025em] text-[#0f172a] leading-tight"
            segments={
              isEn
                ? [
                    { text: "The Easy Way to Digitize" },
                    { text: "Your Business", className: "text-[#45a02e]" },
                  ]
                : [
                    { text: "Cara Mudah Digitalkan" },
                    { text: "Bisnis Anda", className: "text-[#45a02e]" },
                  ]
            }
          />
          <SectionHeadingAccent className="mt-3.5" />
          <Reveal y={12} delay={90}>
            <p className="mt-4 text-xs sm:text-sm md:text-[15px] text-slate-600 leading-relaxed max-w-xl mx-auto">
              {isEn
                ? "No IT background needed. Just tell us the manual work slowing your team down—BidTech handles the rest."
                : "Tidak perlu paham IT. Cukup ceritakan kendala kerja manual di usaha Anda, sisanya tim BidTech yang bereskan."}
            </p>
          </Reveal>
        </div>

        {/* 2-Column Layout: Kartu Visual Kiri (Ukuran Tetap) + Timeline 1-2-3 Kanan */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-14">
          {/* LEFT: Kartu Neo-Brutalism Putih dengan Dimensi Tetap (tidak bergeser saat ganti langkah) */}
          <div className="lg:col-span-6">
            <div className="rounded-[20px] border-2 border-[#0f172a] bg-white p-6 sm:p-7 shadow-[5px_6px_0_#0f172a]">
              {/* Area Teks Terkunci Tinggi agar Kartu Tidak Pernah Berubah Ukuran */}
              <div className="flex min-h-[88px] sm:min-h-[92px] flex-col justify-center text-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: EASE }}
                  >
                    <h3 className="font-[family-name:var(--font-inter),sans-serif] text-lg sm:text-[21px] font-bold tracking-[-0.02em] text-[#0f172a] leading-snug">
                      {current.panelTitle}
                    </h3>
                    <p className="mx-auto mt-2 max-w-[430px] text-xs sm:text-[13.5px] leading-[1.58] text-slate-600 line-clamp-2">
                      {current.panelDesc}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bingkai Dalam Tetap (Fixed 16:9) — Semua Ilustrasi Pre-mounted Crossfade Tanpa Kedip */}
              <div
                className={`relative mt-5 aspect-[16/9] w-full overflow-hidden rounded-[14px] border-[1.5px] border-[#0f172a] transition-colors duration-200 ${current.frameBg}`}
              >
                {steps.map((step, index) => {
                  const isVisible = index === activeStep;
                  return (
                    <div
                      key={step.num}
                      aria-hidden={!isVisible}
                      className={`absolute inset-0 transition-opacity duration-250 motion-reduce:transition-none ${
                        isVisible ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                      }`}
                    >
                      <Image
                        src={step.image}
                        alt={step.panelTitle}
                        fill
                        sizes="(max-width: 1024px) 100vw, 520px"
                        className="object-contain p-2 sm:p-3 select-none"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: Clean Vertical Timeline 1 - 2 - 3 dengan Garis Putus-Putus */}
          <div className="lg:col-span-6 flex flex-col">
            {steps.map((step, index) => {
              const isActive = activeStep === index;
              const isLast = index === steps.length - 1;

              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  aria-pressed={isActive}
                  className="group flex w-full items-stretch gap-4 sm:gap-5 text-left cursor-pointer focus-visible:outline-none"
                >
                  {/* Kolom Lingkaran Nomor + Garis Putus-Putus */}
                  <div className="flex shrink-0 flex-col items-center">
                    <span
                      className={`flex size-10 sm:size-11 shrink-0 items-center justify-center rounded-full border-2 border-[#0f172a] font-[family-name:var(--font-inter),sans-serif] text-sm sm:text-[15px] font-bold text-[#0f172a] shadow-[2px_3px_0_#0f172a] transition-colors duration-200 group-focus-visible:ring-2 group-focus-visible:ring-[#45a02e] group-focus-visible:ring-offset-2 ${
                        isActive
                          ? "bg-[#a3e635]"
                          : "bg-white group-hover:bg-[#f2fbef]"
                      }`}
                    >
                      {step.num}
                    </span>
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="my-1.5 flex-1 border-l-2 border-dashed border-[#94a3b8]/75"
                      />
                    )}
                  </div>

                  {/* Kolom Teks Langkah */}
                  <div className={`min-w-0 flex-1 pt-0.5 ${isLast ? "pb-0" : "pb-7 sm:pb-8"}`}>
                    <h3
                      className={`font-[family-name:var(--font-inter),sans-serif] text-[15px] sm:text-[17px] font-bold leading-snug transition-colors duration-200 ${
                        isActive
                          ? "text-[#0f172a]"
                          : "text-[#0f172a] group-hover:text-[#45a02e]"
                      }`}
                    >
                      {step.stepTitle}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-[13.5px] leading-[1.65] text-slate-600">
                      {step.stepDesc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
