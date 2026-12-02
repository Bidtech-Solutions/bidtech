"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa6";
import { Reveal } from "@/components/animations/reveal";
import { SectionHeadingAccent } from "@/components/home/components/section-heading-accent";
import {
  GmailIcon,
  OfficeMapCard,
  getOfficeLocations,
} from "@/components/kontak/office-map-card";
import { SplitText } from "@/components/react-bits";
import { useLanguage } from "@/lib/i18n";

type SocialChannel = {
  id: string;
  name: string;
  detail: string;
  href: string;
  isExternal: boolean;
  iconBgClass: string;
  icon: ReactNode;
};

function ContactOrnaments() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 mx-auto w-full max-w-[1440px]"
    >
      {/* 4 Sudut Frame L */}
      <svg viewBox="0 0 24 24" fill="none" className="absolute top-3 left-3 sm:top-5 sm:left-5 lg:top-7 lg:left-8 size-4 sm:size-5 lg:size-6 text-[#0f172a]">
        <path d="M2 22V2H22" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
      </svg>
      <svg viewBox="0 0 24 24" fill="none" className="absolute top-3 right-3 sm:top-5 sm:right-5 lg:top-7 lg:right-8 size-4 sm:size-5 lg:size-6 text-[#0f172a]">
        <path d="M2 2H22V22" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
      </svg>
      <svg viewBox="0 0 24 24" fill="none" className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5 lg:bottom-7 lg:left-8 size-4 sm:size-5 lg:size-6 text-[#0f172a]">
        <path d="M2 2V22H22" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
      </svg>
      <svg viewBox="0 0 24 24" fill="none" className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 lg:bottom-7 lg:right-8 size-4 sm:size-5 lg:size-6 text-[#0f172a]">
        <path d="M22 2V22H2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
      </svg>

      {/* Bar Arsir Kuning kiri atas */}
      <svg viewBox="0 0 54 22" fill="none" className="hidden xl:block absolute top-[14%] left-6 h-auto w-12">
        <rect x="4" y="4" width="46" height="14" rx="1.5" fill="#0f172a" />
        <rect x="1.5" y="1.5" width="46" height="14" rx="1.5" fill="#facc15" stroke="#0f172a" strokeWidth="2" />
        <path d="M11 1.5L3 15.5M20 1.5L12 15.5M29 1.5L21 15.5M38 1.5L30 15.5M46.5 2.5L39 15.5" stroke="#0f172a" strokeWidth="1.6" />
      </svg>

      {/* Bintang Lime kanan atas */}
      <svg viewBox="0 0 48 48" fill="none" className="hidden xl:block absolute top-[14%] right-6 size-10">
        <path d="M25.5 5.5L29 16L39.5 11.5L34.5 21.5L45 25.5L34.5 29.5L39.5 39.5L29 35L25.5 45.5L21 35L10.5 39.5L15.5 29.5L5.5 25.5L15.5 21.5L10.5 11.5L21 16L25.5 5.5Z" fill="#0f172a" />
        <path d="M23.5 3.5L27 14L37.5 9.5L32.5 19.5L43 23.5L32.5 27.5L37.5 37.5L27 33L23.5 43.5L19 33L8.5 37.5L13.5 27.5L3.5 23.5L13.5 19.5L8.5 9.5L19 14L23.5 3.5Z" fill="#a3e635" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
      </svg>

      {/* Zig-zag kiri bawah */}
      <svg viewBox="0 0 52 20" fill="none" className="hidden xl:block absolute bottom-[16%] left-6 h-auto w-11 text-[#0f172a]">
        <path d="M3 14L13 5L24 15L36 5L49 14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      {/* Kotak Biru Miring kanan bawah */}
      <svg viewBox="0 0 36 36" fill="none" className="hidden xl:block absolute bottom-[14%] right-7 size-7">
        <g transform="rotate(-14 18 18)">
          <rect x="8.5" y="8.5" width="21" height="21" rx="2" fill="#0f172a" />
          <rect x="6" y="6" width="21" height="21" rx="2" fill="#38bdf8" stroke="#0f172a" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

export function ContactSection() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const offices = getOfficeLocations(isEn);

  const waDirectHref =
    "https://wa.me/628217601455?text=Halo%20BidTech,%20saya%20ingin%20berdiskusi%20langsung%20dengan%20tim%20ahli%20mengenai%20proyek%20digital.";

  const channels: SocialChannel[] = [
    {
      id: "whatsapp",
      name: "WhatsApp",
      detail: "0821-7601-455 · 0819-3018-9008",
      href: "https://wa.me/628217601455?text=Halo%20BidTech,%20saya%20ingin%20berkonsultasi%20mengenai%20proyek%20digital.",
      isExternal: true,
      iconBgClass: "bg-[#25D366] text-white",
      icon: <FaWhatsapp className="size-5" aria-hidden="true" />,
    },
    {
      id: "linkedin",
      name: "LinkedIn",
      detail: "Bidtech (PT Solusi Bisnis)",
      href: "https://www.linkedin.com/company/pt-solusi-bisnis-jalanin-aja-dulu/",
      isExternal: true,
      iconBgClass: "bg-[#0A66C2] text-white",
      icon: <FaLinkedinIn className="size-4.5" aria-hidden="true" />,
    },
    {
      id: "instagram",
      name: "Instagram",
      detail: "@bidtechsolutions",
      href: "https://www.instagram.com/bidtechsolutions/",
      isExternal: true,
      iconBgClass: "bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white",
      icon: <FaInstagram className="size-5" aria-hidden="true" />,
    },
    {
      id: "tiktok",
      name: "TikTok",
      detail: "@bidtech_indonesia",
      href: "https://www.tiktok.com/@bidtech_indonesia",
      isExternal: true,
      iconBgClass: "bg-black text-white",
      icon: <FaTiktok className="size-4.5" aria-hidden="true" />,
    },
    {
      id: "facebook",
      name: "Facebook",
      detail: "Bidtech Solutions",
      href: "https://www.facebook.com/profile.php?id=61593083046844",
      isExternal: true,
      iconBgClass: "bg-[#1877F2] text-white",
      icon: <FaFacebookF className="size-4.5" aria-hidden="true" />,
    },
    {
      id: "gmail",
      name: "Gmail",
      detail: "cs@bidtech.co.id",
      href: "mailto:cs@bidtech.co.id",
      isExternal: false,
      iconBgClass: "bg-white",
      icon: <GmailIcon className="size-5" />,
    },
  ];

  return (
    <section
      className="landing-panel cv-auto relative overflow-hidden py-16 sm:py-20 lg:py-24 bg-white"
      id="contact"
    >
      <ContactOrnaments />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-8">
        {/* 1. SECTION HEADER */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 lg:mb-14">
          <SplitText
            as="h2"
            className="font-[family-name:var(--font-inter),sans-serif] text-2xl sm:text-3xl lg:text-[40px] font-bold tracking-[-0.025em] text-[#0f172a] leading-tight"
            segments={[
              { text: isEn ? "Ready to Start Your " : "Siap Memulai Proyek " },
              {
                text: isEn ? "Project" : "Anda",
                className: "text-[#45a02e] font-bold",
              },
            ]}
          />
          <SectionHeadingAccent className="mt-3.5" />
          <Reveal y={14} delay={100}>
            <p className="mt-4 text-xs sm:text-sm md:text-[15px] text-slate-600 leading-relaxed max-w-xl mx-auto">
              {isEn
                ? "Reach out through our channels below and our team will connect with you promptly for a free consultation regarding your business system or website needs."
                : "Isi formulir atau hubungi saluran resmi di bawah ini dan tim kami akan segera menghubungi Anda untuk konsultasi gratis mengenai kebutuhan sistem atau website bisnis Anda."}
            </p>
          </Reveal>
        </div>

        {/* 2. MAIN LAYOUT: Left (Featured Expert Card + 6 Official Channels) & Right (2 Realtime Office Maps) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
          {/* SISI KIRI (lg:col-span-7) */}
          <div className="lg:col-span-7 flex flex-col justify-start gap-5 sm:gap-6 text-left">
            {/* TOP CARD: Diskusi Langsung dengan Tim Ahli */}
            <Reveal y={18}>
              <div className="rounded-[20px] border-2 border-[#0f172a] bg-white p-6 sm:p-7 shadow-[4px_5px_0_#0f172a]">
                <div className="grid grid-cols-1 sm:grid-cols-[1.25fr_0.75fr] items-center gap-6">
                  <div className="min-w-0 flex flex-col items-start">
                    <h3 className="font-[family-name:var(--font-inter),sans-serif] text-xl sm:text-[22px] font-bold text-[#0f172a] leading-snug tracking-[-0.02em]">
                      {isEn ? "Direct Discussion with Expert Team" : "Diskusi Langsung dengan Tim Ahli"}
                    </h3>
                    <p className="mt-2 text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                      {isEn
                        ? "Get technology solution recommendations & timeline estimates with zero upfront commitment."
                        : "Dapatkan rekomendasi solusi teknologi & estimasi timeline tanpa biaya komitmen awal."}
                    </p>

                    <a
                      href={waDirectHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn mt-5 inline-flex w-full items-center justify-center gap-2 rounded-[10px] border-2 border-[#0f172a] bg-[#45a02e] hover:bg-[#3a8c26] px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-[3px_3px_0_#0f172a] transition-all active:translate-y-0.5 cursor-pointer"
                    >
                      <span>{isEn ? "Contact WhatsApp Now" : "Hubungi WhatsApp Sekarang"}</span>
                      <ArrowRight className="size-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="flex items-center justify-center">
                    <Image
                      src="/images/contact/consultant-v2.webp"
                      alt={isEn ? "BidTech Expert Consultation" : "Konsultasi Tim Ahli BidTech"}
                      width={240}
                      height={180}
                      className="h-36 sm:h-42 w-auto object-contain select-none"
                    />
                  </div>
                </div>
              </div>
            </Reveal>

            {/* SALURAN KOMUNIKASI RESMI (6 Kartu dengan Logo Asli) */}
            <div>
              <Reveal y={14} delay={50}>
                <p className="mb-3 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#0f172a]">
                  {isEn ? "OFFICIAL COMMUNICATION CHANNELS" : "SALURAN KOMUNIKASI RESMI"}
                </p>
              </Reveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {channels.map((ch, idx) => (
                  <Reveal key={ch.id} y={14} delay={70 + idx * 30}>
                    <a
                      href={ch.href}
                      target={ch.isExternal ? "_blank" : undefined}
                      rel={ch.isExternal ? "noopener noreferrer" : undefined}
                      className="group flex items-center gap-3.5 rounded-[14px] border-[1.5px] border-[#0f172a] bg-white px-4 py-3.5 shadow-[3px_3px_0_#0f172a] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#fafaf8] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                    >
                      <span
                        className={`flex size-10 shrink-0 items-center justify-center rounded-[10px] border-[1.5px] border-[#0f172a] ${ch.iconBgClass}`}
                      >
                        {ch.icon}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h4 className="font-[family-name:var(--font-inter),sans-serif] text-[13.5px] font-bold text-[#0f172a] leading-snug group-hover:text-[#45a02e] transition-colors">
                          {ch.name}
                        </h4>
                        <p className="mt-0.5 truncate text-xs font-medium text-slate-600">
                          {ch.detail}
                        </p>
                      </div>
                    </a>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          {/* SISI KANAN (lg:col-span-5): 2 Kartu Kantor dengan Google Maps Realtime */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {offices.map((office, idx) => (
              <Reveal key={office.id} y={18} delay={80 + idx * 80}>
                <OfficeMapCard office={office} isEn={isEn} mapHeightClass="h-40 sm:h-44" />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
