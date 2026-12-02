export interface SolutionItem {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  slug: string;
  imageSrc: string;
}

export const SOLUTIONS_DATA: SolutionItem[] = [
  {
    id: "erp",
    title: "ERP Development",
    titleEn: "ERP Development",
    description:
      "Integrasikan operasional bisnis melalui satu sistem yang membantu mengelola stok, keuangan, pembelian, dan proses kerja agar lebih efisien dan terkontrol.",
    descriptionEn:
      "Integrate business operations through a single system managing inventory, finance, purchasing, and workflows efficiently.",
    slug: "erp",
    imageSrc: "/images/services/erp.webp",
  },
  {
    id: "crm",
    title: "CRM Development",
    titleEn: "CRM Development",
    description:
      "Kelola prospek, interaksi pelanggan, pipeline penjualan, dan retensi klien secara terpusat untuk meningkatkan konversi bisnis secara konsisten.",
    descriptionEn:
      "Manage leads, customer interactions, sales pipelines, and client retention in one centralized platform to drive consistent conversions.",
    slug: "crm",
    imageSrc: "/images/services/crm.webp",
  },
  {
    id: "hris",
    title: "Absensi & HRIS",
    titleEn: "Attendance & HRIS",
    description:
      "Pantau kehadiran tim kantor maupun lapangan secara real-time dengan absensi GPS/selfie, jadwal shift, izin cuti, dan rekap telat otomatis.",
    descriptionEn:
      "Track office and field attendance in real-time with GPS selfie check-ins, shift schedules, leave approvals, and instant attendance recaps.",
    slug: "hris",
    imageSrc: "/images/v2/hris-hero.webp",
  },
  {
    id: "lms",
    title: "LMS Development",
    titleEn: "LMS Development",
    description:
      "Bangun platform pembelajaran digital interaktif untuk institusi pendidikan maupun pelatihan korporasi lengkap dengan materi, kuis, sertifikat, dan analitik.",
    descriptionEn:
      "Build interactive digital learning platforms for schools, campuses, and corporate training complete with courses, quizzes, certificates, and analytics.",
    slug: "lms",
    imageSrc: "/images/services/lms.webp",
  },
  {
    id: "android",
    title: "Aplikasi Android",
    titleEn: "Android Application",
    description:
      "Hadirkan bisnis Anda di perangkat Android melalui aplikasi mobile yang responsif, intuitif, dan dirancang sesuai kebutuhan pengguna serta proses bisnis.",
    descriptionEn:
      "Bring your business to Android devices through responsive, intuitive mobile apps tailored to your users and business processes.",
    slug: "android",
    imageSrc: "/images/services/android.webp",
  },
  {
    id: "ecommerce",
    title: "E-Commerce",
    titleEn: "E-Commerce Platform",
    description:
      "Bangun toko online profesional untuk memasarkan produk, menerima pesanan, dan transaksi otomatis dengan pengalaman belanja yang mulus.",
    descriptionEn:
      "Build professional online storefronts to market products, receive orders, and automate transactions with seamless shopping experiences.",
    slug: "ecommerce",
    imageSrc: "/images/services/ecommerce.webp",
  },
  {
    id: "custom",
    title: "Custom Software",
    titleEn: "Custom Software",
    description:
      "Kembangkan solusi perangkat lunak khusus dan dashboard bisnis yang disesuaikan presisi dengan alur kerja, otomasi data, dan skala usaha Anda.",
    descriptionEn:
      "Engineer tailored software solutions and custom dashboards built with precision for your exact workflows and enterprise scale.",
    slug: "custom",
    imageSrc: "/images/services/custom-software-v2.webp",
  },
];
