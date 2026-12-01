import type { Metadata } from "next";
import { MobileDetailView } from "@/components/layanan/mobile/mobile-detail-view";
import { MOBILE_DETAIL_COPY } from "@/lib/data/mobile-detail";
import type { Lang } from "@/lib/i18n";

function toLang(value: string): Lang {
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
  const copy = MOBILE_DETAIL_COPY[lang];

  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: {
      canonical: `/${lang}/layanan/mobile`,
      languages: {
        "id-ID": "https://bidtech.co.id/id/layanan/mobile",
        "en-US": "https://bidtech.co.id/en/layanan/mobile",
      },
    },
  };
}

export default async function MobileDetailPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = toLang((await params).lang);
  return <MobileDetailView initialLang={lang} />;
}
