import type { Metadata } from "next";
import { ServiceDetailV2View } from "@/components/layanan/service-detail-v2-view";
import { SERVICE_DETAILS_V2 } from "@/lib/data/service-details-v2";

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
  const spec = SERVICE_DETAILS_V2.crm;
  return {
    title: spec.metaTitle[lang],
    description: spec.metaDescription[lang],
    alternates: {
      canonical: `/${lang}/layanan/crm`,
      languages: {
        "id-ID": "https://bidtech.co.id/id/layanan/crm",
        "en-US": "https://bidtech.co.id/en/layanan/crm",
      },
    },
  };
}

export default async function CrmDetailPage() {
  return <ServiceDetailV2View slug="crm" />;
}
