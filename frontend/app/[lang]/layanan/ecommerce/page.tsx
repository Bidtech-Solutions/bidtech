import type { Metadata } from "next";
import { EcommerceDetailView } from "@/components/layanan/ecommerce/ecommerce-detail-view";
import { ECOMMERCE_DETAIL_COPY } from "@/lib/data/ecommerce-detail";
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
  const copy = ECOMMERCE_DETAIL_COPY[lang];

  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: {
      canonical: `/${lang}/layanan/ecommerce`,
      languages: {
        "id-ID": "https://bidtech.co.id/id/layanan/ecommerce",
        "en-US": "https://bidtech.co.id/en/layanan/ecommerce",
      },
    },
  };
}

export default async function EcommerceDetailPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = toLang((await params).lang);
  return <EcommerceDetailView initialLang={lang} />;
}
