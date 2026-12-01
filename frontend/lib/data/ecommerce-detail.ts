export interface EcommerceFlowStep {
  step: number;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  previewLabel: string;
  previewLabelEn: string;
}

export interface EcommerceReasonCard {
  number: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
}

export interface MarketplacePainSticky {
  id: string;
  tag: string;
  tagEn: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  bgClass: string;
  tapeClass: string;
  tagClass: string;
}

export interface OwnStoreAdvantage {
  id: string;
  icon: "margin" | "brand" | "data" | "sync";
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
}

export const ECOMMERCE_FLOW_STEPS: EcommerceFlowStep[] = [
  {
    step: 1,
    title: "Pelanggan memilih",
    titleEn: "Customers browse",
    description:
      "Pengunjung menjelajahi katalog produk lengkap dengan foto tajam, varian, stok, dan harga transparan kapan saja 24 jam.",
    descriptionEn:
      "Visitors explore your product catalog with crisp imagery, variants, real-time stock, and clear pricing 24/7.",
    previewLabel: "Katalog Produk",
    previewLabelEn: "Product Catalog",
  },
  {
    step: 2,
    title: "Pesan dan bayar",
    titleEn: "Order & pay online",
    description:
      "Checkout cepat dengan beragam metode pembayaran otomatis: QRIS, Virtual Account, transfer bank, hingga kartu kredit.",
    descriptionEn:
      "Seamless checkout with automated payments including QRIS, Virtual Accounts, bank transfers, and cards.",
    previewLabel: "Checkout & Pembayaran",
    previewLabelEn: "Checkout & Payment",
  },
  {
    step: 3,
    title: "Pesanan diproses",
    titleEn: "Order processed",
    description:
      "Notifikasi pesanan masuk instan ke admin, stok berkurang otomatis, dan nota pengiriman siap dicetak dalam sekali klik.",
    descriptionEn:
      "Instant order alerts for your team, automatic inventory deduction, and one-click shipping labels.",
    previewLabel: "Proses Pesanan",
    previewLabelEn: "Order Processing",
  },
  {
    step: 4,
    title: "Barang dikirim",
    titleEn: "Shipped & tracked",
    description:
      "Terhubung dengan kurir lokal maupun nasional — pelanggan dapat memantau resi dan status pengiriman langsung dari website Anda.",
    descriptionEn:
      "Integrated with local and national couriers so customers track deliveries directly on your storefront.",
    previewLabel: "Pelacakan Kurir",
    previewLabelEn: "Shipment Tracking",
  },
];

export const ECOMMERCE_REASONS: EcommerceReasonCard[] = [
  {
    number: "01",
    title: "Pelanggan mencari lewat internet",
    titleEn: "Customers search online first",
    description:
      "Calon pembeli lebih percaya pada bisnis yang memiliki website toko resmi saat mereka mencari produk di Google maupun media sosial.",
    descriptionEn:
      "Shoppers trust brands with an official online storefront when searching on Google or social media.",
  },
  {
    number: "02",
    title: "Brand Anda tampil utuh",
    titleEn: "Your brand stands out fully",
    description:
      "Seluruh tampilan warna, domain, katalog, dan cerita produk dirancang 100% mengikuti identitas brand Anda tanpa gangguan banner pihak ketiga.",
    descriptionEn:
      "Colors, custom domain, catalog layout, and storytelling reflect your brand 100% with zero third-party clutter.",
  },
  {
    number: "03",
    title: "Jualan di ruang milik sendiri",
    titleEn: "Sell in your own digital space",
    description:
      "Tidak perlu berebut perhatian di etalase bersama kompetitor. Setiap pengunjung yang datang fokus melihat produk Anda saja.",
    descriptionEn:
      "Stop fighting side-by-side with competitors on shared shelves — every visitor focuses solely on your products.",
  },
  {
    number: "04",
    title: "Operasional lebih rapi",
    titleEn: "Cleaner daily operations",
    description:
      "Pesanan, pembayaran, ongkos kirim, dan laporan penjualan terekam otomatis tanpa perlu salin-tempel chat secara manual.",
    descriptionEn:
      "Orders, payments, shipping rates, and revenue reports stay organized automatically without manual chat copying.",
  },
];

