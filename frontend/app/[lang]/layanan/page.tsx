import type { Metadata } from "next";
import { LayananIndexView } from "@/components/layanan/layanan-index-view";

function toLang(value: string): "id" | "en" {
  return value === "en" ? "en" : "id";
}

export function generateStaticParams() {
  return [{ lang: "id" }, { lang: "en" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return {
    title:
      lang === "en"
        ? "Software Development Services — ERP, CRM, E-Commerce, LMS, Mobile & HRIS"
        : "Layanan Pengembangan Sistem — ERP, CRM, E-Commerce, LMS, Mobile & HRIS",
    description:
      lang === "en"
        ? "Explore all 7 BidTech digital engineering services: CRM, Attendance & HRIS, ERP, E-Commerce, LMS, Android & iOS Mobile Apps, and Custom Software."
        : "Jelajahi 7 layanan pengembangan sistem BidTech: CRM, Absensi & HRIS, ERP, E-Commerce Mandiri, LMS, Aplikasi Mobile Android & iOS, dan Custom Software.",
    alternates: {
      canonical: `/${lang}/layanan`,
      languages: {
        "id-ID": "https://bidtech.co.id/id/layanan",
        "en-US": "https://bidtech.co.id/en/layanan",
      },
    },
  };
}

export default async function LayananPage() {
  return <LayananIndexView />;
}
