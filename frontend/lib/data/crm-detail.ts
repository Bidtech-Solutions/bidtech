export type CrmFunctionIconKey = "customer" | "pipeline" | "lead" | "analytics";

export interface CrmFunctionItem {
  id: string;
  icon: CrmFunctionIconKey;
  title: string;
  description: string;
  descriptionEn: string;
  highlights: string[];
  highlightsEn: string[];
}

export interface CrmEssentialCard {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
}

export interface CrmBenefitRow {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  imageSrc: string;
  imageAlt: string;
  imageAltEn: string;
  imagePosition: "left" | "right";
}

export const CRM_ESSENTIAL_CARDS: CrmEssentialCard[] = [
  {
    id: "single-source",
    title: "Pusat Data Pelanggan Terpadu (Single Source of Truth)",
    titleEn: "Unified Customer Hub (Single Source of Truth)",
    description:
      "Kumpulkan riwayat prospek, kontak, transaksi, hingga catatan interaksi tim dalam satu database terpusat yang rapi dan mudah dicari kapan saja.",
    descriptionEn:
      "Centralize leads, contacts, deal history, and team interaction notes into one structured database accessible anytime.",
  },
  {
    id: "sales-automation",
    title: "Otomatisasi Penjualan & Follow-Up Cerdas",
    titleEn: "Sales Automation & Smart Follow-Ups",
    description:
      "Kelola tahapan penjualan dari prospek awal hingga closing dengan pengingat follow-up otomatis agar tidak ada peluang bisnis yang terlewat.",
    descriptionEn:
      "Manage every sales stage from first inquiry to closing with automated follow-up reminders so no opportunity slips away.",
  },
  {
    id: "data-analytics",
    title: "Prediksi & Analitik Penjualan Berbasis Data",
    titleEn: "Data-Driven Sales Forecasting & Analytics",
    description:
      "Pantau performa tim sales, tingkat konversi, hingga proyeksi omzet secara real-time untuk mendukung pengambilan keputusan bisnis yang akurat.",
    descriptionEn:
      "Monitor sales team performance, conversion rates, and revenue projections in real-time for smarter business decisions.",
  },
];

export const CRM_FUNCTIONS_DATA: CrmFunctionItem[] = [
  {
    id: "customer-management",
    icon: "customer",
    title: "Customer Management",
    description:
      "Kelola profil lengkap pelanggan, histori interaksi, preferensi layanan, serta segmentasi klien secara terpusat dalam satu tampilan.",
    descriptionEn:
      "Manage complete customer profiles, interaction timelines, preferences, and client segmentation in one unified view.",
    highlights: ["Profil 360° Pelanggan", "Histori Chat & Transaksi"],
    highlightsEn: ["360° Customer Profiles", "Chat & Deal History"],
  },
  {
    id: "sales-pipeline",
    icon: "pipeline",
    title: "Sales Pipeline",
    description:
      "Pantau setiap tahapan prospek mulai dari lead masuk, penawaran, negosiasi, hingga closing dengan visualisasi pipeline yang jelas.",
    descriptionEn:
      "Track every deal stage from incoming lead and quotation to negotiation and closing on a visual sales pipeline.",
    highlights: ["Kanban Tahapan Deal", "Target & Prioritas Sales"],
    highlightsEn: ["Visual Deal Stages", "Sales Targets & Priority"],
  },
  {
    id: "lead-tracking",
    icon: "lead",
    title: "Lead Tracking",
    description:
      "Lacak sumber prospek dari WhatsApp, website, media sosial, maupun tim lapangan secara otomatis tanpa ada data calon pembeli tercecer.",
    descriptionEn:
      "Capture and track leads automatically across WhatsApp, website forms, social media, and field teams without losing prospects.",
    highlights: ["Sumber Prospek Otomatis", "Distribusi ke Tim Sales"],
    highlightsEn: ["Auto Lead Capture", "Smart Sales Routing"],
  },
  {
    id: "sales-analytics",
    icon: "analytics",
    title: "Sales Analytics",
    description:
      "Analisis performa penjualan, rasio konversi, nilai transaksi rata-rata, dan laporan omzet real-time langsung dari dashboard pimpinan.",
    descriptionEn:
      "Analyze sales performance, conversion ratios, average deal size, and real-time revenue reports from an executive dashboard.",
    highlights: ["Laporan Omzet Real-Time", "KPI Performa Tim"],
    highlightsEn: ["Real-Time Revenue Reports", "Team Performance KPIs"],
  },
];

export const CRM_BENEFITS_DATA: CrmBenefitRow[] = [
  {
    id: "faster-sales",
    title: "Proses Penjualan Lebih Cepat dan Terarah",
    titleEn: "Faster, More Focused Sales Execution",
    description:
      "Kelola prospek, jadwalkan follow-up, dan pantau setiap peluang penjualan secara sistematis agar tim sales dapat bekerja lebih efektif dan terukur.",
    descriptionEn:
      "Organize prospects, schedule follow-ups, and track every active opportunity systematically so your sales team closes deals faster.",
    imageSrc: "/images/services/crm-benefit-office-1.webp",
    imageAlt: "Tim BidTech bekerja bersama di kantor untuk mengelola proses penjualan dan sistem CRM",
    imageAltEn: "BidTech office team collaborating on sales workflows and CRM systems",
    imagePosition: "left",
  },
  {
    id: "secure-customer-data",
    title: "Data Pelanggan Lebih Aman dan Terkontrol",
    titleEn: "Safer, Fully Controlled Customer Data",
    description:
      "Seluruh data pelanggan tersimpan rapi dalam satu sistem terpusat dengan pengaturan hak akses berlapis, mengurangi risiko kehilangan data saat pergantian staf.",
    descriptionEn:
      "Keep all customer records secure in one centralized platform with role-based permissions, preventing data loss during staff transitions.",
    imageSrc: "/images/services/crm-benefit-office-2.webp",
    imageAlt: "Suasana ruang kerja tim BidTech dengan logo 3D BidTech menjaga keamanan data pelanggan",
    imageAltEn: "BidTech office workspace with 3D BidTech wall signage managing customer data securely",
    imagePosition: "right",
  },
  {
    id: "team-efficiency",
    title: "Efisiensi Kerja Tim Lebih Optimal",
    titleEn: "Higher Operational Efficiency Across Teams",
    description:
      "Kurangi pekerjaan administratif yang berulang melalui pencatatan otomatis sehingga tim dapat fokus membangun relasi pelanggan dan meningkatkan pendapatan.",
    descriptionEn:
      "Eliminate repetitive administrative work through smart automation so your team can focus on building relationships and growing revenue.",
    imageSrc: "/images/services/crm-benefit-dashboard.webp",
    imageAlt: "Tampilan dashboard analitik CRM di laptop meja kerja modern",
    imageAltEn: "CRM analytics dashboard displayed on a modern office desk laptop",
    imagePosition: "left",
  },
];

