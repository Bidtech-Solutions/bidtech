"use client";

import type { FormEvent, ReactNode } from "react";
import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { Reveal } from "@/components/animations/reveal";
import { SectionHeadingAccent } from "@/components/home/components/section-heading-accent";
import { KontakFormOrnaments } from "@/components/kontak/kontak-form-ornaments";
import {
  GmailIcon,
  OfficeMapCard,
  getOfficeLocations,
} from "@/components/kontak/office-map-card";
import { SplitText } from "@/components/react-bits";
import { useLanguage } from "@/lib/i18n";

const WHATSAPP_NUMBER = "628217601455";

const SERVICE_OPTIONS = [
  { id: "CRM Development", en: "CRM Development" },
  { id: "Sistem Absensi & HRIS", en: "Attendance & HRIS System" },
  { id: "ERP Development", en: "ERP Development" },
  { id: "E-Commerce Mandiri", en: "Owned E-Commerce Store" },
  { id: "LMS Development", en: "LMS Platform" },
  { id: "Aplikasi Mobile (Android & iOS)", en: "Mobile Apps (Android & iOS)" },
  { id: "Custom Software", en: "Custom Software" },
];

type ChannelItem = {
  id: string;
  iconBgClass: string;
  icon: ReactNode;
  title: string;
  subtitle: string;
  href: string;
  isExternal: boolean;
};