export const MARKETPLACE_PAINS: MarketplacePainSticky[] = [
  {
    id: "biaya",
    tag: "Biaya",
    tagEn: "Fees",
    title: "Potongan di setiap transaksi",
    titleEn: "Deductions on every sale",
    description:
      "Komisi platform, biaya layanan, dan biaya program promo terus menggerus margin keuntungan dari setiap barang yang laku.",
    descriptionEn:
      "Platform commissions and service fees steadily eat into your profit margin on every single transaction.",
    bgClass: "bg-[#fff6ed] border-orange-200/70",
    tapeClass: "bg-amber-300/80",
    tagClass: "bg-orange-100 text-orange-700",
  },
  {
    id: "persaingan",
    tag: "Persaingan",
    tagEn: "Competition",
    title: "Iklan dibayar, tetap berjejer dengan kompetitor",
    titleEn: "Paid ads sit next to rivals",
    description:
      "Meski Anda sudah bayar iklan, produk serupa dari toko lain dengan harga lebih murah tetap ditampilkan di bawah produk Anda.",
    descriptionEn:
      "Even after paying for ads, cheaper rival products are recommended directly underneath your own listing.",
    bgClass: "bg-[#f2fbf0] border-emerald-200/70",
    tapeClass: "bg-lime-300/80",
    tagClass: "bg-emerald-100 text-emerald-700",
  },
  {
    id: "data",
    tag: "Data",
    tagEn: "Data",
    title: "Pelanggan bukan milik Anda",
    titleEn: "You don't own customer data",
    description:
      "Data kontak dan riwayat belanja pembeli dikuasai platform sehingga sulit melakukan promosi ulang atau program loyalitas mandiri.",
    descriptionEn:
      "Buyer contact details stay locked inside the marketplace, limiting direct remarketing and loyalty programs.",
    bgClass: "bg-[#fff8ee] border-amber-200/70",
    tapeClass: "bg-orange-300/80",
    tagClass: "bg-amber-100 text-amber-800",
  },
  {
    id: "kontrol",
    tag: "Kontrol",
    tagEn: "Control",
    title: "Aturan bisa berubah tiba-tiba",
    titleEn: "Rules change overnight",
    description:
      "Kenaikan biaya admin, perubahan algoritma pencarian, hingga pembatasan akun dapat terjadi sewaktu-waktu di luar kendali Anda.",
    descriptionEn:
      "Fee hikes, ranking algorithm shifts, or sudden store restrictions happen anytime outside your control.",
    bgClass: "bg-[#f2f8ff] border-sky-200/70",
    tapeClass: "bg-sky-300/80",
    tagClass: "bg-sky-100 text-sky-700",
  },
];

export const OWN_STORE_ADVANTAGES: OwnStoreAdvantage[] = [
  {
    id: "margin",
    icon: "margin",
    title: "Margin penuh di tangan Anda",
    titleEn: "Keep 100% of your margins",
    description:
      "Tanpa potongan komisi per transaksi. Seluruh keuntungan penjualan masuk utuh ke bisnis Anda sehingga lebih leluasa memberi diskon atau memutar modal.",
    descriptionEn:
      "Zero per-transaction marketplace commissions — every rupiah of margin stays in your business for growth and promos.",
  },
  {
    id: "brand",
    icon: "brand",
    title: "Brand dan tampilan milik Anda",
    titleEn: "Full brand & design ownership",
    description:
      "Gunakan domain resmi perusahaan, desain berkarakter, serta promo fleksibel yang meningkatkan kredibilitas di mata pembeli.",
    descriptionEn:
      "Run on your official domain with tailored visuals and flexible campaigns that elevate customer trust.",
  },
  {
    id: "data",
    icon: "data",
    title: "Data pelanggan 100% milik Anda",
    titleEn: "Complete customer data ownership",
    description:
      "Miliki database pembeli, riwayat pesanan, dan kirim penawaran eksklusif lewat WhatsApp atau email kapan pun produk baru rilis.",
    descriptionEn:
      "Own your customer database and order history to run direct WhatsApp or email repeat-purchase campaigns.",
  },
  {
    id: "sync",
    icon: "sync",
    title: "Terhubung ke stok & kasir",
    titleEn: "Synced with inventory & finance",
    description:
      "Toko online dapat diintegrasikan langsung dengan gudang, sistem ERP/CRM, kurir pengiriman, dan pembukuan otomatis.",
    descriptionEn:
      "Connect your storefront directly with warehouse inventory, ERP/CRM systems, couriers, and automated accounting.",
  },
];

export const ECOMMERCE_FEATURED_PROJECT_IDS = [
  "sapa-kerja",
  "semestapro",
  "fun-travel",
] as const;