export const CRM_FEATURED_PROJECT_IDS = [
  "sapa-kerja",
  "semestapro",
  "fun-travel",
] as const;

export const CRM_DETAIL_COPY = {
  id: {
    metaTitle: "CRM Development — Solusi CRM Terintegrasi untuk Pertumbuhan Bisnis",
    metaDescription:
      "Bangun hubungan pelanggan lebih kuat, kelola sales pipeline, lacak prospek, dan pantau analitik penjualan real-time dengan sistem CRM kustom dari BIDTECH.",
    hero: {
      titleLead: "Solusi CRM Terintegrasi untuk",
      titleHighlight: "Pertumbuhan Bisnis",
      titleEnd: "Anda",
      description:
        "Bangun hubungan pelanggan yang lebih kuat, kelola pipeline penjualan, dan tingkatkan konversi bisnis dengan sistem CRM terpadu yang mudah digunakan oleh seluruh tim.",
      cta: "Konsultasi CRM Gratis",
      imageAlt: "Ilustrasi HD sistem CRM terintegrasi BidTech",
    },
    essential: {
      titleLead: "Apa Itu",
      titleHighlight: "CRM",
      titleEnd: "& Mengapa Esensial?",
      subtitle:
        "CRM (Customer Relationship Management) adalah sistem terpadu untuk mengelola seluruh interaksi, data prospek, dan hubungan pelanggan dalam satu platform agar tim bekerja lebih cepat dan terukur.",
    },
    functions: {
      title: "Fungsi Utama CRM untuk Skalabilitas Bisnis",
      subtitle:
        "Dirancang khusus mengikuti alur kerja tim penjualan & layanan pelanggan Anda untuk memastikan data selalu terintegrasi dan siap mendukung pertumbuhan jangka panjang.",
      detailLink: "Konsultasi fitur",
    },
    benefits: {
      titleLead: "Manfaat Nyata CRM untuk Efisiensi &",
      titleHighlight: "Pendapatan Bisnis",
      subtitle:
        "Dampak langsung yang dirasakan perusahaan setelah mengadopsi sistem CRM terintegrasi bersama BIDTECH.",
    },
    cases: {
      titleLead: "Portofolio",
      titleHighlight: "Sistem CRM",
      titleEnd: "yang Sukses Kami Kembangkan",
      subtitle:
        "Beberapa platform bisnis dan sistem pengelolaan pelanggan yang telah kami rancang untuk berbagai sektor industri di Indonesia.",
      viewAllCta: "Lihat Semua Solusi CRM",
    },
    waMessage:
      "Halo BidTech, saya ingin konsultasi gratis mengenai pembuatan sistem CRM untuk meningkatkan penjualan dan pengelolaan pelanggan bisnis kami.",
  },
  en: {
    metaTitle: "CRM Development — Integrated CRM Solutions for Business Growth",
    metaDescription:
      "Strengthen customer relationships, manage sales pipelines, track leads, and monitor real-time sales analytics with custom CRM systems engineered by BIDTECH.",
    hero: {
      titleLead: "Integrated CRM Solutions for Your",
      titleHighlight: "Business Growth",
      titleEnd: "",
      description:
        "Build stronger customer relationships, streamline your sales pipeline, and boost conversions with a tailored CRM platform designed for effortless daily use.",
      cta: "Free CRM Consultation",
      imageAlt: "HD illustration of BidTech integrated CRM platform",
    },
    essential: {
      titleLead: "What Is",
      titleHighlight: "CRM",
      titleEnd: "& Why Is It Essential?",
      subtitle:
        "CRM (Customer Relationship Management) unifies every lead, conversation, and client relationship into one platform so your team works faster with measurable precision.",
    },
    functions: {
      title: "Core CRM Capabilities for Scalable Growth",
      subtitle:
        "Engineered around your sales and customer service workflows so data stays synchronized and ready to scale with your business.",
      detailLink: "Discuss feature",
    },
    benefits: {
      titleLead: "Real CRM Impact for Efficiency &",
      titleHighlight: "Revenue Growth",
      subtitle:
        "Tangible improvements businesses experience after adopting an integrated BIDTECH CRM platform.",
    },
    cases: {
      titleLead: "CRM",
      titleHighlight: "Portfolio",
      titleEnd: "We Have Delivered",
      subtitle:
        "Selected client platforms and customer-management systems we have successfully built across Indonesian industries.",
      viewAllCta: "View All CRM Solutions",
    },
    waMessage:
      "Hello BidTech, I would like a free consultation regarding building a custom CRM system for our sales and customer management.",
  },
} as const;
