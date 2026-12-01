export interface MobileBenefitCard {
  id: string;
  eyebrow: string;
  eyebrowEn: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  side: "left" | "right";
}

export interface MobileTechItem {
  name: string;
  role: string;
  roleEn: string;
}

export const MOBILE_BENEFIT_CARDS: MobileBenefitCard[] = [
  {
    id: "push-retention",
    eyebrow: "RETENSI & NOTIFIKASI",
    eyebrowEn: "RETENTION & PUSH",
    title: "Retensi Pelanggan & Push Notification Langsung",
    titleEn: "Customer Retention & Instant Push Notifications",
    description:
      "Kirim promo, pengingat pesanan, hingga update status langsung ke layar HP pelanggan tanpa biaya iklan berulang.",
    descriptionEn:
      "Send promos, order reminders, and live status updates directly to customer lock screens with zero recurring ad spend.",
    side: "left",
  },
  {
    id: "offline-fast",
    eyebrow: "AKSES 24/7 & OFFLINE",
    eyebrowEn: "24/7 & OFFLINE ACCESS",
    title: "Akses Cepat 24/7 & Offline Capabilities",
    titleEn: "Fast 24/7 Access & Offline Capabilities",
    description:
      "Pelanggan maupun staf lapangan tetap dapat membuka data penting dan mencatat transaksi meski sinyal internet sedang tidak stabil.",
    descriptionEn:
      "Customers and field teams can access critical data and record activity smoothly even on unstable mobile networks.",
    side: "left",
  },
  {
    id: "native-ux",
    eyebrow: "PERFORMA NATIVE",
    eyebrowEn: "NATIVE EXPERIENCE",
    title: "Pengalaman Pengguna Jauh Lebih Cepat & Halus",
    titleEn: "Faster, Smoother Native User Experience",
    description:
      "Animasi responsif 60fps, login biometrik sidik jari/Face ID, akses kamera & GPS langsung untuk pengalaman terbaik.",
    descriptionEn:
      "Fluid 60fps interactions, biometric fingerprint/Face ID login, and direct camera & GPS access built for speed.",
    side: "right",
  },
  {
    id: "store-credibility",
    eyebrow: "KREDIBILITAS BRAND",
    eyebrowEn: "BRAND CREDIBILITY",
    title: "Kredibilitas Brand di Toko Aplikasi Resmi",
    titleEn: "Brand Credibility on Official App Stores",
    description:
      "Hadir resmi di Google Play Store dan Apple App Store meningkatkan kepercayaan konsumen serta membedakan bisnis Anda dari kompetitor.",
    descriptionEn:
      "Publishing officially on Google Play Store and Apple App Store boosts customer trust and sets your brand apart.",
    side: "right",
  },
];

export const MOBILE_TECH_STACK: MobileTechItem[] = [
  { name: "Flutter", role: "Cross-Platform", roleEn: "Cross-Platform" },
  { name: "React Native", role: "Cross-Platform", roleEn: "Cross-Platform" },
  { name: "Kotlin", role: "Native Android", roleEn: "Native Android" },
  { name: "Swift / SwiftUI", role: "Native iOS", roleEn: "Native iOS" },
  { name: "Go / Node.js", role: "Backend API", roleEn: "Backend API" },
  { name: "PostgreSQL", role: "Database Andal", roleEn: "Reliable Database" },
];

export const MOBILE_FEATURED_PROJECT_IDS = [
  "ayo-cuci",
  "sapa-kerja",
  "semestapro",
] as const;

