import type { Metadata } from "next";
import { ErpDetailView } from "@/components/layanan/erp/erp-detail-view";
import { ERP_DETAIL_COPY } from "@/lib/data/erp-detail";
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
  const copy = ERP_DETAIL_COPY[lang];

  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: {
      canonical: `/${lang}/layanan/erp`,
      languages: {
        "id-ID": "https://bidtech.co.id/id/layanan/erp",
        "en-US": "https://bidtech.co.id/en/layanan/erp",
      },
    },
  };
}

export default async function ErpDetailPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = toLang((await params).lang);
  return <ErpDetailView initialLang={lang} />;
}
