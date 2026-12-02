"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/animations/reveal";
import { SectionHeadingAccent } from "@/components/home/components/section-heading-accent";
import { SplitText } from "@/components/react-bits";
import { useLanguage } from "@/lib/i18n";
import { NeedsBentoOrnaments } from "./needs-bento-ornaments";

const EASE = [0.22, 1, 0.36, 1] as const;

type NeedCard = {
  num: string;
  badgeClass: string;
  tag: string;
  rightTag?: string;
  title: string;
  desc: string;
  cta: string;
  ctaClass: string;
  href: string;
  img: string;
  imgWidth: number;
  imgHeight: number;
  span: string;
  surface: string;
  layout: "side" | "stacked";
  dark: boolean;
};

export function NeedsBentoSection() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const reduceMotion = useReducedMotion();

  const cards: NeedCard[] = [
    {
      num: "01",
      badgeClass: "bg-[#a3e635] text-[#0f172a]",
      tag: isEn ? "SYSTEM: CRM (CUSTOMER MANAGEMENT)" : "SISTEM: CRM (KELOLA PELANGGAN)",
      title: isEn
        ? "Manage Customers & Sales Without Missing a Lead"
        : "Kelola Pelanggan & Penjualan Tanpa Ada yang Terlewat",
      desc: isEn
        ? "Record every lead from WhatsApp, website, and sales reps on one board—complete with automatic follow-up reminders so no prospects go cold."
        : "Catat setiap calon pembeli dari WA, website, dan sales di satu papan—lengkap dengan pengingat follow-up otomatis agar tidak ada prospek terlewat.",
      cta: isEn ? "Explore CRM Detail" : "Lihat Detail CRM",
      ctaClass: "bg-[#45a02e] text-white",
      href: `/${lang}/layanan/crm`,
      img: "/images/hd/bento/bento-01-pelanggan.webp",
      imgWidth: 640,
      imgHeight: 560,
      span: "lg:col-span-7",
      surface: "bg-white",
      layout: "side",
      dark: false,
    },
    {
      num: "02",
      badgeClass: "bg-[#facc15] text-[#0f172a]",
      tag: isEn ? "ATTENDANCE / HRIS" : "ABSENSI / HRIS",
      rightTag: isEn ? "e.g. Sapa Kerja" : "Contoh: Sapa Kerja",
      title: isEn
        ? "Track Attendance & Staff Ops Without Manual Recaps"
        : "Catat Kehadiran & Urusan Karyawan Tanpa Rekap Manual",
      desc: isEn
        ? "GPS selfie check-in, shift schedules, leave approvals, and tardiness recaps generated automatically across mobile & web."
        : "Absensi selfie GPS, jadwal shift, izin cuti, hingga rekap telat langsung jadi dari HP & web.",
      cta: isEn ? "Explore HRIS Detail" : "Lihat Detail Absensi",
      ctaClass: "bg-white text-[#0f172a]",
      href: `/${lang}/layanan/hris`,
      img: "/images/hd/bento/bento-02-karyawan.webp",
      imgWidth: 792,
      imgHeight: 224,
      span: "lg:col-span-5",
      surface: "bg-white",
      layout: "stacked",
      dark: false,
    },
    {
      num: "03",
      badgeClass: "bg-[#38bdf8] text-[#0f172a]",
      tag: isEn ? "SYSTEM: ERP" : "SISTEM: ERP",
      rightTag: isEn ? "Stock · POS · P&L" : "Stok · Kasir · Laba-Rugi",
      title: isEn
        ? "Unify Inventory, Finance & All Branch Reports"
        : "Rapikan Stok, Keuangan & Laporan Semua Cabang",
      desc: isEn
        ? "Every sale automatically deducts warehouse stock and updates real-time profit-loss reports without messy spreadsheets."
        : "Kasir terjual, stok gudang otomatis terpotong, dan laporan laba-rugi tampil instan tanpa rekap Excel.",
      cta: isEn ? "Explore ERP Detail" : "Lihat Detail ERP",
      ctaClass: "bg-white text-[#0f172a]",
      href: `/${lang}/layanan/erp`,
      img: "/images/hd/bento/bento-03-stok.webp",
      imgWidth: 792,
      imgHeight: 224,
      span: "lg:col-span-5",
      surface: "bg-white",
      layout: "stacked",
      dark: false,
    },
    {
      num: "04",
      badgeClass: "bg-[#facc15] text-[#0f172a]",
      tag: "CUSTOM · E-COMMERCE · LMS · MOBILE",
      title: isEn
        ? "Have Unique Needs? Tell Us, We Build From Scratch."
        : "Punya Kebutuhan Lain? Ceritakan Saja, Kami Rancang dari Nol.",
      desc: isEn
        ? "From independent online stores, LMS portals, and mobile apps to custom SOP workflows—100% tailored for your business."
        : "Mulai dari toko online mandiri, portal kelas/LMS, aplikasi HP, hingga sistem alur SOP unik perusahaan Anda—kami bangun 100% sesuai kebutuhan.",
      cta: isEn ? "Tell Us Your Needs" : "Ceritakan Kebutuhan Anda",
      ctaClass: "bg-[#a3e635] text-[#0f172a]",
      href: `/${lang}/layanan/custom`,
      img: "/images/hd/bento/bento-04-custom.webp",
      imgWidth: 640,
      imgHeight: 560,
      span: "lg:col-span-7",
      surface: "bg-[#14532d] text-white",
      layout: "side",
      dark: true,
    },
  ];

  return (
    <section
      id="kebutuhan-usaha"
      className="landing-panel cv-auto relative overflow-hidden bg-[#fafaf8] py-16 sm:py-20 lg:py-24 border-b border-slate-200/80"
    >
      <NeedsBentoOrnaments />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-12">
          <SplitText
            as="h2"
            className="font-[family-name:var(--font-inter),sans-serif] text-2xl sm:text-3xl lg:text-[40px] font-bold tracking-[-0.025em] text-[#0f172a] leading-tight"
            segments={
              isEn
                ? [{ text: "What Does Your Business" }, { text: "Need Most?", className: "text-[#45a02e]" }]
                : [{ text: "Usaha Anda Sedang" }, { text: "Butuh Apa?", className: "text-[#45a02e]" }]
            }
          />
          <SectionHeadingAccent className="mt-4" />
          <Reveal y={12} delay={90}>
            <p className="mt-4 text-xs sm:text-sm md:text-[15px] text-slate-600 leading-relaxed max-w-xl mx-auto">
              {isEn
                ? "Pick the operational bottleneck you want to solve first—no technical jargon required."
                : "Pilih masalah operasional yang paling ingin Anda bereskan duluan—tidak perlu hafal istilah teknisnya."}
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {cards.map((card, index) => {
            const isSide = card.layout === "side";
            return (
              <motion.div
                key={card.num}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: index * 0.08, ease: EASE }}
                className={`${card.span} h-full`}
              >
                <Link
                  href={card.href}
                  className={`group flex h-full flex-col rounded-[22px] border-2 border-[#0f172a] p-5 sm:p-6 shadow-[5px_6px_0_#0f172a] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[7px_8px_0_#0f172a] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${card.surface}`}
                >
                  <div
                    className={
                      isSide
                        ? "grid h-full grid-cols-1 items-center gap-5 sm:grid-cols-[1fr_1.05fr]"
                        : "flex h-full flex-col gap-4"
                    }
                  >
                    {!isSide && (
                      <div className="order-2 sm:order-none">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex min-w-0 items-center gap-2">
                            <span className={`inline-flex size-6 shrink-0 items-center justify-center rounded-[6px] border-[1.5px] border-[#0f172a] text-[11px] font-extrabold ${card.badgeClass}`}>
                              {card.num}
                            </span>
                            <span className="truncate text-[10.5px] font-bold uppercase tracking-wider text-[#475569]">
                              {card.tag}
                            </span>
                          </div>
                          {card.rightTag ? (
                            <span className="shrink-0 text-[11px] font-bold text-[#45a02e]">{card.rightTag}</span>
                          ) : null}
                        </div>
                      </div>
                    )}

                    {!isSide && (
                      <div className="order-1 sm:order-none overflow-hidden rounded-[12px]">
                        <Image
                          src={card.img}
                          alt={card.title}
                          width={card.imgWidth}
                          height={card.imgHeight}
                          className="h-auto w-full select-none"
                        />
                      </div>
                    )}

                    <div className={`flex flex-col ${isSide ? "" : "order-3 sm:order-none flex-1"}`}>
                      {isSide && (
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`inline-flex size-6 items-center justify-center rounded-[6px] border-[1.5px] border-[#0f172a] text-[11px] font-extrabold ${card.badgeClass}`}>
                            {card.num}
                          </span>
                          <span className={`text-[10.5px] font-bold uppercase tracking-wider ${card.dark ? "text-[#bef264]" : "text-[#475569]"}`}>
                            {card.tag}
                          </span>
                        </div>
                      )}

                      <h3
                        className={`font-[family-name:var(--font-inter),sans-serif] text-lg sm:text-xl font-bold leading-snug tracking-[-0.02em] ${
                          isSide ? "mt-4" : ""
                        } ${card.dark ? "text-white" : "text-[#0f172a]"}`}
                      >
                        {card.title}
                      </h3>

                      <p className={`mt-2.5 text-xs sm:text-[13.5px] leading-relaxed ${card.dark ? "text-emerald-100/85" : "text-slate-600"}`}>
                        {card.desc}
                      </p>

                      <span
                        className={`mt-5 inline-flex w-fit items-center gap-2 rounded-full border-2 border-[#0f172a] px-5 py-2.5 text-[13px] font-bold shadow-[2px_3px_0_#0f172a] ${card.ctaClass}`}
                      >
                        {card.cta}
                        <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </div>

                    {isSide && (
                      <div className="overflow-hidden rounded-[12px]">
                        <Image
                          src={card.img}
                          alt={card.title}
                          width={card.imgWidth}
                          height={card.imgHeight}
                          className="h-auto w-full select-none"
                        />
                      </div>
                    )}
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