export const ECOMMERCE_DETAIL_COPY = {
  id: {
    metaTitle: "E-Commerce Development — Punya Toko Online Sendiri Tanpa Potongan Komisi",
    metaDescription:
      "Bangun website toko online profesional milik sendiri bersama BIDTECH. Dilengkapi katalog produk, pembayaran otomatis QRIS/VA, ongkir kurir, dan margin penuh tanpa potongan komisi.",
    hero: {
      titleLead: "Punya",
      titleHighlight: "Toko Online Sendiri,",
      titleEnd: "Bukan Numpang di Lapak Orang",
      description:
        "Platform toko online dengan brand sendiri — katalog produk, keranjang, pembayaran otomatis, pengiriman, dan laporan penjualan dalam satu sistem yang sepenuhnya milik Anda.",
      cta: "Konsultasi E-Commerce Gratis",
      imageAlt: "Ilustrasi HD toko online E-Commerce BidTech",
    },
    whatIs: {
      titleLead: "Apa Itu",
      titleHighlight: "E-Commerce",
      titleEnd: "?",
      subtitle:
        "Website toko online yang sepenuhnya milik bisnis Anda — mulai dari katalog produk, pembayaran otomatis, sampai pelacakan pengiriman.",
    },
    whyNeed: {
      titleLead: "Mengapa Bisnis Anda Butuh",
      titleHighlight: "E-Commerce Sendiri",
      subtitle:
        "Empat alasan nyata mengapa bisnis modern mulai membangun toko online resmi sebagai aset jangka panjang.",
    },
    marketplace: {
      titleLead: "Berjualan di Marketplace Itu Seperti",
      titleHighlight: "Menyewa Lapak",
      subtitle:
        "Marketplace bagus untuk mulai dikenal, tetapi mengandalkannya sepenuhnya berarti margin, data pembeli, dan aturan bisnis bukan di tangan Anda.",
      calcEyebrow: "SIMULASI",
      calcTitle: "Berapa biaya komisi yang Anda bayar?",
      revenueLabel: "Omzet bulanan Anda (Rp)",
      commissionLabel: "Rata-rata komisi marketplace (%)",
      perMonthLabel: "Per bulan",
      perYearLabel: "Per tahun",
      calcFootnote:
        "Dengan toko online sendiri, potensi penghematan komisi tersebut dapat diputar kembali untuk promosi & pertumbuhan brand Anda.",
    },
    advantages: {
      titleLead: "Kelebihan Punya",
      titleHighlight: "Toko Online",
      titleEnd: "Sendiri",
      subtitle:
        "Kendali penuh atas keuntungan, tampilan brand, dan data pelanggan dalam satu aset digital jangka panjang.",
      learnMore: "Pelajari lebih lanjut",
    },
    cases: {
      titleLead: "Implementasi",
      titleHighlight: "E-Commerce",
      titleEnd: "yang Kami Kerjakan",
      subtitle:
        "Beberapa platform transaksi dan sistem digital yang telah kami bangun untuk bisnis di Indonesia.",
      viewAllCta: "Lihat Semua Solusi E-Commerce",
    },
    waMessage:
      "Halo BidTech, saya ingin konsultasi gratis mengenai pembuatan website E-Commerce / toko online sendiri untuk bisnis kami.",
  },
  en: {
    metaTitle: "E-Commerce Development — Own Your Online Store Without Marketplace Commissions",
    metaDescription:
      "Launch a custom branded online store with BIDTECH. Features product catalogs, automated QRIS/VA payments, courier shipping, and 100% margin ownership.",
    hero: {
      titleLead: "Own Your",
      titleHighlight: "Online Store,",
      titleEnd: "Don't Just Rent Someone Else's Stall",
      description:
        "A branded e-commerce platform you truly own — product catalog, cart, automated payments, courier shipping, and sales reports unified in one system.",
      cta: "Free E-Commerce Consultation",
      imageAlt: "HD illustration of BidTech E-Commerce storefront",
    },
    whatIs: {
      titleLead: "What Is",
      titleHighlight: "E-Commerce",
      titleEnd: "?",
      subtitle:
        "An online storefront completely owned by your brand — from product discovery and automated checkout to courier tracking.",
    },
    whyNeed: {
      titleLead: "Why Your Business Needs",
      titleHighlight: "Its Own E-Commerce",
      subtitle:
        "Four practical reasons why growing brands invest in an independent online store as a long-term digital asset.",
    },
    marketplace: {
      titleLead: "Selling Only on Marketplaces Is Like",
      titleHighlight: "Renting a Stall",
      subtitle:
        "Marketplaces help with initial reach, yet relying on them completely leaves your margins, buyer data, and store rules out of your hands.",
      calcEyebrow: "SIMULATOR",
      calcTitle: "How much commission are you paying?",
      revenueLabel: "Monthly revenue (IDR)",
      commissionLabel: "Average marketplace fee (%)",
      perMonthLabel: "Per month",
      perYearLabel: "Per year",
      calcFootnote:
        "With your own storefront, those commission savings can be reinvested directly into marketing and brand growth.",
    },
    advantages: {
      titleLead: "Advantages of",
      titleHighlight: "Owning Your",
      titleEnd: "Online Store",
      subtitle:
        "Complete control over profit margins, brand experience, and customer data in one lasting digital asset.",
      learnMore: "Learn more",
    },
    cases: {
      titleLead: "E-Commerce",
      titleHighlight: "Implementations",
      titleEnd: "We Have Built",
      subtitle:
        "Real commerce and digital platforms we have engineered for Indonesian businesses.",
      viewAllCta: "View All E-Commerce Solutions",
    },
    waMessage:
      "Hello BidTech, I would like a free consultation regarding building our own custom E-Commerce online store.",
  },
} as const;
