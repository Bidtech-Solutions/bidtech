import type { Metadata } from "next";
import { KontakV2View } from "@/components/kontak/kontak-v2-view";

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
    title: lang === "en" ? "Contact & Free Consultation" : "Kontak & Konsultasi Gratis",
    description:
      lang === "en"
        ? "Schedule a free consultation with BidTech consultants via WhatsApp, email, or visit our official offices in Batam and Jakarta."
        : "Jadwalkan konsultasi gratis bersama konsultan BidTech lewat WhatsApp, email, atau kunjungi kantor resmi kami di Batam dan Jakarta.",
    alternates: {
      canonical: `/${lang}/kontak`,
      languages: {
        "id-ID": "https://bidtech.co.id/id/kontak",
        "en-US": "https://bidtech.co.id/en/kontak",
      },
    },
  };
}

export default async function KontakPage() {
  return <KontakV2View />;
}
