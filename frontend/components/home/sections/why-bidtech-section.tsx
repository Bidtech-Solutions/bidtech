"use client";

import { Eye, ShieldCheck, TrendingUp } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { SectionHeadingAccent } from "@/components/home/components/section-heading-accent";
import { SplitText } from "@/components/react-bits";
import { useLanguage } from "@/lib/i18n";

export function WhyBidtechSection() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const features = [
    {
      num: "01",
      icon: Eye,
      title: isEn ? "Transparent at Every Stage" : "Transparan di Setiap Tahap",
      desc: isEn
        ? "Project milestones, demos, and progress are always open and easy to monitor from kickoff to launch."
        : "Progres proyek selalu terbuka dan mudah dipantau dari tahap diskusi hingga sistem aktif.",
    },
    {
      num: "02",
      icon: ShieldCheck,
      title: isEn ? "Battle-Tested Quality" : "Kualitas yang Teruji",
      desc: isEn
        ? "Engineered to strict code standards and thoroughly tested for stability, security, and speed."
        : "Dikembangkan dengan standar tinggi dan melalui pengujian menyeluruh sebelum diserahkan.",
    },
    {
      num: "03",
      icon: TrendingUp,
      title: isEn ? "Built to Grow With Your Business" : "Siap Bertumbuh Bersama Bisnis",
      desc: isEn
        ? "Flexible modular architecture that scales effortlessly as your branches, users, and workflows expand."
        : "Sistem fleksibel yang tumbuh bersama kebutuhan, cabang, dan skala operasional bisnis Anda.",
    },
  ];

  return (
    <section
      id="kenapa-bidtech"
      className="landing-panel cv-auto relative overflow-hidden bg-[#f7fcf5] py-14 sm:py-18 lg:py-22 border-b border-slate-200/80"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-12">
          <SplitText
            as="h2"
            className="font-[family-name:var(--font-inter),sans-serif] text-2xl sm:text-3xl lg:text-[40px] font-bold tracking-[-0.025em] text-[#0f172a] leading-tight"
            segments={
              isEn
                ? [
                    { text: "Why Choose" },
                    { text: "BIDTECH?", className: "text-[#45a02e]" },
                  ]
                : [
                    { text: "Mengapa Memilih" },
                    { text: "BIDTECH?", className: "text-[#45a02e]" },
                  ]
            }
          />
          <SectionHeadingAccent className="mt-3.5" />
          <Reveal y={12} delay={90}>
            <p className="mt-4 text-xs sm:text-sm md:text-[15px] text-slate-600 leading-relaxed max-w-xl mx-auto">
              {isEn
                ? "We engineer fast, dependable digital solutions tailored to accelerate sustainable business growth."
                : "Kami membangun solusi digital yang cepat, berkualitas, dan dirancang untuk mendukung pertumbuhan bisnis Anda."}
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 items-stretch">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.num} delay={idx * 90} y={18} className="h-full">
                <div className="neo-card flex h-full flex-col justify-between rounded-[22px] bg-white p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex size-12 items-center justify-center rounded-xl border-2 border-[#0f172a] bg-[#f2fbef] text-[#388e22]">
                        <Icon className="size-6" />
                      </div>
                      <span className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-2xl font-black text-slate-200">
                        {item.num}
                      </span>
                    </div>

                    <h3 className="mt-5 font-[family-name:var(--font-plus-jakarta),sans-serif] text-lg sm:text-xl font-extrabold text-[#0f172a] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
