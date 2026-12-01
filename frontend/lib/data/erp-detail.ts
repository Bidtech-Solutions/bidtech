export type ErpModuleIconKey =
  | "inventory"
  | "finance"
  | "purchasing"
  | "sales"
  | "hrm"
  | "project";

export interface ErpModuleItem {
  id: string;
  icon: ErpModuleIconKey;
  iconBgClass: string;
  iconColorClass: string;
  title: string;
  description: string;
  descriptionEn: string;
}

export const ERP_MODULES_DATA: ErpModuleItem[] = [
  {
    id: "inventory",
    icon: "inventory",
    iconBgClass: "bg-amber-50 border-amber-200/70",
    iconColorClass: "text-amber-600",
    title: "Inventory & Warehouse Management",
    description:
      "Kelola stok barang, multi-gudang, keluar-masuk barang, dan laporan persediaan secara real-time dan akurat.",
    descriptionEn:
      "Manage stock levels, multi-warehouse transfers, inbound/outbound goods, and real-time inventory reports accurately.",
  },
  {
    id: "finance",
    icon: "finance",
    iconBgClass: "bg-emerald-50 border-emerald-200/70",
    iconColorClass: "text-emerald-600",
    title: "Finance & Accounting System",
    description:
      "Otomatisasi pembukuan, jurnal, arus kas, piutang-hutang, hingga laporan laba rugi secara cepat dan transparan.",
    descriptionEn:
      "Automate bookkeeping, journals, cash flow, receivables/payables, and profit & loss statements transparently.",
  },
  {
    id: "purchasing",
    icon: "purchasing",
    iconBgClass: "bg-yellow-50 border-yellow-200/80",
    iconColorClass: "text-yellow-700",
    title: "Purchasing & Procurement",
    description:
      "Pengelolaan pembelian, data supplier, persetujuan purchase order (PO), hingga penerimaan barang terintegrasi.",
    descriptionEn:
      "Streamline procurement, vendor directories, purchase order (PO) approvals, and goods receipt tracking.",
  },
  {
    id: "sales",
    icon: "sales",
    iconBgClass: "bg-purple-50 border-purple-200/70",
    iconColorClass: "text-purple-600",
    title: "Sales & Order Management",
    description:
      "Pantau penawaran, pesanan pelanggan, faktur penjualan, riwayat transaksi, dan status pengiriman dalam satu layar.",
    descriptionEn:
      "Track quotations, customer orders, sales invoices, transaction history, and delivery status on one screen.",
  },
  {
    id: "hrm",
    icon: "hrm",
    iconBgClass: "bg-sky-50 border-sky-200/70",
    iconColorClass: "text-sky-600",
    title: "Human Resource Management (HRM)",
    description:
      "Manajemen data karyawan, absensi, cuti, penggajian (payroll), hingga pemantauan performa tim secara terpusat.",
    descriptionEn:
      "Centralize employee records, attendance, leave requests, payroll processing, and team performance evaluations.",
  },
  {
    id: "project",
    icon: "project",
    iconBgClass: "bg-teal-50 border-teal-200/70",
    iconColorClass: "text-teal-600",
    title: "Project Management",
    description:
      "Rencanakan jadwal proyek, alokasi tim, anggaran biaya, serta pantau progres penyelesaian target secara terukur.",
    descriptionEn:
      "Plan project timelines, team allocations, budgets, and monitor milestone completion with measurable precision.",
  },
];

export const ERP_FEATURED_PROJECT_IDS = [
  "sapa-kerja",
  "semestapro",
  "fun-travel",
] as const;

