import type { Metadata } from "next";
import { CrmDetailView } from "@/components/layanan/crm/crm-detail-view";
import { CRM_DETAIL_COPY } from "@/lib/data/crm-detail";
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
  const copy = CRM_DETAIL_COPY[lang];

  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: {
      canonical: `/${lang}/layanan/crm`,
      languages: {
        "id-ID": "https://bidtech.co.id/id/layanan/crm",
        "en-US": "https://bidtech.co.id/en/layanan/crm",
      },
    },
  };
}

export default async function CrmDetailPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = toLang((await params).lang);
  return <CrmDetailView initialLang={lang} />;
}
