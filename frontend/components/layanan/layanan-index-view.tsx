"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { SectionHeadingAccent } from "@/components/home/components/section-heading-accent";
import { OperationalCtaSection } from "@/components/home/sections/operational-cta-section";
import { WhyBidtechSection } from "@/components/home/sections/why-bidtech-section";
import { SplitText } from "@/components/react-bits";
import { useLanguage } from "@/lib/i18n";

const WHATSAPP_NUMBER = "628217601455";

type ServiceCardItem = {
  id: string;
  num: string;
  badgeClass: string;
  tag: string;
  title: string;
  desc: string;
  bullets: { text: string; highlight?: boolean }[];
  cta: string;
  href: string;
  image: string;
};

export function LayananIndexView() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    isEn
      ? "Hello BidTech, I would like a free consultation regarding your custom software development services."
      : "Halo BidTech, saya ingin konsultasi gratis mengenai layanan pengembangan sistem bisnis."
  )}`;

  const services: ServiceCardItem[] = [
    {
      id: "crm",
      num: "01",
      badgeClass: "bg-[#a3e635] text-[#0f172a]",
      tag: "CRM DEVELOPMENT",
      title: "CRM Development",
      desc: isEn
        ? "Manage leads, customer interactions, sales pipelines, and client retention centrally to increase conversions consistently."
        : "Kelola prospek, interaksi pelanggan, pipeline penjualan, dan retensi klien secara terpusat untuk meningkatkan konversi bisnis secara konsisten.",
      bullets: isEn
        ? [
            { text: "Centralized lead pipeline & safe chat history" },
            { text: "Automatic follow-up reminders for sales reps" },
          ]
        : [
            { text: "Pipeline prospek & riwayat chat aman" },
            { text: "Reminder follow-up otomatis ke tim sales" },
          ],
      cta: isEn ? "Explore CRM Detail" : "Lihat Detail CRM",
      href: `/${lang}/layanan/crm`,
      image: "/images/services/crm.webp",
    },
    {
      id: "hris",
      num: "02",
      badgeClass: "bg-[#facc15] text-[#0f172a]",
      tag: isEn ? "ATTENDANCE & HRIS" : "ABSENSI & HRIS",
      title: isEn ? "Attendance & HRIS System" : "Sistem Absensi & HRIS",
      desc: isEn
        ? "Web and mobile attendance and team presence system to monitor check-ins in real-time and eliminate manual monthly recaps."
        : "Sistem presensi dan manajemen kehadiran tim berbasis web dan aplikasi mobile untuk memantau absensi secara real-time dan analitik operasional.",
      bullets: isEn
        ? [
            { text: "Selfie & GPS radius validation against buddy punching" },
            { text: "Live example: Sapa Kerja (Web & Mobile)", highlight: true },
          ]
        : [
            { text: "Validasi selfie & radius GPS anti titip absen" },
            { text: "Contoh nyata: Sapa Kerja (Web & Mobile)", highlight: true },
          ],
      cta: isEn ? "Explore HRIS Detail" : "Lihat Detail Absensi",
      href: `/${lang}/layanan/hris`,
      image: "/images/v2/hris-hero.webp",
    },
    {
      id: "erp",
      num: "03",
      badgeClass: "bg-[#38bdf8] text-[#0f172a]",
      tag: "ERP DEVELOPMENT",
      title: "ERP Development",
      desc: isEn
        ? "Integrate company operations into one unified system managing inventory, finance, purchasing, and multi-branch reporting."
        : "Integrasikan operasional bisnis melalui satu sistem yang membantu mengelola stok, keuangan, pembelian, dan proses kerja agar lebih efisien dan terkontrol.",
      bullets: isEn
        ? [
            { text: "Stock deducted automatically on every POS sale" },
            { text: "Real-time P&L reports with zero Excel recaps" },
          ]
        : [
            { text: "Stok otomatis terpotong saat transaksi kasir" },
            { text: "Laporan laba-rugi real-time tanpa rekap Excel" },
          ],
      cta: isEn ? "Explore ERP Detail" : "Lihat Detail ERP",
      href: `/${lang}/layanan/erp`,
      image: "/images/services/erp.webp",
    },
    {
      id: "ecommerce",
      num: "04",
      badgeClass: "bg-[#a3e635] text-[#0f172a]",
      tag: isEn ? "OWNED E-COMMERCE" : "E-COMMERCE MANDIRI",
      title: "E-Commerce",
      desc: isEn
        ? "Build a professional owned online storefront to showcase products, accept orders, and automate payments & shipping."
        : "Bangun toko online profesional untuk memasarkan produk, menerima pesanan, dan transaksi otomatis dengan pengalaman belanja yang mulus.",
      bullets: isEn
        ? [
            { text: "0% marketplace commission per transaction" },
            { text: "QRIS, Virtual Account & shipping rate integration" },
          ]
        : [
            { text: "0% potongan komisi marketplace per transaksi" },
            { text: "Integrasi QRIS, Virtual Account & cek ongkir" },
          ],
      cta: isEn ? "Explore E-Commerce Detail" : "Lihat Detail E-Commerce",
      href: `/${lang}/layanan/ecommerce`,
      image: "/images/services/ecommerce.webp",
    },
    {
      id: "lms",
      num: "05",
      badgeClass: "bg-[#facc15] text-[#0f172a]",
      tag: isEn ? "LMS & TRAINING" : "LMS & PELATIHAN",
      title: "LMS Development",
      desc: isEn
        ? "Build interactive digital learning platforms for schools, courses, and corporate training complete with videos, quizzes, and certificates."
        : "Bangun platform pembelajaran digital interaktif untuk institusi pendidikan maupun pelatihan korporasi lengkap dengan materi, kuis, sertifikat, dan analitik.",
      bullets: isEn
        ? [
            { text: "Ideal for schools, academies & corporate HR training" },
            { text: "Automated grading & QR-verified certificates" },
          ]
        : [
            { text: "Cocok untuk sekolah, kursus & training HRD" },
            { text: "Penilaian ujian & sertifikat QR terbit otomatis" },
          ],
      cta: isEn ? "Explore LMS Detail" : "Lihat Detail LMS",
      href: `/${lang}/layanan/lms`,
      image: "/images/services/lms.webp",
    },
    {
      id: "mobile",
      num: "06",
      badgeClass: "bg-[#38bdf8] text-[#0f172a]",
      tag: isEn ? "MOBILE APPS" : "APLIKASI MOBILE",
      title: isEn ? "Android & iOS Apps" : "Aplikasi Android & iOS",
      desc: isEn
        ? "Bring your business straight into your customers' pockets with fast, intuitive native and cross-platform mobile apps."
        : "Hadirkan bisnis Anda di perangkat mobile melalui aplikasi yang responsif, intuitif, dan dirancang sesuai kebutuhan pengguna serta proses bisnis.",
      bullets: isEn
        ? [
            { text: "Full publishing assistance to Play Store & App Store" },
            { text: "Supports GPS, QR scanner & Bluetooth printers" },
          ]
        : [
            { text: "Dibantu rilis resmi ke Play Store & App Store" },
            { text: "Dukung GPS, kamera QR & printer Bluetooth" },
          ],
      cta: isEn ? "Explore Mobile Detail" : "Lihat Detail Mobile",
      href: `/${lang}/layanan/mobile`,
      image: "/images/services/android.webp",
    },
  ];

  const customHighlights = isEn
    ? ["100% Turnkey & Ready to Use", "Zero Per-User Rental Fees", "Free Staff Training"]
    : ["100% Terima Beres & Tinggal Pakai", "Bebas Biaya Sewa Per User", "Gratis Training Tim"];

  return (
    <main className="relative overflow-hidden bg-white">
      {/* SECTION 1: LAYANAN HERO */}
      <section className="relative overflow-hidden border-b-2 border-[#0f172a]/10 bg-gradient-to-b from-[#f2fbef] via-white to-white neo-blueprint-bg py-14 sm:py-20 lg:py-24">
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center rounded-full border-2 border-[#0f172a] bg-[#bef264] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0f172a]">
            {isEn ? "SYSTEM DEVELOPMENT SERVICES · BIDTECH" : "LAYANAN PENGEMBANGAN SISTEM · BIDTECH"}
          </span>

          <SplitText
            as="h1"
            animateOn="load"
            className="mt-5 font-[family-name:var(--font-inter),sans-serif] text-3xl sm:text-4xl lg:text-[48px] font-bold tracking-[-0.03em] text-[#0f172a] leading-[1.15]"
            segments={
              isEn
                ? [
                    { text: "Comprehensive Technology Solutions for" },
                    { text: "Your Digital Business Growth", className: "text-[#45a02e]", newLine: true },
                  ]
                : [
                    { text: "Solusi Teknologi Komprehensif untuk" },
                    { text: "Pertumbuhan Bisnis Digital Anda", className: "text-[#45a02e]", newLine: true },
                  ]
            }
          />

          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-slate-600 leading-relaxed">
            {isEn
              ? "Click any service card below to explore plain-language explanations, visual analogies, before-vs-after comparisons, and key features."
              : "Kami memberikan solusi teknologi komprehensif yang dirancang untuk mempercepat pertumbuhan bisnis digital Anda."}
          </p>

          <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="neo-btn inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#45a02e] hover:bg-[#3a8c26] px-6 py-3.5 sm:py-3 text-sm font-bold text-white"
            >
              <span>{isEn ? "Free Consultation" : "Konsultasi Gratis"}</span>
              <ArrowRight className="size-4" />
            </a>
            <a
              href="#katalog-layanan"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border-2 border-[#0f172a] bg-white px-6 py-3.5 sm:py-3 text-sm font-bold text-[#0f172a] shadow-[3px_3px_0_#0f172a] transition hover:bg-[#f2fbef]"
            >
              <span>{isEn ? "Explore 7 Services" : "Lihat 7 Layanan"}</span>
              <ArrowDown className="size-4" />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 2: KATALOG 7 LAYANAN BIDTECH */}
      <section id="katalog-layanan" className="relative bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-14">
            <h2 className="font-[family-name:var(--font-inter),sans-serif] text-2xl sm:text-3xl lg:text-[40px] font-bold tracking-[-0.025em] text-[#0f172a] leading-tight">
              {isEn ? (
                <>
                  Complete Catalog of <span className="text-[#45a02e]">BidTech Services</span>
                </>
              ) : (
                <>
                  Katalog Lengkap <span className="text-[#45a02e]">Layanan BidTech</span>
                </>
              )}
            </h2>
            <SectionHeadingAccent className="mt-3.5" />
            <p className="mt-4 text-xs sm:text-sm md:text-[15px] text-slate-600 leading-relaxed">
              {isEn
                ? "Select any service card to view plain-language explanations, visual analogies, before-and-after impact, and core features."
                : "Klik salah satu kartu layanan untuk melihat penjelasan sederhana, analogi visual, perbandingan sebelum-sesudah, dan fitur utamanya."}
            </p>
          </div>

          {/* 01 - 06 Grid (3 kolom desktop sesuai referensi) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {services.map((svc, idx) => (
              <Reveal key={svc.num} delay={(idx % 3) * 80} y={18} className="h-full">
                <div className="group flex h-full flex-col justify-between rounded-[18px] border-2 border-[#0f172a] bg-white p-6 shadow-[4px_5px_0_#0f172a] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[6px_7px_0_#0f172a] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  <div>
                    {/* Nomor & Tag */}
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`inline-flex size-7 shrink-0 items-center justify-center rounded-[6px] border-[1.5px] border-[#0f172a] text-[11px] font-extrabold ${svc.badgeClass}`}
                      >
                        {svc.num}
                      </span>
                      <span className="truncate text-[10.5px] font-bold uppercase tracking-wider text-[#475569]">
                        {svc.tag}
                      </span>
                    </div>

                    {/* Ilustrasi Tengah */}
                    <div className="my-6 flex h-32 items-center justify-center">
                      <Image
                        src={svc.image}
                        alt={svc.title}
                        width={220}
                        height={140}
                        className={`h-28 sm:h-30 w-auto max-w-[88%] object-contain select-none transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${
                          svc.id === "hris"
                            ? "rounded-[14px] border-[1.5px] border-[#0f172a]/15"
                            : ""
                        }`}
                      />
                    </div>

                    {/* Judul & Deskripsi */}
                    <h3 className="font-[family-name:var(--font-inter),sans-serif] text-lg sm:text-[19px] font-bold tracking-[-0.02em] text-[#0f172a] leading-snug">
                      {svc.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-[13px] text-slate-600 leading-[1.6]">
                      {svc.desc}
                    </p>

                    {/* 2 Poin Centang */}
                    <ul className="mt-4 space-y-2 text-[12px] leading-snug">
                      {svc.bullets.map((bullet) => (
                        <li
                          key={bullet.text}
                          className={`flex items-start gap-2 font-semibold ${
                            bullet.highlight ? "text-[#45a02e]" : "text-[#0f172a]"
                          }`}
                        >
                          <Check
                            className={`mt-0.5 size-3.5 shrink-0 stroke-[2.8] ${
                              bullet.highlight ? "text-[#45a02e]" : "text-[#0f172a]"
                            }`}
                            aria-hidden="true"
                          />
                          <span>{bullet.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tombol Pil Outline Navy (full-width di mobile, w-fit di sm+) */}
                  <div className="mt-6">
                    <Link
                      href={svc.href}
                      className="inline-flex w-full sm:w-fit items-center justify-center gap-2 rounded-full border-2 border-[#0f172a] bg-white px-5 py-2.5 text-xs font-bold text-[#0f172a] shadow-[2px_3px_0_#0f172a] transition-all duration-200 hover:bg-[#f2fbef] active:translate-y-0.5"
                    >
                      <span>{svc.cta}</span>
                      <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* 07 Full-Width Custom Software Banner Card (Hijau Tua Solid) */}
          <Reveal delay={100} y={20} className="mt-7">
            <div className="overflow-hidden rounded-[20px] border-2 border-[#0f172a] bg-[#14532d] p-6 sm:p-8 lg:p-10 text-white shadow-[5px_6px_0_#0f172a]">
              <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] items-center gap-7 lg:gap-10">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex size-7 items-center justify-center rounded-[6px] border-[1.5px] border-[#0f172a] bg-[#facc15] text-[11px] font-extrabold text-[#0f172a]">
                      07
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#bef264]">
                      {isEn ? "CUSTOM SOFTWARE · BUILT FROM SCRATCH" : "CUSTOM SOFTWARE · RANCANG DARI NOL"}
                    </span>
                  </div>

                  <h3 className="mt-4 font-[family-name:var(--font-inter),sans-serif] text-2xl sm:text-[28px] font-bold tracking-[-0.02em] leading-snug text-white">
                    {isEn
                      ? "Build Precision Custom Systems Around Your Exact Workflow"
                      : "Kembangkan Sistem Khusus Presisi Sesuai Alur Kerja Anda"}
                  </h3>

                  <p className="mt-3 text-xs sm:text-[14px] text-emerald-100/90 leading-relaxed max-w-2xl">
                    {isEn
                      ? "Engineer tailored software solutions, integrations, and executive dashboards built specifically around your unique business SOP."
                      : "Kembangkan solusi perangkat lunak khusus dan dashboard bisnis yang disesuaikan presisi dengan alur kerja, otomasi data, dan skala usaha Anda."}
                  </p>

                  {/* 3 Poin Centang Inline (Terima Beres & Tinggal Pakai) */}
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold text-[#a3e635]">
                    {customHighlights.map((item) => (
                      <span key={item} className="inline-flex items-center gap-1.5">
                        <Check className="size-3.5 stroke-[3]" aria-hidden="true" />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>

                  {/* 2 Tombol Pil (full-width di mobile, auto di sm+) */}
                  <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                    <Link
                      href={`/${lang}/layanan/custom`}
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border-2 border-[#0f172a] bg-[#a3e635] hover:bg-[#bef264] px-6 py-3 sm:py-2.5 text-xs sm:text-[13px] font-bold text-[#0f172a] shadow-[2px_3px_0_#0f172a] transition-colors"
                    >
                      <span>{isEn ? "Explore Custom Software" : "Lihat Detail Custom Software"}</span>
                      <ArrowRight className="size-4" />
                    </Link>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-1.5 rounded-full border-[1.5px] border-[#a3e635]/70 bg-transparent hover:bg-white/10 px-5 py-3 sm:py-2.5 text-xs sm:text-[13px] font-bold text-white transition-colors"
                    >
                      <span>{isEn ? "Discuss via WhatsApp" : "Diskusi via WhatsApp"}</span>
                      <ArrowUpRight className="size-4 text-[#a3e635]" />
                    </a>
                  </div>
                </div>

                {/* Kanan: Bingkai Putih Ilustrasi Konsultasi */}
                <div className="flex items-center justify-center lg:justify-end">
                  <div className="relative flex aspect-[4/3] w-full max-w-[340px] items-center justify-center overflow-hidden rounded-[16px] border-2 border-[#0f172a] bg-white p-2 shadow-[4px_5px_0_#0f172a]">
                    <Image
                      src="/images/services/custom-software-v2.webp"
                      alt="Custom Software BidTech"
                      width={340}
                      height={255}
                      className="h-full w-full object-contain select-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 3: JAMINAN KERJA SAMA BIDTECH */}
      <WhyBidtechSection />

      {/* SECTION 4: OPERATIONAL CTA */}
      <OperationalCtaSection />
    </main>
  );
}