export const ERP_DETAIL_COPY = {
  id: {
    metaTitle: "ERP Development — Satu Sistem untuk Seluruh Operasional Bisnis",
    metaDescription:
      "Tingkatkan efisiensi perusahaan dengan sistem ERP terintegrasi dari BIDTECH. Kelola inventaris, keuangan, pembelian, penjualan, HRM, hingga laporan real-time dalam satu platform.",
    hero: {
      highlight: "Satu Sistem",
      titleRest: "untuk Seluruh Operasional Bisnis Anda",
      description:
        "Tingkatkan efisiensi perusahaan dengan sistem ERP terintegrasi yang dirancang sesuai kebutuhan bisnis. Kelola inventaris, keuangan, pembelian, penjualan, hingga laporan dalam satu platform yang praktis dan terkontrol.",
      cta: "Konsultasi ERP Gratis",
      imageAlt: "Ilustrasi 3D sistem ERP terintegrasi BidTech",
    },
    about: {
      titleLead: "Apa Itu ERP dan",
      titleHighlight: "Bagaimana Cara",
      titleEnd: "Kerjanya?",
      subtitle:
        "Penjelasan sederhana bagaimana sistem ERP menghubungkan seluruh aktivitas operasional perusahaan Anda secara otomatis.",
      heading: "Satu Sistem untuk Mengelola Seluruh Operasional Perusahaan",
      paragraph1:
        "Enterprise Resource Planning (ERP) adalah sistem terpadu yang menghubungkan berbagai aktivitas utama bisnis dalam satu platform — mulai dari pengelolaan stok, keuangan, pembelian, penjualan, hingga sumber daya manusia.",
      paragraph2:
        "Melalui ERP, informasi dari setiap divisi dapat saling terhubung dan diperbarui secara otomatis. Dengan begitu, pimpinan perusahaan dapat memantau kondisi operasional secara real-time, lebih akurat, dan mudah dikontrol.",
      benefitsEyebrow: "MANFAAT UTAMA ERP BIDTECH",
      benefits: [
        "Menyatukan seluruh data operasional perusahaan dalam satu sumber terpusat",
        "Mengurangi pekerjaan manual dan risiko kesalahan input antar departemen",
        "Menyajikan laporan performa real-time untuk pengambilan keputusan lebih cepat",
      ],
      officeImageAlt:
        "Suasana tim kantor BidTech berdiskusi di depan dashboard sistem ERP",
    },
    modules: {
      titleLead: "Jenis-Jenis",
      titleHighlight: "Aplikasi & Modul",
      titleEnd: "ERP BIDTECH",
      subtitle:
        "Modul ERP modular yang dirancang fleksibel untuk mendukung setiap kebutuhan operasional perusahaan Anda.",
    },
    cases: {
      titleLead: "Implementasi",
      titleHighlight: "ERP",
      titleEnd: "yang Kami Kerjakan",
      subtitle:
        "Contoh nyata sistem operasional dan platform digital yang telah kami bangun untuk berbagai sektor bisnis di Indonesia.",
      viewAllCta: "Lihat Semua Solusi ERP",
    },
    waMessage:
      "Halo BidTech, saya ingin konsultasi gratis mengenai pembuatan sistem ERP untuk operasional bisnis kami.",
  },
  en: {
    metaTitle: "ERP Development — One System for Your Entire Business Operations",
    metaDescription:
      "Boost enterprise efficiency with a tailored ERP system by BIDTECH. Manage inventory, finance, purchasing, sales, HRM, and real-time analytics in one unified platform.",
    hero: {
      highlight: "One System",
      titleRest: "for Your Entire Business Operations",
      description:
        "Boost company efficiency with an integrated ERP system tailored to your exact workflows. Manage inventory, finance, purchasing, sales, and executive reports in one controlled platform.",
      cta: "Free ERP Consultation",
      imageAlt: "3D illustration of BidTech integrated ERP system",
    },
    about: {
      titleLead: "What Is ERP and",
      titleHighlight: "How Does It",
      titleEnd: "Work?",
      subtitle:
        "A clear overview of how an ERP platform connects every department across your business automatically.",
      heading: "One Unified Platform to Run Your Entire Company Operations",
      paragraph1:
        "Enterprise Resource Planning (ERP) is an integrated platform that connects core business workflows in one place — from inventory and finance to procurement, sales, and human resources.",
      paragraph2:
        "With ERP, information from every division stays synchronized automatically. Leadership gains real-time visibility across operations with higher accuracy and effortless control.",
      benefitsEyebrow: "KEY BENEFITS OF BIDTECH ERP",
      benefits: [
        "Unifies all company operational data into a single source of truth",
        "Eliminates repetitive manual entry and cross-department data errors",
        "Delivers real-time performance dashboards for faster decision-making",
      ],
      officeImageAlt:
        "BidTech office team collaborating around an ERP analytics dashboard",
    },
    modules: {
      titleLead: "Types of",
      titleHighlight: "Applications & Modules",
      titleEnd: "in BIDTECH ERP",
      subtitle:
        "Flexible, modular ERP capabilities engineered to fit your company's exact operational workflows.",
    },
    cases: {
      titleLead: "ERP",
      titleHighlight: "Implementations",
      titleEnd: "We Have Built",
      subtitle:
        "Real-world operational systems and digital platforms we have delivered across industries in Indonesia.",
      viewAllCta: "View All ERP Solutions",
    },
    waMessage:
      "Hello BidTech, I would like a free consultation regarding building an ERP system for our business operations.",
  },
} as const;