export const MOBILE_DETAIL_COPY = {
  id: {
    metaTitle: "Aplikasi Mobile Android & iOS — Cepat, Skalabel & Siap Rilis",
    metaDescription:
      "Bangun aplikasi Android & iOS kustom bersama BIDTECH dari konsep hingga rilis di Google Play Store & Apple App Store. Menggunakan Flutter, React Native, Kotlin, dan Swift.",
    hero: {
      titleLead: "Bangun Aplikasi Android & iOS Kustom yang",
      titleHighlight: "Cepat, Skalabel,",
      titleEnd: "dan Siap Bersaing di Pasar",
      description:
        "Dari konsep hingga rilis resmi di Google Play Store & Apple App Store. BidTech membangun aplikasi mobile kustom dengan performa tinggi, UX intuitif, dan keamanan tangguh.",
      cta: "Konsultasi Aplikasi Gratis",
      imageAlt: "Ilustrasi HD pengembangan aplikasi mobile Android dan iOS BidTech",
    },
    whyMobile: {
      titleLead: "Mengapa Bisnis Anda Membutuhkan",
      titleHighlight: "Aplikasi Mobile",
      titleEnd: "Sendiri?",
      subtitle:
        "Pengguna menghabiskan mayoritas waktunya di smartphone — aplikasi khusus membawa bisnis Anda selalu berada dalam genggaman pelanggan.",
    },
    ecosystems: {
      titleLead: "Dua Ekosistem Terbesar,",
      titleHighlight: "Siap Dikuasai",
      titleEnd: "Bisnis Anda",
      subtitle:
        "Kami merancang aplikasi yang patuh penuh terhadap standar kualitas Google Play Store dan Apple App Store.",
      android: {
        title: "Platform Android",
        description:
          "Jangkau mayoritas pengguna smartphone di Indonesia lewat Google Play Store dengan performa ringan di berbagai tipe perangkat, integrasi QRIS, GPS, dan notifikasi real-time.",
        storeBadge: "Google Play Store Ready",
        standardBadge: "Standar Material 3",
      },
      ios: {
        title: "Platform iOS",
        description:
          "Hadirkan pengalaman premium bagi pengguna iPhone & iPad di Apple App Store dengan keamanan enkripsi tinggi, Face ID, serta transisi antarmuka yang mulus.",
        storeBadge: "Apple App Store Ready",
        standardBadge: "Standar Human Interface",
      },
    },
    tech: {
      titleLead: "Teknologi Terpilih Tanpa",
      titleHighlight: "Legacy Code",
      subtitle:
        "Stack modern berstandar industri yang cepat dirawat, hemat biaya jangka panjang, dan siap menangani ribuan pengguna aktif.",
    },
    cases: {
      titleLead: "Implementasi",
      titleHighlight: "Aplikasi Mobile",
      titleEnd: "yang Kami Kerjakan",
      subtitle:
        "Beberapa aplikasi mobile & sistem operasional lintas platform yang telah kami bangun untuk klien di Indonesia.",
      viewAllCta: "Lihat Semua Solusi Aplikasi Mobile",
    },
    waMessage:
      "Halo BidTech, saya ingin konsultasi gratis mengenai pembuatan aplikasi mobile Android / iOS untuk bisnis kami.",
  },
  en: {
    metaTitle: "Android & iOS Mobile Apps — Fast, Scalable & Store-Ready",
    metaDescription:
      "Build custom Android & iOS applications with BIDTECH from concept to Google Play Store & Apple App Store launch using Flutter, React Native, Kotlin, and Swift.",
    hero: {
      titleLead: "Build Custom Android & iOS Apps That Are",
      titleHighlight: "Fast, Scalable,",
      titleEnd: "and Market-Ready",
      description:
        "From concept to official release on Google Play Store & Apple App Store. BidTech engineers custom mobile apps with high performance, intuitive UX, and enterprise security.",
      cta: "Free App Consultation",
      imageAlt: "HD illustration of BidTech Android and iOS mobile app development",
    },
    whyMobile: {
      titleLead: "Why Does Your Business Need",
      titleHighlight: "Its Own Mobile App",
      titleEnd: "?",
      subtitle:
        "Customers spend most of their digital time on smartphones — a dedicated app keeps your business one tap away.",
    },
    ecosystems: {
      titleLead: "Two Largest Ecosystems,",
      titleHighlight: "Ready to Conquer",
      titleEnd: "for Your Brand",
      subtitle:
        "We build mobile applications compliant with both Google Play Store and Apple App Store engineering guidelines.",
      android: {
        title: "Android Platform",
        description:
          "Reach the widest smartphone audience via Google Play Store with smooth performance across devices, QRIS payments, GPS tracking, and instant push notifications.",
        storeBadge: "Google Play Store Ready",
        standardBadge: "Material 3 Standard",
      },
      ios: {
        title: "iOS Platform",
        description:
          "Deliver a refined premium experience for iPhone & iPad users on Apple App Store featuring strong encryption, Face ID, and fluid native transitions.",
        storeBadge: "Apple App Store Ready",
        standardBadge: "Human Interface Standard",
      },
    },
    tech: {
      titleLead: "Curated Modern Stack Without",
      titleHighlight: "Legacy Code",
      subtitle:
        "Industry-proven technologies engineered for maintainability, long-term cost efficiency, and seamless scaling.",
    },
    cases: {
      titleLead: "Mobile App",
      titleHighlight: "Implementations",
      titleEnd: "We Have Delivered",
      subtitle:
        "Real-world mobile apps and cross-platform business systems built for Indonesian companies.",
      viewAllCta: "View All Mobile App Solutions",
    },
    waMessage:
      "Hello BidTech, I would like a free consultation regarding building a custom Android / iOS mobile application for our business.",
  },
} as const;