export function KontakV2View() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const offices = getOfficeLocations(isEn);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      isEn
        ? "Hello BidTech, I would like a free project consultation:"
        : "Halo BidTech, saya ingin konsultasi gratis proyek digital:",
      `${isEn ? "Name" : "Nama"}: ${name}`,
      `WhatsApp: ${phone}`,
      company ? `${isEn ? "Company" : "Perusahaan"}: ${company}` : null,
      service ? `${isEn ? "Service" : "Layanan"}: ${service}` : null,
      `${isEn ? "Project Brief" : "Deskripsi Proyek"}: ${message}`,
    ].filter(Boolean);

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const waDirectHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    isEn
      ? "Hello BidTech, I'd like to discuss my digital project directly with your consultant."
      : "Halo BidTech, saya ingin berdiskusi langsung dengan tim ahli mengenai proyek digital."
  )}`;

  const channels: ChannelItem[] = [
    {
      id: "whatsapp",
      iconBgClass: "bg-[#25D366] text-white",
      icon: <FaWhatsapp className="size-4.5" aria-hidden="true" />,
      title: "WhatsApp",
      subtitle: "0821-7601-455 · 0819-3018-9008",
      href: waDirectHref,
      isExternal: true,
    },
    {
      id: "email",
      iconBgClass: "bg-white",
      icon: <GmailIcon className="size-4.5" />,
      title: isEn ? "Official Email" : "Email Resmi",
      subtitle: "cs@bidtech.co.id",
      href: "mailto:cs@bidtech.co.id",
      isExternal: false,
    },
    {
      id: "instagram",
      iconBgClass: "bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white",
      icon: <FaInstagram className="size-4.5" aria-hidden="true" />,
      title: "Instagram",
      subtitle: "@bidtechsolutions",
      href: "https://www.instagram.com/bidtechsolutions/",
      isExternal: true,
    },
    {
      id: "linkedin",
      iconBgClass: "bg-[#0A66C2] text-white",
      icon: <FaLinkedinIn className="size-4" aria-hidden="true" />,
      title: "LinkedIn",
      subtitle: "Bidtech (PT Solusi Bisnis)",
      href: "https://www.linkedin.com/company/pt-solusi-bisnis-jalanin-aja-dulu/",
      isExternal: true,
    },
  ];

  return (
    <main className="relative overflow-hidden bg-white">
      {/* SECTION 1: KONTAK HERO (Dipertahankan) */}
      <section className="relative overflow-hidden border-b-2 border-[#0f172a]/10 bg-gradient-to-b from-[#f2fbef] via-white to-white neo-blueprint-bg py-14 sm:py-20">
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center rounded-full border-2 border-[#0f172a] bg-[#bef264] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0f172a]">
            {isEn ? "FREE CONSULTATION · BATAM & JAKARTA" : "KONSULTASI GRATIS · BATAM & JAKARTA"}
          </span>

          <SplitText
            as="h1"
            animateOn="load"
            className="mt-5 font-[family-name:var(--font-inter),sans-serif] text-3xl sm:text-4xl lg:text-[48px] font-bold tracking-[-0.03em] text-[#0f172a] leading-tight"
            segments={
              isEn
                ? [
                    { text: "Ready to Start Your" },
                    { text: "Project?", className: "text-[#45a02e]" },
                  ]
                : [
                    { text: "Siap Memulai Proyek" },
                    { text: "Anda?", className: "text-[#45a02e]" },
                  ]
            }
          />

          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-slate-600 leading-relaxed">
            {isEn
              ? "Fill out the form below and our team will connect with you promptly for a free consultation regarding your business system or website needs."
              : "Isi formulir di bawah ini dan tim kami akan segera menghubungi Anda untuk konsultasi gratis dan mendiskusikan kebutuhan sistem atau website bisnis Anda."}
          </p>
        </div>
      </section>

      {/* SECTION 2: FORMULIR & SALURAN RESMI (Dengan Logo Sosmed Asli) */}
      <section className="relative overflow-hidden bg-white py-14 sm:py-20 border-b border-slate-200/80">
        <KontakFormOrnaments />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
            {/* LEFT: Kartu Form Putih Neo-Brutalism */}
            <Reveal y={18} className="lg:col-span-7 flex">
              <form
                onSubmit={handleSubmit}
                className="flex w-full flex-col justify-between rounded-[20px] border-2 border-[#0f172a] bg-white p-6 sm:p-8 shadow-[5px_6px_0_#0f172a]"
              >
                <div className="space-y-4">
                  <div>
                    <h2 className="font-[family-name:var(--font-inter),sans-serif] text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#0f172a]">
                      {isEn ? "Start Free Consultation" : "Mulai Konsultasi Gratis"}
                    </h2>
                    <p className="mt-1.5 text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                      {isEn
                        ? "Fill in the form below and we will immediately connect you to our official WhatsApp representative for an in-depth discussion."
                        : "Isi formulir berikut dan kami akan langsung menyambungkan Anda ke WhatsApp representative resmi kami untuk pembahasan mendalam."}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div>
                      <label htmlFor="kontak-nama" className="block text-xs font-bold text-[#0f172a] mb-1.5">
                        {isEn ? "Full Name *" : "Nama Lengkap *"}
                      </label>
                      <input
                        id="kontak-nama"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={isEn ? "e.g., Budi Pratama" : "Contoh: Budi Pratama"}
                        className="w-full rounded-[10px] border-[1.5px] border-[#0f172a]/70 bg-[#f8fafc] px-3.5 py-2.5 text-sm text-[#0f172a] placeholder:text-slate-400 focus:border-[#0f172a] focus:bg-white focus:outline-none transition"
                      />
                    </div>

                    <div>
                      <label htmlFor="kontak-wa" className="block text-xs font-bold text-[#0f172a] mb-1.5">
                        {isEn ? "WhatsApp Number *" : "Nomor WhatsApp *"}
                      </label>
                      <input
                        id="kontak-wa"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="0812 - xxxx - xxxx"
                        className="w-full rounded-[10px] border-[1.5px] border-[#0f172a]/70 bg-[#f8fafc] px-3.5 py-2.5 text-sm text-[#0f172a] placeholder:text-slate-400 focus:border-[#0f172a] focus:bg-white focus:outline-none transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="kontak-company" className="block text-xs font-bold text-[#0f172a] mb-1.5">
                        {isEn ? "Company Name" : "Nama Perusahaan"}
                      </label>
                      <input
                        id="kontak-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder={isEn ? "Your business name" : "Nama Bisnis anda"}
                        className="w-full rounded-[10px] border-[1.5px] border-[#0f172a]/70 bg-[#f8fafc] px-3.5 py-2.5 text-sm text-[#0f172a] placeholder:text-slate-400 focus:border-[#0f172a] focus:bg-white focus:outline-none transition"
                      />
                    </div>

                    <div>
                      <label htmlFor="kontak-service" className="block text-xs font-bold text-[#0f172a] mb-1.5">
                        {isEn ? "Select Service" : "Pilih Layanan"}
                      </label>
                      <select
                        id="kontak-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full rounded-[10px] border-[1.5px] border-[#0f172a]/70 bg-[#f8fafc] px-3.5 py-2.5 text-sm text-[#0f172a] focus:border-[#0f172a] focus:bg-white focus:outline-none transition"
                      >
                        <option value="">
                          {isEn ? "Choose the service you need" : "Pilih jenis layanan yang dibutuhkan"}
                        </option>
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt.id} value={isEn ? opt.en : opt.id}>
                            {isEn ? opt.en : opt.id}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="kontak-desc" className="block text-xs font-bold text-[#0f172a] mb-1.5">
                      {isEn ? "Project Description *" : "Deskripsi Proyek *"}
                    </label>
                    <textarea
                      id="kontak-desc"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        isEn
                          ? "Describe your business type, target users, preferred website/system references, or desired deadline..."
                          : "Jelaskan jenis bisnis, target pengguna, referensi website/sistem yang disukai, atau estimasi deadline yang diinginkan..."
                      }
                      className="w-full rounded-[10px] border-[1.5px] border-[#0f172a]/70 bg-[#f8fafc] px-3.5 py-2.5 text-sm text-[#0f172a] placeholder:text-slate-400 focus:border-[#0f172a] focus:bg-white focus:outline-none transition resize-y"
                    />
                  </div>
                </div>

                <div className="mt-5 space-y-2.5">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center rounded-[10px] border-2 border-[#0f172a] bg-[#45a02e] hover:bg-[#3a8c26] py-3.5 px-6 text-sm font-bold text-white shadow-[3px_4px_0_#0f172a] transition-all active:translate-y-0.5 cursor-pointer"
                  >
                    {isEn ? "Send Message" : "Kirim Pesan"}
                  </button>

                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    {isEn
                      ? "Your data privacy is protected. We never share your contact details with third parties."
                      : "Data Anda terlindungi privasinya. Kami tidak pernah membagikan kontak Anda kepada pihak ketiga."}
                  </p>
                </div>
              </form>
            </Reveal>

            {/* RIGHT: Kartu Diskusi Ahli + Grid 2x2 Saluran (Logo Asli) + Jam Operasional */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              {/* 1. Kartu Diskusi Langsung Hijau Tua */}
              <Reveal delay={80} y={18}>
                <div className="rounded-[18px] border-2 border-[#0f172a] bg-[#14532d] p-5 sm:p-6 text-white shadow-[5px_6px_0_#0f172a]">
                  <div className="grid grid-cols-1 sm:grid-cols-[1.28fr_0.72fr] items-center gap-4">
                    <div>
                      <h3 className="font-[family-name:var(--font-inter),sans-serif] text-lg sm:text-[19px] font-bold leading-snug text-white">
                        {isEn ? "Direct Discussion with Expert Team" : "Diskusi Langsung dengan Tim Ahli"}
                      </h3>
                      <p className="mt-2 text-xs text-emerald-100/85 leading-relaxed">
                        {isEn
                          ? "Get clear technology recommendations & timeline estimates with zero upfront commitment."
                          : "Dapatkan rekomendasi solusi teknologi & estimasi timeline tanpa biaya komitmen awal."}
                      </p>

                      <a
                        href={waDirectHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 rounded-full border-2 border-[#0f172a] bg-[#a3e635] hover:bg-[#bef264] px-4 py-2 text-xs font-bold text-[#0f172a] shadow-[2px_3px_0_#0f172a] transition-colors"
                      >
                        <span>{isEn ? "Contact WhatsApp Now" : "Hubungi WhatsApp Sekarang"}</span>
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </a>
                    </div>

                    <div className="flex items-center justify-center sm:justify-end">
                      <div className="relative flex aspect-[4/3] w-36 sm:w-full max-w-[164px] items-center justify-center overflow-hidden rounded-[14px] border-2 border-[#0f172a] bg-white p-1.5 shadow-[3px_4px_0_#0f172a]">
                        <Image
                          src="/images/contact/consultant-v2.webp"
                          alt={isEn ? "BidTech Consultant Team" : "Tim Konsultan BidTech"}
                          width={164}
                          height={123}
                          className="h-full w-full object-contain select-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* 2. Grid 2x2 Saluran Resmi dengan Logo Asli */}
              <Reveal delay={120} y={18}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {channels.map((ch) => (
                    <a
                      key={ch.id}
                      href={ch.href}
                      target={ch.isExternal ? "_blank" : undefined}
                      rel={ch.isExternal ? "noopener noreferrer" : undefined}
                      className="group flex items-center gap-3 rounded-[12px] border-[1.5px] border-[#0f172a] bg-white p-3.5 shadow-[3px_3px_0_#0f172a] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#fafaf8] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                    >
                      <span
                        className={`flex size-9 shrink-0 items-center justify-center rounded-[8px] border-[1.5px] border-[#0f172a] ${ch.iconBgClass}`}
                      >
                        {ch.icon}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-[family-name:var(--font-inter),sans-serif] text-xs font-bold text-[#0f172a] group-hover:text-[#45a02e] transition-colors">
                          {ch.title}
                        </p>
                        <p className="mt-0.5 truncate text-[11px] font-medium text-slate-600">
                          {ch.subtitle}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </Reveal>

              {/* 3. Kartu Jam Operasional Konsultan */}
              <Reveal delay={160} y={18}>
                <div className="rounded-[14px] border-[1.5px] border-[#0f172a] bg-white p-4 sm:p-5 shadow-[3px_3px_0_#0f172a]">
                  <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#0f172a]">
                    {isEn ? "CONSULTANT OPERATING HOURS" : "JAM OPERASIONAL KONSULTAN"}
                  </p>
                  <p className="mt-2 font-[family-name:var(--font-inter),sans-serif] text-xs sm:text-[13.5px] font-bold text-[#0f172a]">
                    {isEn
                      ? "Monday – Friday: 09:00 – 18:00 WIB · 24/7 Emergency Support"
                      : "Senin – Jumat: 09.00 – 18.00 WIB · Support Darurat 24/7"}
                  </p>
                  <p className="mt-1.5 text-[11.5px] text-slate-600 leading-relaxed">
                    {isEn
                      ? "Available for online meetings (WhatsApp / Google Meet) or in-person visits in Batam & Jakarta."
                      : "Tersedia sesi diskusi online (WhatsApp / Google Meet) maupun tatap muka di Batam & Jakarta."}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: KANTOR RESMI JAKARTA & BATAM (Google Maps Realtime) */}
      <section className="relative bg-[#fafaf8] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-12">
            <h2 className="font-[family-name:var(--font-inter),sans-serif] text-2xl sm:text-3xl lg:text-[38px] font-bold tracking-[-0.025em] text-[#0f172a] leading-tight">
              {isEn ? (
                <>
                  Visit Our Official Offices <span className="text-[#45a02e]">Jakarta &amp; Batam</span>
                </>
              ) : (
                <>
                  Kunjungi Kantor Resmi <span className="text-[#45a02e]">Jakarta &amp; Batam</span>
                </>
              )}
            </h2>
            <SectionHeadingAccent className="mt-3.5" />
            <p className="mt-4 text-xs sm:text-sm md:text-[15px] text-slate-600 leading-relaxed">
              {isEn
                ? "Prefer discussing your application requirements in person? Schedule a free visit at either of our operational offices."
                : "Ingin berdiskusi langsung mengenai kebutuhan aplikasi usaha Anda? Kunjungi kantor operasional kami dengan janji temu gratis."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {offices.map((office, idx) => (
              <Reveal key={office.id} delay={idx * 90} y={18} className="h-full">
                <OfficeMapCard office={office} isEn={isEn} mapHeightClass="h-52 sm:h-60" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
