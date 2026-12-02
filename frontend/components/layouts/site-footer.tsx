"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FaInstagram,
  FaWhatsapp,
  FaEnvelope,
  FaTiktok,
  FaFacebookF,
} from "react-icons/fa6";

import { SmartNavLink } from "@/components/layouts/smart-nav-link";
import { useLanguage } from "@/lib/i18n";

const socialLinks = [
  {
    icon: FaEnvelope,
    href: "mailto:cs@bidtech.co.id",
    label: "Email",
  },
  {
    icon: FaInstagram,
    href: "https://www.instagram.com/bidtechsolutions/",
    label: "Instagram",
  },
  {
    icon: FaTiktok,
    href: "https://www.tiktok.com/@bidtech_indonesia",
    label: "TikTok",
  },
  {
    icon: FaFacebookF,
    href: "https://www.facebook.com/profile.php?id=61593083046844",
    label: "Facebook",
  },
  {
    icon: FaWhatsapp,
    href: "https://wa.me/628217601455",
    label: "WhatsApp",
  },
];

export function SiteFooter() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  return (
    <footer className="relative bg-white text-slate-900 border-t-2 border-[#0f172a] pt-12 pb-8 sm:pt-16 sm:pb-10">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
        {/* Main 4-Column Grid: Brand Info & 3 Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 pb-10 sm:pb-12">
          {/* Column 1: Brand Logo, Description & Social Buttons */}
          <div className="md:col-span-5 lg:col-span-4 space-y-5 text-left">
            <Link href={isEn ? "/en" : "/id"} className="inline-block">
              <Image
                src="/logo/Logo.webp"
                alt="BidTech Logo"
                width={200}
                height={48}
                className="h-8 sm:h-9 w-auto object-contain"
                priority
              />
            </Link>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm">
              {isEn
                ? "A software house headquartered in Batam City with an office in Jakarta, engineering custom web, mobile, and business systems since 2021."
                : "Perusahaan software house berkantor pusat di Kota Batam & kantor di Jakarta, melayani pengembangan aplikasi mobile, web, ERP, CRM, E-Commerce, LMS & HRIS sejak 2021."}
            </p>

            {/* Social / Contact Action Buttons */}
            <div className="flex items-center gap-2.5 pt-1">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex size-10 items-center justify-center rounded-xl border-2 border-[#0f172a] bg-white text-[#0f172a] shadow-[2px_3px_0px_#14532d] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#f2fbef] hover:text-[#388e22] hover:shadow-[3px_4px_0px_#14532d] cursor-pointer"
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Spacer Column on Large screens */}
          <div className="hidden lg:block lg:col-span-1" />

          {/* Column 2: Jelajahi / Explore */}
          <div className="md:col-span-2 lg:col-span-2 text-left">
            <h4 className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-sm sm:text-base font-extrabold text-[#0f172a] mb-4 sm:mb-5">
              {isEn ? "Explore" : "Jelajahi"}
            </h4>
            <ul className="space-y-3 sm:space-y-3.5 text-xs sm:text-sm font-medium text-slate-600">
              <li>
                <Link href={`/${lang}`} className="transition-colors hover:text-[#45a02e]">
                  {isEn ? "Home" : "Beranda"}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/layanan`} className="transition-colors hover:text-[#45a02e]">
                  {isEn ? "Services" : "Layanan"}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/solusi`} className="transition-colors hover:text-[#45a02e]">
                  {isEn ? "Solutions" : "Solusi"}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/kontak`} className="transition-colors hover:text-[#45a02e]">
                  {isEn ? "Contact" : "Kontak"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Layanan Kami / Our Services (All 7 Services) */}
          <div className="md:col-span-2 lg:col-span-3 text-left">
            <h4 className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-sm sm:text-base font-extrabold text-[#0f172a] mb-4 sm:mb-5">
              {isEn ? "Our Services" : "Layanan Kami"}
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-x-4 gap-y-2.5 text-xs sm:text-sm font-medium text-slate-600">
              <li>
                <Link href={`/${lang}/layanan/crm`} className="transition-colors hover:text-[#45a02e]">
                  {isEn ? "CRM System" : "Sistem CRM"}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/layanan/hris`} className="transition-colors hover:text-[#45a02e]">
                  {isEn ? "Attendance & HRIS" : "Absensi & HRIS"}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/layanan/erp`} className="transition-colors hover:text-[#45a02e]">
                  {isEn ? "ERP System" : "Sistem ERP"}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/layanan/ecommerce`} className="transition-colors hover:text-[#45a02e]">
                  E-Commerce
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/layanan/lms`} className="transition-colors hover:text-[#45a02e]">
                  {isEn ? "LMS Platform" : "Platform LMS"}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/layanan/mobile`} className="transition-colors hover:text-[#45a02e]">
                  {isEn ? "Mobile Apps" : "Aplikasi Mobile"}
                </Link>
              </li>
              <li className="lg:col-span-2">
                <Link href={`/${lang}/layanan/custom`} className="transition-colors hover:text-[#45a02e]">
                  {isEn ? "Custom Software" : "Custom Software"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Bantuan / Help & Support */}
          <div className="md:col-span-3 lg:col-span-2 text-left">
            <h4 className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-sm sm:text-base font-extrabold text-[#0f172a] mb-4 sm:mb-5">
              {isEn ? "Help & Support" : "Bantuan"}
            </h4>
            <ul className="space-y-3 sm:space-y-3.5 text-xs sm:text-sm font-medium text-slate-600">
              <li>
                <Link href={`/${lang}/kontak`} className="transition-colors hover:text-[#45a02e]">
                  {isEn ? "Free Consultation" : "Konsultasi Gratis"}
                </Link>
              </li>
              <li>
                <SmartNavLink href="#cara-kerja" className="transition-colors hover:text-[#45a02e]">
                  {isEn ? "How We Work" : "Cara Kerja"}
                </SmartNavLink>
              </li>
              <li>
                <a
                  href="https://wa.me/628217601455"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#45a02e]"
                >
                  WhatsApp Support
                </a>
              </li>
              <li>
                <a
                  href="mailto:cs@bidtech.co.id"
                  className="transition-colors hover:text-[#45a02e]"
                >
                  cs@bidtech.co.id
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider Line */}
        <div className="border-t border-slate-200/80 pt-6 sm:pt-7" />

        {/* Bottom Bar: Copyright (Left) & Legal Links (Right) */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-500">
          <p className="text-center sm:text-left font-normal">
            {isEn
              ? "© 2026 PT Solusi Bisnis Jalanin Aja Dulu. All rights reserved."
              : "© 2026 PT Solusi Bisnis Jalanin Aja Dulu. Seluruh hak cipta dilindungi undang-undang."}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-7 font-normal">
            <SmartNavLink href="#contact" className="hover:text-[#45a02e] transition-colors">
              {isEn ? "Terms & Conditions" : "Syarat & Ketentuan"}
            </SmartNavLink>
            <SmartNavLink href="#contact" className="hover:text-[#45a02e] transition-colors">
              {isEn ? "Privacy Policy" : "Kebijakan Privasi"}
            </SmartNavLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
