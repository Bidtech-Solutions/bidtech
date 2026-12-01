"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { useLanguage } from "@/lib/i18n";

const WHATSAPP_NUMBER = "628217601455";

interface OperationalCtaSectionProps {
  customWaMessage?: string;
  customWaMessageEn?: string;
}

export function OperationalCtaSection({
  customWaMessage,
  customWaMessageEn,
}: OperationalCtaSectionProps = {}) {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const waMessage = isEn
    ? customWaMessageEn ??
      "Hello BidTech, I would like to consult for free regarding our business operational system needs."
    : customWaMessage ??
      "Halo BidTech, saya ingin konsultasi gratis mengenai kebutuhan sistem dan tantangan operasional bisnis kami.";
  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMessage)}`;

  return (
    <section
      id="cta-operational"
      aria-labelledby="operational-cta-title"
      className="landing-panel cv-auto relative bg-white pt-4 pb-14 sm:pt-6 sm:pb-16 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal y={20}>
          <div className="group relative rounded-[20px] sm:rounded-[26px] border-2 border-[#0f172a] bg-white px-6 py-7 sm:px-10 sm:py-10 lg:px-14 lg:py-12 shadow-[4px_6px_0px_#14532d] sm:shadow-[6px_8px_0px_#14532d] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_8px_0px_#14532d] sm:hover:shadow-[8px_10px_0px_#14532d]">
            <div className="grid grid-cols-1 md:grid-cols-[1.35fr_0.65fr] items-center gap-6 md:gap-8">
              {/* Left Column: Brutalist Bold Headline, Description & Direct WhatsApp CTA */}
              <div className="text-left">
                <h2
                  id="operational-cta-title"
                  className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-2xl sm:text-3xl lg:text-[36px] font-extrabold tracking-[-0.025em] text-[#0f172a] leading-[1.18]"
                >
                  {isEn ? (
                    <>
                      Ready to Optimize Your <br className="hidden sm:inline" />
                      Business Operations?
                    </>
                  ) : (
                    <>
                      Siap Mengoptimalkan <br className="hidden sm:inline" />
                      Operasional Bisnis Anda?
                    </>
                  )}
                </h2>

                <p className="mt-3.5 sm:mt-4 max-w-xl text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                  {isEn
                    ? "Discuss your system requirements and company operational challenges with BIDTECH IT consultants. Initial consultation at zero cost!"
                    : "Diskusikan kebutuhan sistem dan tantangan operasional perusahaan Anda bersama konsultan IT BIDTECH. Konsultasi awal tanpa biaya!"}
                </p>

                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn mt-6 inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-[#49ad00] hover:bg-[#3f9800] active:translate-y-0.5 px-6 py-3 sm:px-7 sm:py-3.5 text-sm font-bold text-white shadow-[0_6px_16px_rgba(73,173,0,0.28)] hover:shadow-[0_8px_22px_rgba(73,173,0,0.36)] transition-all duration-200 cursor-pointer"
                >
                  <span>{isEn ? "Start Free Consultation" : "Mulai Konsultasi Gratis"}</span>
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                </a>
              </div>

              {/* Right Column: Animated Neo-Brutalist Green Paper Airplane */}
              <div className="flex items-center justify-center md:justify-end md:pr-4 lg:pr-6">
                <div className="transition-transform duration-500 ease-out group-hover:translate-x-2.5 group-hover:-translate-y-2.5 group-hover:scale-105">
                  <div className="cta-plane-float">
                    <Image
                      src="/images/cta/paper-plane.webp"
                      alt={isEn ? "Paper airplane illustration" : "Ilustrasi pesawat kertas"}
                      width={220}
                      height={220}
                      loading="lazy"
                      decoding="async"
                      className="h-32 w-32 sm:h-44 sm:w-44 lg:h-52 lg:w-52 object-contain select-none pointer-events-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
