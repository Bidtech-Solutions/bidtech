import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const baseUrl = "https://bidtech.co.id";

const SERVICE_SLUGS = ["crm", "erp", "ecommerce", "lms", "mobile", "custom", "hris"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const currentDate = new Date();
  const locales = ["id", "en"] as const;

  const coreEntries: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 1.0,
    },
    ...locales.flatMap((lang) => [
      {
        url: `${baseUrl}/${lang}`,
        lastModified: currentDate,
        changeFrequency: "daily" as const,
        priority: lang === "id" ? 1.0 : 0.9,
      },
      {
        url: `${baseUrl}/${lang}/layanan`,
        lastModified: currentDate,
        changeFrequency: "weekly" as const,
        priority: 0.9,
      },
      {
        url: `${baseUrl}/${lang}/solusi`,
        lastModified: currentDate,
        changeFrequency: "weekly" as const,
        priority: 0.9,
      },
      {
        url: `${baseUrl}/${lang}/kontak`,
        lastModified: currentDate,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      },
      ...SERVICE_SLUGS.map((slug) => ({
        url: `${baseUrl}/${lang}/layanan/${slug}`,
        lastModified: currentDate,
        changeFrequency: "weekly" as const,
        priority: 0.85,
      })),
    ]),
    {
      url: `${baseUrl}/template-website`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  return coreEntries;
}
