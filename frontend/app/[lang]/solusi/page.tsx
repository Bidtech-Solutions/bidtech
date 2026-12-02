import type { Metadata } from "next";
import { SolusiV2View } from "@/components/solusi/solusi-v2-view";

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
    title: lang === "en" ? "Featured Products & Solutions" : "Produk & Solusi Unggulan",
    description:
      lang === "en"
        ? "Explore 9 live digital products engineered by BidTech across web portals, Android & iOS mobile apps, POS, and HR attendance systems."
        : "Portofolio 9 proyek nyata yang telah dibangun BidTech: website, aplikasi Android & iOS, POS kasir laundry, serta sistem absensi & HR.",
    alternates: {
      canonical: `/${lang}/solusi`,
      languages: {
        "id-ID": "https://bidtech.co.id/id/solusi",
        "en-US": "https://bidtech.co.id/en/solusi",
      },
    },
  };
}

export default async function SolusiPage() {
  return <SolusiV2View />;
}
