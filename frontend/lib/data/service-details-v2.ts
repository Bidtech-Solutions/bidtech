export type ServiceDetailSlug =
  | "crm"
  | "erp"
  | "ecommerce"
  | "lms"
  | "mobile"
  | "custom"
  | "hris";

export interface LocalizedText {
  id: string;
  en: string;
}

export interface ServiceDetailV2Spec {
  slug: ServiceDetailSlug;
  metaTitle: LocalizedText;
  metaDescription: LocalizedText;
  breadcrumb: LocalizedText;
  hero: {
    titleLine1: LocalizedText;
    titleHighlight: LocalizedText;
    description: LocalizedText;
    primaryCta: LocalizedText;
    secondaryCta: LocalizedText;
    image: string;
    waMessage: LocalizedText;
  };
  analogy: {
    eyebrow: LocalizedText;
    title: LocalizedText;
    description: LocalizedText;
    bullets: LocalizedText[];
    image: string;
  };
  comparison: {
    titleLine1: LocalizedText;
    titleHighlight: LocalizedText;
    subtitle: LocalizedText;
    before: {
      badge: LocalizedText;
      title: LocalizedText;
      points: LocalizedText[];
      image: string;
    };
    after: {
      badge: LocalizedText;
      title: LocalizedText;
      points: LocalizedText[];
      image: string;
    };
  };
  features: {
    titleLine1: LocalizedText;
    titleHighlight: LocalizedText;
    items: {
      num: string;
      title: LocalizedText;
      description: LocalizedText;
    }[];
  };
  useCases: {
    titleLine1: LocalizedText;
    titleHighlight: LocalizedText;
    items: {
      title: LocalizedText;
      description: LocalizedText;
    }[];
    estimates: LocalizedText[];
  };
  relatedSolutionIds: string[];
}

export const SERVICE_DETAILS_V2: Record<ServiceDetailSlug, ServiceDetailV2Spec> = {
  crm: {
    slug: "crm",
    metaTitle: {
      id: "CRM Development — Sistem Kelola Pelanggan & Pipeline Sales",
      en: "CRM Development — Customer & Sales Pipeline System",
    },
    metaDescription: {
      id: "Bangun sistem CRM terintegrasi untuk mengelola prospek, pipeline penjualan, follow-up otomatis, dan database pelanggan bisnis Anda.",
      en: "Build an integrated CRM system to manage leads, sales pipelines, automated follow-ups, and centralized customer databases.",
    },
    breadcrumb: { id: "CRM Development", en: "CRM Development" },
    hero: {
      titleLine1: { id: "Solusi CRM Terintegrasi untuk", en: "Integrated CRM Solutions for" },
      titleHighlight: { id: "Pertumbuhan Bisnis Anda", en: "Your Business Growth" },
      description: {
        id: "Bangun hubungan pelanggan yang lebih kuat, kelola pipeline penjualan, dan tingkatkan konversi bisnis dengan sistem CRM terpusat yang dirancang khusus untuk tim sales Anda.",
        en: "Build stronger customer relationships, manage sales pipelines, and boost conversions with a centralized CRM tailored for your sales team.",
      },
      primaryCta: { id: "Konsultasi CRM Gratis", en: "Free CRM Consultation" },
      secondaryCta: { id: "Lihat Fitur Kunci", en: "See Key Features" },
      image: "/images/v2/crm-hero.webp",
      waMessage: {
        id: "Halo BidTech, saya ingin konsultasi gratis mengenai pembuatan sistem CRM untuk tim sales kami.",
        en: "Hello BidTech, I would like a free consultation regarding a custom CRM system for our sales team.",
      },
    },
    analogy: {
      eyebrow: { id: "PAHAM DALAM 1 MENIT · TANPA BAHASA IT", en: "UNDERSTAND IN 1 MINUTE · ZERO IT JARGON" },
      title: {
        id: "Bayangkan CRM Seperti Buku Kontak Pintar yang Bekerja Otomatis",
        en: "Imagine CRM as a Smart Contact Book That Works Automatically",
      },
      description: {
        id: "Setiap kali ada orang bertanya lewat WhatsApp, website, atau Instagram, CRM otomatis menyimpan profilnya, mencatat barang yang diminati, dan mengingatkan tim sales kapan harus follow-up.",
        en: "Whenever someone reaches out via WhatsApp, your website, or Instagram, CRM saves their profile, tracks their interests, and reminds your sales team exactly when to follow up.",
      },
      bullets: [
        {
          id: "Semua data calon pembeli tersimpan rapi di satu tempat—tidak hilang meski sales berganti.",
          en: "All prospect records stay safely in one place—never lost even when sales staff change.",
        },
        {
          id: "Tahu persis mana prospek yang baru tanya, sedang negosiasi, hingga yang sudah deal.",
          en: "Know exactly which leads are inquiring, negotiating, or ready to close at a glance.",
        },
        {
          id: "Pengingat follow-up & promo repeat order berjalan otomatis agar omzet terus naik.",
          en: "Automated follow-up reminders and repeat-order campaigns keep revenue growing steadily.",
        },
      ],
      image: "/images/v2/crm-analogy.webp",
    },
    comparison: {
      titleLine1: { id: "Sebelum vs Sesudah Pakai", en: "Before vs After Using" },
      titleHighlight: { id: "Sistem CRM BidTech", en: "BidTech CRM System" },
      subtitle: {
        id: "Lihat perubahan nyata yang langsung dirasakan tim sales dan pemilik bisnis setelah beralih dari catatan manual.",
        en: "See the immediate difference sales teams and business owners experience after moving away from manual logs.",
      },
      before: {
        badge: { id: "SEBELUM · TANPA CRM", en: "BEFORE · WITHOUT CRM" },
        title: { id: "Prospek Tenggelam & Lupa Follow-Up", en: "Buried Leads & Missed Follow-Ups" },
        points: [
          {
            id: "Chat calon pembeli tertimbun di HP pribadi admin & sales.",
            en: "Prospect chats get buried inside personal staff phones.",
          },
          {
            id: "Tidak tahu berapa banyak penawaran yang gagal atau belum dibalas.",
            en: "No visibility into unanswered quotes or lost opportunities.",
          },
          {
            id: "Saat karyawan sales resign, seluruh kontak pelanggan ikut hilang.",
            en: "When a sales rep resigns, all customer contacts disappear with them.",
          },
        ],
        image: "/images/v2/crm-before.webp",
      },
      after: {
        badge: { id: "SESUDAH · DENGAN CRM BIDTECH", en: "AFTER · WITH BIDTECH CRM" },
        title: { id: "Pipeline Terpantau & Konversi Naik Konsisten", en: "Tracked Pipeline & Consistent Conversions" },
        points: [
          {
            id: "Semua prospek masuk satu papan pipeline—pemilik usaha pantau kapan saja.",
            en: "Every lead flows into one visual pipeline owners can monitor anytime.",
          },
          {
            id: "Reminder otomatis mengingatkan tim sales agar tidak ada lead yang dingin.",
            en: "Automated reminders ensure no warm prospect is ever forgotten.",
          },
          {
            id: "Database pelanggan aman menjadi aset perusahaan selamanya.",
            en: "Your customer database stays securely owned by your company forever.",
          },
        ],
        image: "/images/v2/crm-after.webp",
      },
    },
    features: {
      titleLine1: { id: "Fitur Utama di", en: "Core Features in" },
      titleHighlight: { id: "Sistem CRM BidTech", en: "BidTech CRM System" },
      items: [
        {
          num: "01",
          title: { id: "Customer Management", en: "Customer Management" },
          description: {
            id: "Kelola profil lengkap pelanggan, histori interaksi, preferensi layanan, serta segmentasi klien secara terpusat dalam satu database aman.",
            en: "Manage complete customer profiles, interaction history, preferences, and client segmentation in one centralized database.",
          },
        },
        {
          num: "02",
          title: { id: "Sales Pipeline", en: "Sales Pipeline" },
          description: {
            id: "Pantau setiap tahapan prospek mulai dari lead masuk, penawaran, negosiasi, hingga closing dengan visualisasi pipeline yang jelas.",
            en: "Track every prospect stage from inquiry and quotation to negotiation and closing with crystal-clear pipeline boards.",
          },
        },
        {
          num: "03",
          title: { id: "Lead Tracking", en: "Lead Tracking" },
          description: {
            id: "Lacak sumber prospek dari WhatsApp, website, media sosial, maupun tim lapangan secara otomatis tanpa ada data calon pembeli yang tercecer.",
            en: "Automatically capture and attribute leads from WhatsApp, websites, social media, and field reps with zero lost data.",
          },
        },
        {
          num: "04",
          title: { id: "Sales Analytics", en: "Sales Analytics" },
          description: {
            id: "Analisis performa penjualan, rasio konversi, nilai transaksi rata-rata, dan laporan omzet real-time langsung dari dashboard.",
            en: "Monitor sales performance, conversion rates, average deal size, and real-time revenue dashboards effortlessly.",
          },
        },
      ],
    },
    useCases: {
      titleLine1: { id: "CRM Paling Cocok untuk", en: "CRM Fits Best for" },
      titleHighlight: { id: "Bisnis Seperti Apa?", en: "Which Businesses?" },
      items: [
        {
          title: { id: "Agen Properti & Developer", en: "Property Agencies & Developers" },
          description: {
            id: "Kelola ratusan calon pembeli rumah, jadwal survei lokasi, hingga progres KPR dalam satu layar.",
            en: "Track hundreds of home buyers, site visit schedules, and mortgage progress on one screen.",
          },
        },
        {
          title: { id: "Distributor & Sales B2B", en: "Distributors & B2B Sales" },
          description: {
            id: "Pantau kunjungan sales lapangan, jadwal repeat order toko langganan, dan nilai penawaran.",
            en: "Monitor field visits, store reorder cycles, and active B2B quotations effortlessly.",
          },
        },
        {
          title: { id: "Klinik, Kecantikan & Jasa", en: "Clinics, Aesthetics & Services" },
          description: {
            id: "Catat riwayat kunjungan pasien/klien dan kirim pengingat kontrol atau promo loyalitas otomatis.",
            en: "Log client visit histories and trigger automatic follow-up checkups or loyalty offers.",
          },
        },
        {
          title: { id: "Rental, Travel & Otomotif", en: "Rentals, Travel & Automotive" },
          description: {
            id: "Kelola booking berulang, data pelanggan VIP, dan penawaran paket wisata dengan cepat.",
            en: "Manage repeat bookings, VIP customer lists, and fast tour or fleet quotations.",
          },
        },
      ],
      estimates: [
        { id: "Estimasi Pengerjaan: 3–6 Minggu", en: "Estimated Delivery: 3–6 Weeks" },
        { id: "Skema DP 30–50% Bertahap", en: "30–50% Milestone Payment" },
        { id: "100% Terima Beres & Gratis Training Tim", en: "100% Turnkey & Free Staff Training" },
      ],
    },
    relatedSolutionIds: [],
  },

  erp: {
    slug: "erp",
    metaTitle: {
      id: "ERP Development — Satu Sistem Operasional Stok, Keuangan & Cabang",
      en: "ERP Development — Unified Operations, Inventory & Finance System",
    },
    metaDescription: {
      id: "Integrasikan inventaris gudang, kasir, pembelian PO, akuntansi, dan laporan multi-cabang dalam satu sistem ERP kustom BidTech.",
      en: "Unify warehouse inventory, POS, procurement, accounting, and multi-branch reporting inside one custom BidTech ERP.",
    },
    breadcrumb: { id: "ERP Development", en: "ERP Development" },
    hero: {
      titleLine1: { id: "Satu Sistem untuk Seluruh", en: "One System for Your Entire" },
      titleHighlight: { id: "Operasional Bisnis Anda", en: "Business Operations" },
      description: {
        id: "Tingkatkan efisiensi perusahaan dengan sistem ERP terintegrasi yang dirancang sesuai kebutuhan bisnis—mulai dari inventaris, keuangan, pembelian, hingga laporan cabang dalam satu platform.",
        en: "Boost company efficiency with an integrated ERP tailored to your operations—covering inventory, finance, purchasing, and branch reporting on one platform.",
      },
      primaryCta: { id: "Konsultasi ERP Gratis", en: "Free ERP Consultation" },
      secondaryCta: { id: "Lihat Modul ERP", en: "See ERP Modules" },
      image: "/images/v2/erp-hero.webp",
      waMessage: {
        id: "Halo BidTech, saya ingin konsultasi gratis mengenai pembuatan sistem ERP untuk operasional perusahaan kami.",
        en: "Hello BidTech, I would like a free consultation regarding a custom ERP system for our company.",
      },
    },
    analogy: {
      eyebrow: { id: "PAHAM DALAM 1 MENIT · TANPA BAHASA IT", en: "UNDERSTAND IN 1 MINUTE · ZERO IT JARGON" },
      title: {
        id: "Bayangkan ERP Seperti Satu Otak Pusat untuk Seluruh Divisi Usaha",
        en: "Imagine ERP as One Central Brain Connecting Every Department",
      },
      description: {
        id: "Saat kasir mencatat penjualan, stok di gudang otomatis berkurang, jurnal keuangan langsung tercatat, dan pemilik usaha langsung melihat laba-rugi hari itu tanpa menunggu rekap manual.",
        en: "The moment a sale is recorded, warehouse stock adjusts automatically, accounting journals post instantly, and owners view live profit-loss with zero manual recaps.",
      },
      bullets: [
        {
          id: "Gudang, pembelian, penjualan, dan akuntansi saling terhubung secara otomatis.",
          en: "Warehouse, purchasing, sales, and accounting stay synchronized automatically.",
        },
        {
          id: "Peringatan stok menipis & persetujuan PO berjalan cepat dengan jejak audit jelas.",
          en: "Low-stock alerts and purchase order approvals run cleanly with full audit trails.",
        },
        {
          id: "Pantau performa seluruh cabang & arus kas secara real-time dari satu dashboard.",
          en: "Monitor every branch's performance and cash flow in real-time from one screen.",
        },
      ],
      image: "/images/v2/erp-analogy.webp",
    },
    comparison: {
      titleLine1: { id: "Sebelum vs Sesudah Pakai", en: "Before vs After Using" },
      titleHighlight: { id: "Sistem ERP BidTech", en: "BidTech ERP System" },
      subtitle: {
        id: "Hentikan selisih stok dan laporan terlambat—satukan semua operasional dalam satu sistem yang akurat.",
        en: "End inventory discrepancies and delayed reports—unify every operational workflow in one accurate system.",
      },
      before: {
        badge: { id: "SEBELUM · TANPA ERP", en: "BEFORE · WITHOUT ERP" },
        title: { id: "Data Terpisah, Stok Selisih & Laporan Lambat", en: "Siloed Data, Stock Gaps & Slow Reports" },
        points: [
          {
            id: "Gudang, kasir, dan finance memakai file Excel terpisah yang sering berbeda angka.",
            en: "Warehouse, cashiers, and finance run separate spreadsheets that constantly mismatch.",
          },
          {
            id: "Baru ketahuan barang habis atau bocor setelah stock opname akhir bulan.",
            en: "Stockouts and shrinkage are only discovered weeks later during month-end audits.",
          },
          {
            id: "Admin menghabiskan berjam-jam tiap minggu sekadar menyalin ulang data antar divisi.",
            en: "Admins waste hours every week re-typing figures across departments.",
          },
        ],
        image: "/images/v2/erp-before.webp",
      },
      after: {
        badge: { id: "SESUDAH · DENGAN ERP BIDTECH", en: "AFTER · WITH BIDTECH ERP" },
        title: { id: "Stok Akurat, Keuangan Rapi & Cabang Terkontrol", en: "Accurate Stock, Clean Books & Controlled Branches" },
        points: [
          {
            id: "Setiap transaksi langsung memotong stok dan memperbarui laporan kas real-time.",
            en: "Every transaction instantly deducts stock and updates real-time cash reports.",
          },
          {
            id: "Kontrol hak akses per peran dan riwayat perubahan mencegah kebocoran operasional.",
            en: "Role-based permissions and audit logs prevent operational leaks.",
          },
          {
            id: "Laporan laba-rugi, piutang, dan performa cabang tersedia instan dalam 1 klik.",
            en: "P&L statements, receivables, and branch analytics are ready in one click.",
          },
        ],
        image: "/images/v2/erp-after.webp",
      },
    },
    features: {
      titleLine1: { id: "Modul Utama di", en: "Core Modules in" },
      titleHighlight: { id: "Sistem ERP BidTech", en: "BidTech ERP System" },
      items: [
        {
          num: "01",
          title: { id: "Inventory & Warehouse Management", en: "Inventory & Warehouse Management" },
          description: {
            id: "Kelola stok barang, multi-gudang, keluar-masuk barang, dan laporan persediaan secara real-time dan akurat.",
            en: "Manage multi-warehouse inventory, stock transfers, incoming/outgoing goods, and live stock valuation accurately.",
          },
        },
        {
          num: "02",
          title: { id: "Finance & Accounting System", en: "Finance & Accounting System" },
          description: {
            id: "Otomatisasi pembukuan, jurnal, arus kas, piutang-hutang, hingga laporan laba rugi secara cepat dan transparan.",
            en: "Automate ledgers, cash flow, accounts payable/receivable, and transparent profit-and-loss reporting.",
          },
        },
        {
          num: "03",
          title: { id: "Purchasing & Procurement", en: "Purchasing & Procurement" },
          description: {
            id: "Pengelolaan pembelian, data supplier, persetujuan purchase order (PO), hingga penerimaan barang terintegrasi.",
            en: "Streamline supplier directories, PO approval workflows, and integrated goods receiving.",
          },
        },
        {
          num: "04",
          title: { id: "Sales, HRM & Project Management", en: "Sales, HRM & Project Management" },
          description: {
            id: "Pantau pesanan, faktur penjualan, data karyawan, absensi, payroll, hingga progres proyek dalam satu dashboard.",
            en: "Track orders, invoices, staff attendance, payroll, and project budgets on one unified dashboard.",
          },
        },
      ],
    },
    useCases: {
      titleLine1: { id: "ERP Paling Cocok untuk", en: "ERP Fits Best for" },
      titleHighlight: { id: "Bisnis Seperti Apa?", en: "Which Businesses?" },
      items: [
        {
          title: { id: "Distributor & Grosir", en: "Distributors & Wholesalers" },
          description: {
            id: "Kelola ribuan SKU gudang, surat jalan, piutang toko, dan penagihan jatuh tempo dengan rapi.",
            en: "Manage thousands of SKUs, delivery orders, store receivables, and due-date billing cleanly.",
          },
        },
        {
          title: { id: "Pabrik & Manufaktur", en: "Factories & Manufacturing" },
          description: {
            id: "Pantau bahan baku, resep produksi (BOM), hasil barang jadi, hingga hitung HPP otomatis.",
            en: "Track raw materials, bills of materials (BOM), finished output, and automatic COGS.",
          },
        },
        {
          title: { id: "Retail & F&B Multi-Cabang", en: "Multi-Branch Retail & F&B" },
          description: {
            id: "Sinkronkan seluruh outlet, transfer stok antar cabang, dan cek omzet harian dari satu HP.",
            en: "Sync all outlets, manage inter-branch stock transfers, and check daily revenue from mobile.",
          },
        },
        {
          title: { id: "Kontraktor & Logistik", en: "Contractors & Logistics" },
          description: {
            id: "Kontrol anggaran proyek, pengadaan material lapangan, serta laporan biaya operasional armada.",
            en: "Control project budgets, field material procurement, and fleet operating expenses.",
          },
        },
      ],
      estimates: [
        { id: "Estimasi Pengerjaan: 4–8 Minggu", en: "Estimated Delivery: 4–8 Weeks" },
        { id: "Skema DP 30–50% Bertahap", en: "30–50% Milestone Payment" },
        { id: "100% Terima Beres & Gratis Training Tim", en: "100% Turnkey & Free Staff Training" },
      ],
    },
    relatedSolutionIds: ["ayo-cuci"],
  },

  ecommerce: {
    slug: "ecommerce",
    metaTitle: {
      id: "E-Commerce Mandiri — Toko Online Sendiri Tanpa Potongan Komisi",
      en: "Owned E-Commerce Platform — Your Online Store With 0% Commission",
    },
    metaDescription: {
      id: "Bangun website toko online sendiri dengan brand Anda—pembayaran QRIS/VA otomatis, cek ongkir, 0% komisi marketplace, dan database pelanggan penuh.",
      en: "Build your own branded online store with automated payments, shipping calculation, 0% marketplace commission, and full customer ownership.",
    },
    breadcrumb: { id: "E-Commerce Platform", en: "E-Commerce Platform" },
    hero: {
      titleLine1: { id: "Punya Toko Online Sendiri,", en: "Own Your Online Store," },
      titleHighlight: { id: "Bukan Numpang di Lapak Orang", en: "Stop Renting Someone Else's Shelf" },
      description: {
        id: "Platform toko online dengan brand sendiri — katalog produk, keranjang, pembayaran otomatis, pengiriman, dan laporan penjualan dalam satu sistem yang 100% milik bisnis Anda.",
        en: "A branded online store you truly own—product catalog, cart, automated payments, shipping, and sales analytics in one system that is 100% yours.",
      },
      primaryCta: { id: "Konsultasi E-Commerce Gratis", en: "Free E-Commerce Consultation" },
      secondaryCta: { id: "Lihat Fitur Toko Online", en: "See Store Features" },
      image: "/images/v2/ec-hero.webp",
      waMessage: {
        id: "Halo BidTech, saya ingin konsultasi gratis pembuatan website E-Commerce mandiri untuk bisnis saya.",
        en: "Hello BidTech, I would like a free consultation regarding building an owned E-Commerce store.",
      },
    },
    analogy: {
      eyebrow: { id: "PAHAM DALAM 1 MENIT · TANPA BAHASA IT", en: "UNDERSTAND IN 1 MINUTE · ZERO IT JARGON" },
      title: {
        id: "Bayangkan Punya Toko Fisik Megah yang Buka 24 Jam Tanpa Sewa Lapak & Komisi Besar",
        en: "Imagine Owning a Flagship Store Open 24/7 With Zero Booth Rent or Heavy Commissions",
      },
      description: {
        id: "Pelanggan masuk langsung ke website merek Anda tanpa diganggu iklan kompetitor di sebelah produk. Semua transaksi, database pembeli, dan margin keuntungan sepenuhnya milik Anda.",
        en: "Customers shop directly on your brand's website without competitor ads beside your products. Every transaction, buyer record, and profit margin stays 100% yours.",
      },
      bullets: [
        {
          id: "Maksimalkan profit tanpa tergerus biaya admin marketplace 10–20% per transaksi.",
          en: "Protect your margins without losing 10–20% per order to marketplace admin fees.",
        },
        {
          id: "Pelanggan bisa checkout dan bayar via QRIS, VA, atau kartu kredit tengah malam sekalipun.",
          en: "Customers can check out and pay via QRIS, virtual accounts, or cards even at midnight.",
        },
        {
          id: "Database nomor & kebiasaan belanja pelanggan jadi aset milik brand Anda sendiri.",
          en: "Buyer phone numbers and order habits become a permanent asset owned by your brand.",
        },
      ],
      image: "/images/v2/ec-analogy.webp",
    },
    comparison: {
      titleLine1: { id: "Sebelum vs Sesudah Punya", en: "Before vs After Owning" },
      titleHighlight: { id: "Toko Online Sendiri", en: "Your Own Online Store" },
      subtitle: {
        id: "Bandingkan margin keuntungan dan kecepatan pelayanan saat beralih dari jualan manual ke toko e-commerce mandiri.",
        en: "Compare profit margins and service speed when moving from manual chat selling to your own automated storefront.",
      },
      before: {
        badge: { id: "SEBELUM · MANUAL & POTONGAN BESAR", en: "BEFORE · MANUAL & HEAVY FEES" },
        title: { id: "Margin Tergerus & Admin Kewalahan Balas Chat", en: "Shrinking Margins & Overwhelmed Admins" },
        points: [
          {
            id: "Kehilangan 10–20% keuntungan akibat biaya layanan & komisi platform luar.",
            en: "Losing 10–20% of revenue to third-party marketplace fees and commissions.",
          },
          {
            id: "Admin harus balas chat satu per satu, cek mutasi bank manual, dan tulis resi manual.",
            en: "Admins manually reply to every chat, verify bank transfers, and type shipping labels.",
          },
          {
            id: "Perang harga dengan kompetitor di halaman yang sama dan tidak pegang data pembeli.",
            en: "Forced into price wars next to competitors while never owning customer contact data.",
          },
        ],
        image: "/images/v2/ec-before.webp",
      },
      after: {
        badge: { id: "SESUDAH · E-COMMERCE BIDTECH", en: "AFTER · BIDTECH E-COMMERCE" },
        title: { id: "Order Otomatis 24 Jam & Profit Lebih Utuh", en: "24/7 Automated Orders & Full Profit Margins" },
        points: [
          {
            id: "0% komisi aplikasi—profit penuh masuk rekening bisnis Anda sendiri.",
            en: "0% platform commission—full profit goes straight into your business account.",
          },
          {
            id: "Verifikasi pembayaran, potong stok, hitung ongkir & kirim nota WA berjalan otomatis.",
            en: "Payment verification, stock deduction, shipping rates & WA receipts run automatically.",
          },
          {
            id: "Bebas pasang voucher loyalty & promo khusus untuk meningkatkan repeat order.",
            en: "Run custom loyalty vouchers and direct promos freely to drive repeat orders.",
          },
        ],
        image: "/images/v2/ec-after.webp",
      },
    },
    features: {
      titleLine1: { id: "Fitur Utama di", en: "Core Features in" },
      titleHighlight: { id: "E-Commerce BidTech", en: "BidTech E-Commerce" },
      items: [
        {
          num: "01",
          title: { id: "Margin Penuh di Tangan Anda", en: "Full Margin in Your Hands" },
          description: {
            id: "Tanpa potongan komisi per transaksi. Seluruh keuntungan penjualan masuk utuh ke bisnis Anda untuk promosi & putaran modal.",
            en: "Zero per-transaction platform fees. Keep 100% of sales revenue to reinvest in marketing and inventory.",
          },
        },
        {
          num: "02",
          title: { id: "Brand & Tampilan Milik Anda", en: "100% Your Brand & Look" },
          description: {
            id: "Gunakan domain resmi perusahaan, desain berkarakter, serta promo fleksibel yang meningkatkan kredibilitas di mata pembeli.",
            en: "Use your official domain, distinct visual identity, and flexible campaigns that elevate brand trust.",
          },
        },
        {
          num: "03",
          title: { id: "Data Pelanggan 100% Milik Anda", en: "100% Customer Data Ownership" },
          description: {
            id: "Miliki database pembeli, riwayat pesanan, dan kirim penawaran eksklusif lewat WhatsApp atau email kapan pun produk baru rilis.",
            en: "Own your buyer list and order history so you can announce new drops via WhatsApp or email anytime.",
          },
        },
        {
          num: "04",
          title: { id: "Terhubung ke Stok & Kasir", en: "Synced With Inventory & POS" },
          description: {
            id: "Toko online dapat diintegrasikan langsung dengan gudang, sistem ERP/CRM, kurir pengiriman, dan pembukuan otomatis.",
            en: "Connect seamlessly with warehouses, ERP/CRM, shipping couriers, and automated bookkeeping.",
          },
        },
      ],
    },
    useCases: {
      titleLine1: { id: "E-Commerce Paling Cocok untuk", en: "E-Commerce Fits Best for" },
      titleHighlight: { id: "Bisnis Seperti Apa?", en: "Which Businesses?" },
      items: [
        {
          title: { id: "Brand Fashion & Skincare", en: "Fashion & Skincare Brands" },
          description: {
            id: "Tampilkan citra brand premium dengan katalog rapi, ukuran lengkap, dan voucher member.",
            en: "Showcase a premium lookbook with size/variant selectors and member vouchers.",
          },
        },
        {
          title: { id: "Kuliner, Bakery & Hampers", en: "Food, Bakery & Hampers" },
          description: {
            id: "Terima pre-order, pilihan jam kirim, dan pembayaran instan tanpa potong fee besar.",
            en: "Accept scheduled pre-orders, delivery time slots, and instant checkout with zero high fees.",
          },
        },
        {
          title: { id: "Toko Elektronik & Gadget", en: "Electronics & Gadget Stores" },
          description: {
            id: "Bandingkan spesifikasi produk, tampilkan garansi resmi, dan integrasi pengiriman aman.",
            en: "Present detailed spec comparisons, warranty tracking, and insured courier options.",
          },
        },
        {
          title: { id: "Grosir & Portal Reseller B2B", en: "Wholesale & B2B Reseller Portals" },
          description: {
            id: "Harga bertingkat khusus agen/distributor, minimal order otomatis, dan invoice PDF instan.",
            en: "Tiered agent pricing, automated minimum order rules, and instant PDF invoices.",
          },
        },
      ],
      estimates: [
        { id: "Estimasi Pengerjaan: 14–28 Hari Kerja", en: "Estimated Delivery: 14–28 Business Days" },
        { id: "0% Komisi Transaksi · Skema DP 30–50%", en: "0% Commission · 30–50% Milestone Payment" },
        { id: "100% Terima Beres & Gratis Training Admin", en: "100% Turnkey & Free Admin Training" },
      ],
    },
    relatedSolutionIds: [],
  },

  lms: {
    slug: "lms",
    metaTitle: {
      id: "LMS Development — Platform Kelas Online & Akademi Pelatihan Digital",
      en: "LMS Development — Online Learning & Corporate Training Platform",
    },
    metaDescription: {
      id: "Bangun platform LMS kustom untuk sekolah, lembaga kursus, dan corporate training lengkap dengan video materi, kuis CBT, serta sertifikat QR otomatis.",
      en: "Build a custom LMS platform for schools, courses, and corporate training with video modules, automated quizzes, and QR certificates.",
    },
    breadcrumb: { id: "LMS Development", en: "LMS Development" },
    hero: {
      titleLine1: { id: "Apa Itu LMS & Bagaimana", en: "What Is LMS & How to" },
      titleHighlight: { id: "Mengajar & Melatih Tanpa Batas?", en: "Teach & Train Without Limits?" },
      description: {
        id: "LMS adalah ruang kelas dan portal pelatihan digital tempat materi video, kuis ujian, pelacakan progres belajar, dan penerbitan sertifikat berjalan otomatis dalam satu sistem bermerek Anda.",
        en: "An LMS is your digital academy where video courses, automated exams, learner progress tracking, and verified certificates run seamlessly under your own brand.",
      },
      primaryCta: { id: "Konsultasi LMS Gratis", en: "Free LMS Consultation" },
      secondaryCta: { id: "Lihat Fitur LMS", en: "See LMS Features" },
      image: "/images/v2/lms-hero.webp",
      waMessage: {
        id: "Halo BidTech, saya ingin konsultasi gratis mengenai pembuatan platform LMS untuk institusi/perusahaan kami.",
        en: "Hello BidTech, I would like a free consultation regarding building a custom LMS platform.",
      },
    },
    analogy: {
      eyebrow: { id: "PAHAM DALAM 1 MENIT · TANPA BAHASA IT", en: "UNDERSTAND IN 1 MINUTE · ZERO IT JARGON" },
      title: {
        id: "Bayangkan LMS Seperti Sekolah & Akademi Training yang Bisa Diakses Kapan Saja",
        en: "Imagine an LMS Like an Academy & Training Center Accessible Anytime",
      },
      description: {
        id: "Anda cukup menyusun modul belajar satu kali—ribuan siswa, peserta kursus, atau karyawan baru dapat belajar mandiri dari HP maupun laptop dengan penilaian yang otomatis tercatat.",
        en: "Build your curriculum once—thousands of students, course buyers, or new hires can learn on mobile or desktop while scores and completion are tracked automatically.",
      },
      bullets: [
        {
          id: "Materi video, PDF, dan modul tersusun rapi per bab—tidak tenggelam di grup chat.",
          en: "Video lessons, PDFs, and chapters stay neatly structured—never buried in chat groups.",
        },
        {
          id: "Kuis pilihan ganda & penilaian otomatis menghemat waktu koreksi pengajar/HR.",
          en: "Timed quizzes and automated grading save instructors and HR hours every week.",
        },
        {
          id: "Pantau siapa yang sudah selesai belajar & terbitkan sertifikat digital otomatis.",
          en: "Track completion percentages and generate verified digital certificates automatically.",
        },
      ],
      image: "/images/v2/lms-analogy.webp",
    },
    comparison: {
      titleLine1: { id: "Sebelum vs Sesudah Pakai", en: "Before vs After Using" },
      titleHighlight: { id: "Platform LMS BidTech", en: "BidTech LMS Platform" },
      subtitle: {
        id: "Ubah pelatihan manual yang berulang-ulang menjadi akademi digital yang terukur dan mudah diikuti.",
        en: "Turn repetitive manual training sessions into a measurable, self-paced digital academy.",
      },
      before: {
        badge: { id: "SEBELUM · TANPA LMS", en: "BEFORE · WITHOUT LMS" },
        title: { id: "Materi Tercecer & Training Diulang Terus", en: "Scattered Files & Endless Repeat Training" },
        points: [
          {
            id: "File PDF, link video, dan tugas tercecer di grup WhatsApp sehingga peserta bingung.",
            en: "PDFs, video links, and assignments get lost in WhatsApp threads.",
          },
          {
            id: "Trainer atau HR harus menjelaskan materi dasar yang sama berulang kali setiap ada staf baru.",
            en: "Trainers and HR repeat the exact same onboarding presentation for every new hire.",
          },
          {
            id: "Koreksi ujian dan pembuatan sertifikat peserta dilakukan manual satu per satu.",
            en: "Grading tests and typing participant certificates takes hours of manual work.",
          },
        ],
        image: "/images/v2/lms-before.webp",
      },
      after: {
        badge: { id: "SESUDAH · DENGAN LMS BIDTECH", en: "AFTER · WITH BIDTECH LMS" },
        title: { id: "Kurikulum Terstruktur, Nilai & Sertifikat Otomatis", en: "Structured Curriculum, Instant Scores & Certificates" },
        points: [
          {
            id: "Peserta belajar runtut sesuai silabus dengan pelacakan persentase progres otomatis.",
            en: "Learners progress smoothly through chapters with real-time completion tracking.",
          },
          {
            id: "Ujian langsung dikoreksi sistem, skor keluar instan, dan sertifikat PDF langsung terbit.",
            en: "Exams grade instantaneously and verified PDF certificates issue upon passing.",
          },
          {
            id: "Bisa digunakan untuk menjual kelas online berbayar maupun training internal perusahaan.",
            en: "Ready for both paid public e-courses and private internal corporate academies.",
          },
        ],
        image: "/images/v2/lms-after.webp",
      },
    },
    features: {
      titleLine1: { id: "Fitur Utama di", en: "Core Features in" },
      titleHighlight: { id: "Platform LMS BidTech", en: "BidTech LMS Platform" },
      items: [
        {
          num: "01",
          title: { id: "Kurikulum Video, Modul & Tugas Interaktif", en: "Video Curriculum, Modules & Assignments" },
          description: {
            id: "Susun kelas bertingkat dengan video HD anti-bajak, dokumen PDF, dan forum tanya jawab.",
            en: "Organize multi-level courses with protected HD videos, PDF handouts, and Q&A threads.",
          },
        },
        {
          num: "02",
          title: { id: "Bank Soal, Kuis & Penilaian Otomatis", en: "Question Bank, Quizzes & Auto-Grading" },
          description: {
            id: "Atur timer ujian, acak soal otomatis, batas nilai kelulusan, serta rekap nilai langsung jadi.",
            en: "Configure exam timers, randomized questions, passing scores, and instant score reports.",
          },
        },
        {
          num: "03",
          title: { id: "Sertifikat Digital QR Terverifikasi", en: "QR-Verified Digital Certificates" },
          description: {
            id: "Peserta lulus langsung mendapatkan sertifikat PDF resmi dengan kode QR validasi keaslian.",
            en: "Graduates immediately download official PDF certificates with scannable QR verification.",
          },
        },
        {
          num: "04",
          title: { id: "Dashboard Progres & Pembayaran Kelas", en: "Progress Dashboard & Course Checkout" },
          description: {
            id: "Monitor aktivitas tiap peserta dan terima pendaftaran kursus online berbayar secara otomatis.",
            en: "Monitor every learner's activity and accept automated paid course enrollments.",
          },
        },
      ],
    },
    useCases: {
      titleLine1: { id: "LMS Paling Cocok untuk", en: "LMS Fits Best for" },
      titleHighlight: { id: "Institusi & Usaha Apa?", en: "Which Organizations?" },
      items: [
        {
          title: { id: "Sekolah, Kampus & Bimbel", en: "Schools, Campuses & Tutoring" },
          description: {
            id: "Kelola kelas hybrid, tryout CBT otomatis, absensi siswa, dan rapor progres belajar.",
            en: "Run hybrid classes, automated CBT mock exams, student attendance, and progress reports.",
          },
        },
        {
          title: { id: "Corporate Training & HRD", en: "Corporate Training & HRD" },
          description: {
            id: "Standarkan onboarding karyawan baru, pelatihan SOP cabang, dan ujian kepatuhan rutin.",
            en: "Standardize staff onboarding, branch SOP training, and recurring compliance quizzes.",
          },
        },
        {
          title: { id: "Lembaga Kursus & Sertifikasi", en: "Courses & Certification Bodies" },
          description: {
            id: "Jual program pelatihan online berbayar dengan ujian kompetensi & e-sertifikat otomatis.",
            en: "Sell online training cohorts complete with competency exams and instant e-certificates.",
          },
        },
        {
          title: { id: "Kreator & Akademi Komunitas", en: "Creators & Community Academies" },
          description: {
            id: "Bangun platform e-course dengan merek sendiri tanpa potongan bagi hasil bulanan.",
            en: "Launch your own branded e-course platform without monthly revenue-share fees.",
          },
        },
      ],
      estimates: [
        { id: "Estimasi Pengerjaan: 3–6 Minggu", en: "Estimated Delivery: 3–6 Weeks" },
        { id: "Skema DP 30–50% Bertahap", en: "30–50% Milestone Payment" },
        { id: "100% Terima Beres & Gratis Training Pengelola", en: "100% Turnkey & Free Admin Training" },
      ],
    },
    relatedSolutionIds: [],
  },

  mobile: {
    slug: "mobile",
    metaTitle: {
      id: "Aplikasi Mobile Android & iOS Kustom — Play Store & App Store",
      en: "Custom Android & iOS Mobile Apps — Play Store & App Store",
    },
    metaDescription: {
      id: "Bangun aplikasi Android & iOS kustom dengan Flutter, React Native, Kotlin, atau Swift—siap rilis resmi ke Google Play Store & Apple App Store.",
      en: "Build custom Android & iOS mobile applications with Flutter, React Native, Kotlin, or Swift—ready for Google Play Store & Apple App Store.",
    },
    breadcrumb: { id: "Aplikasi Mobile Android & iOS", en: "Android & iOS Mobile Apps" },
    hero: {
      titleLine1: { id: "Bangun Aplikasi Android & iOS Kustom yang", en: "Build Custom Android & iOS Apps That Are" },
      titleHighlight: { id: "Cepat, Skalabel, dan Siap Bersaing di Pasar", en: "Fast, Scalable, and Market-Ready" },
      description: {
        id: "Dari konsep hingga rilis resmi di Google Play Store & Apple App Store. BidTech membangun aplikasi mobile kustom dengan performa native, UI intuitif, dan arsitektur tanpa legacy code.",
        en: "From concept to official launch on Google Play Store & Apple App Store. BidTech builds custom mobile apps with native performance, intuitive UI, and clean modern architecture.",
      },
      primaryCta: { id: "Konsultasi Aplikasi Gratis", en: "Free Mobile App Consultation" },
      secondaryCta: { id: "Lihat Fitur Aplikasi HP", en: "See Mobile Features" },
      image: "/images/v2/mobile-hero.webp",
      waMessage: {
        id: "Halo BidTech, saya ingin konsultasi gratis mengenai pembuatan aplikasi mobile Android & iOS.",
        en: "Hello BidTech, I would like a free consultation regarding building a custom Android & iOS mobile app.",
      },
    },
    analogy: {
      eyebrow: { id: "PAHAM DALAM 1 MENIT · TANPA BAHASA IT", en: "UNDERSTAND IN 1 MINUTE · ZERO IT JARGON" },
      title: {
        id: "Bayangkan Toko, Kasir & Kantor Anda Selalu Hadir di Saku Pelanggan dan Tim",
        en: "Imagine Your Store, Cashier & Office Always Inside Your Customers' Pockets",
      },
      description: {
        id: "Tanpa harus membuka browser atau mengetik ulang alamat web, ikon bisnis Anda tampil langsung di layar HP—siap menerima order, kirim notifikasi promo, dan memantau kerja lapangan real-time.",
        en: "Without opening a browser or typing URLs, your business icon sits right on their home screen—ready for one-tap orders, promo notifications, and real-time field tracking.",
      },
      bullets: [
        {
          id: "Tersedia resmi di Google Play Store & Apple App Store atas nama bisnis Anda.",
          en: "Published officially on Google Play Store & Apple App Store under your brand name.",
        },
        {
          id: "Push notification langsung ke layar HP menaikkan repeat order & kecepatan respon.",
          en: "Direct push notifications boost repeat orders and speed up operational responses.",
        },
        {
          id: "Memanfaatkan kamera QR, GPS lokasi akurat, hingga cetak struk Bluetooth instan.",
          en: "Tap into native QR cameras, accurate GPS tracking, and instant Bluetooth receipt printers.",
        },
      ],
      image: "/images/v2/mobile-analogy.webp",
    },
    comparison: {
      titleLine1: { id: "Sebelum vs Sesudah Punya", en: "Before vs After Having" },
      titleHighlight: { id: "Aplikasi Mobile Sendiri", en: "Your Own Mobile App" },
      subtitle: {
        id: "Pangkas antrean panjang dan laporan lapangan yang terlambat dengan aplikasi HP yang cepat dan intuitif.",
        en: "Cut long queues and delayed field reports with a fast, intuitive mobile application.",
      },
      before: {
        badge: { id: "SEBELUM · TANPA APLIKASI MOBILE", en: "BEFORE · WITHOUT MOBILE APP" },
        title: { id: "Antrean Lambat & Kerja Lapangan Sulit Dipantau", en: "Slow Queues & Blind Field Operations" },
        points: [
          {
            id: "Pelanggan harus antre lama atau menunggu balasan admin sekadar cek status pesanan.",
            en: "Customers wait in line or wait for admin replies just to check order status.",
          },
          {
            id: "Absensi staf lapangan & laporan kurir masih mengandalkan foto manual di grup chat.",
            en: "Field attendance and courier updates rely on manual photos dumped in chat groups.",
          },
          {
            id: "Sulit mengingatkan promo terbaru ke pelanggan lama tanpa bayar iklan berulang.",
            en: "Hard to re-engage past customers with new promos without paying for ads repeatedly.",
          },
        ],
        image: "/images/v2/mobile-before.webp",
      },
      after: {
        badge: { id: "SESUDAH · APLIKASI MOBILE BIDTECH", en: "AFTER · BIDTECH MOBILE APP" },
        title: { id: "Transaksi 1 Sentuhan & Monitoring Real-Time", en: "One-Tap Transactions & Real-Time Monitoring" },
        points: [
          {
            id: "Pelanggan pesan, bayar, dan lacak pesanan mandiri dalam hitungan detik dari HP.",
            en: "Customers order, pay, and track delivery in seconds directly from their phones.",
          },
          {
            id: "Absensi selfie + GPS anti-titip absen serta update pekerjaan lapangan real-time.",
            en: "Anti-spoof GPS + selfie check-ins and live field job updates in real-time.",
          },
          {
            id: "Kirim push notification gratis langsung ke HP pelanggan kapan saja saat ada promo.",
            en: "Send free push notifications straight to customer lock screens whenever you run promos.",
          },
        ],
        image: "/images/v2/mobile-after.webp",
      },
    },
    features: {
      titleLine1: { id: "Fitur Utama di", en: "Core Features in" },
      titleHighlight: { id: "Aplikasi Mobile BidTech", en: "BidTech Mobile Apps" },
      items: [
        {
          num: "01",
          title: { id: "Retensi Pelanggan & Push Notification", en: "Customer Retention & Push Notifications" },
          description: {
            id: "Kirim promo, pengingat pesanan, hingga update status langsung ke layar HP pelanggan tanpa biaya iklan berulang.",
            en: "Deliver promos, order reminders, and live status updates straight to phones with zero ad spend.",
          },
        },
        {
          num: "02",
          title: { id: "Akses Cepat 24/7 & Offline Capabilities", en: "Fast 24/7 Access & Offline Capabilities" },
          description: {
            id: "Pelanggan maupun staf lapangan tetap dapat membuka data penting dan mencatat transaksi meski sinyal internet sedang tidak stabil.",
            en: "Users and field staff can access key data and log records smoothly even on spotty connections.",
          },
        },
        {
          num: "03",
          title: { id: "Pengalaman Native Cepat & Halus", en: "Smooth, Fast Native Experience" },
          description: {
            id: "Animasi responsif 60fps, login biometrik sidik jari/Face ID, akses kamera & GPS langsung untuk pengalaman terbaik.",
            en: "60fps fluid animations, biometric Face ID/fingerprint login, and direct camera & GPS hardware access.",
          },
        },
        {
          num: "04",
          title: { id: "Kredibilitas di Play Store & App Store", en: "Play Store & App Store Credibility" },
          description: {
            id: "Hadir resmi di Google Play Store dan Apple App Store meningkatkan kepercayaan konsumen serta membedakan bisnis Anda dari kompetitor.",
            en: "Official presence on Google Play & Apple App Store elevates brand trust and sets you apart.",
          },
        },
      ],
    },
    useCases: {
      titleLine1: { id: "Aplikasi Mobile Cocok untuk", en: "Mobile Apps Fit Best for" },
      titleHighlight: { id: "Kebutuhan Apa Saja?", en: "Which Use Cases?" },
      items: [
        {
          title: { id: "Kasir POS & Laundry (Ayo Cuci)", en: "POS & Laundry Apps (Ayo Cuci)" },
          description: {
            id: "Catat transaksi, kurir antar-jemput, cetak nota thermal, dan pantau omzet dari HP.",
            en: "Log orders, dispatch pickup couriers, print thermal receipts, and track revenue from mobile.",
          },
        },
        {
          title: { id: "Absensi GPS & HR (Sapa Kerja)", en: "GPS Attendance & HR (Sapa Kerja)" },
          description: {
            id: "Check-in selfie radius kantor, pengajuan cuti/lembur, dan rekap kehadiran otomatis.",
            en: "Office-radius selfie check-ins, leave/overtime approvals, and automatic attendance logs.",
          },
        },
        {
          title: { id: "Booking Jasa, Klinik & Travel", en: "Service, Clinic & Travel Booking" },
          description: {
            id: "Pelanggan pilih jadwal layanan, bayar DP instan, dan dapat pengingat kunjungan otomatis.",
            en: "Let customers pick slots, pay deposits instantly, and receive automatic reminders.",
          },
        },
        {
          title: { id: "Sales Kanvas & Kurir Lapangan", en: "Field Sales & Delivery Couriers" },
          description: {
            id: "Input order toko langsung di lokasi, foto bukti pengiriman, dan lacak rute armada.",
            en: "Capture store orders on-site, snap proof-of-delivery photos, and track fleet routes.",
          },
        },
      ],
      estimates: [
        { id: "Estimasi Pengerjaan: 14–28 Hari Kerja", en: "Estimated Delivery: 14–28 Business Days" },
        { id: "Android & iOS · Skema DP 30–50%", en: "Android & iOS · 30–50% Milestone Payment" },
        { id: "Include Tutorial & Training Karyawan", en: "Includes Docs & Staff Training" },
      ],
    },
    relatedSolutionIds: ["ayo-cuci", "sapa-kerja"],
  },

  custom: {
    slug: "custom",
    metaTitle: {
      id: "Custom Software — Sistem Kustom Presisi Sesuai SOP Perusahaan",
      en: "Custom Software — Precision Systems Built Around Your SOP",
    },
    metaDescription: {
      id: "Bangun software kustom, dashboard BI, dan integrasi API sesuai alur kerja unik bisnis Anda—terima beres & siap dipakai tim tanpa ribet teknis.",
      en: "Engineer custom software, BI dashboards, and API integrations tailored to your exact workflow—fully managed, turnkey, and ready to use.",
    },
    breadcrumb: { id: "Custom Software", en: "Custom Software" },
    hero: {
      titleLine1: { id: "Apa Itu Custom Software &", en: "What Is Custom Software &" },
      titleHighlight: { id: "Kenapa Lebih Pas untuk Usaha Anda?", en: "Why Does It Fit Your Business Better?" },
      description: {
        id: "Custom Software adalah sistem digital yang dibangun khusus mengikuti alur kerja unik perusahaan Anda—tanpa memaksa karyawan menyesuaikan diri dengan template kaku.",
        en: "Custom software is a digital platform engineered around your company's exact workflow—without forcing your staff to adapt to rigid off-the-shelf templates.",
      },
      primaryCta: { id: "Konsultasi Custom Software", en: "Free Custom Software Consultation" },
      secondaryCta: { id: "Lihat Keunggulan Kustom", en: "See Custom Advantages" },
      image: "/images/v2/custom-hero.webp",
      waMessage: {
        id: "Halo BidTech, saya ingin konsultasi gratis mengenai pembuatan Custom Software sesuai SOP perusahaan kami.",
        en: "Hello BidTech, I would like a free consultation regarding building custom software tailored to our workflow.",
      },
    },
    analogy: {
      eyebrow: { id: "PAHAM DALAM 1 MENIT · TANPA BAHASA IT", en: "UNDERSTAND IN 1 MINUTE · ZERO IT JARGON" },
      title: {
        id: "Bayangkan Custom Software Seperti Jas Jahitan Khusus yang Pas di Badan Usaha Anda",
        en: "Imagine Custom Software Like a Bespoke Tailored Suit Cut to Fit Your Company",
      },
      description: {
        id: "Alih-alih membayar langganan mahal untuk software jadi yang 70% menunya tidak terpakai, setiap tombol, laporan, dan integrasi dirancang tepat sesuai kebutuhan nyata tim Anda.",
        en: "Instead of paying costly subscriptions for bloated software where 70% of menus go unused, every button, report, and integration is built precisely for what your team actually needs.",
      },
      bullets: [
        {
          id: "100% mengikuti SOP & formulir asli perusahaan—tidak ada tombol mubazir.",
          en: "100% aligned with your company's real SOPs and forms—zero bloated unused menus.",
        },
        {
          id: "Bisa disambungkan (API) ke mesin absensi, WhatsApp, bank, atau aplikasi lama Anda.",
          en: "Connects cleanly via API to biometric devices, WhatsApp, payment gateways, or legacy apps.",
        },
        {
          id: "Modular & fleksibel: mulai dari fitur inti, lalu tambah modul kapan saja usaha membesar.",
          en: "Modular & flexible: start lean with core features and add modules anytime you grow.",
        },
      ],
      image: "/images/v2/custom-analogy.webp",
    },
    comparison: {
      titleLine1: { id: "Software Template Kaku vs", en: "Rigid Template Software vs" },
      titleHighlight: { id: "Custom Software BidTech", en: "BidTech Custom Software" },
      subtitle: {
        id: "Rasakan bedanya bekerja memakai sistem yang menyesuaikan alur tim Anda—bukan sebaliknya.",
        en: "Feel the difference of working with a platform built around your team—not the other way around.",
      },
      before: {
        badge: { id: "SEBELUM · SOFTWARE TEMPLATE KAKU", en: "BEFORE · RIGID TEMPLATES" },
        title: { id: "Penuh Fitur Mubazir & Biaya Langganan Terus Naik", en: "Bloated Menus & Rising Subscription Bills" },
        points: [
          {
            id: "Banyak menu rumit yang tidak relevan, tapi fitur penting usaha Anda malah tidak ada.",
            en: "Cluttered with irrelevant menus while missing the exact workflow your business relies on.",
          },
          {
            id: "Biaya langganan per user makin mahal setiap kali perusahaan menambah karyawan/cabang.",
            en: "Per-seat subscription costs keep climbing every time you hire staff or open branches.",
          },
          {
            id: "Sulit dihubungkan ke sistem pembayaran, mesin, atau laporan format khusus perusahaan.",
            en: "Hard to integrate with local payments, hardware, or custom company report formats.",
          },
        ],
        image: "/images/v2/custom-before.webp",
      },
      after: {
        badge: { id: "SESUDAH · CUSTOM SOFTWARE BIDTECH", en: "AFTER · BIDTECH CUSTOM SOFTWARE" },
        title: { id: "Ringkas, Cepat Dipakai & 100% Terima Beres", en: "Streamlined, Intuitive & 100% Turnkey" },
        points: [
          {
            id: "Tampilan simpel hanya memuat menu yang benar-benar dipakai tim Anda setiap hari.",
            en: "Clean interface containing only the tools your team actually uses daily.",
          },
          {
            id: "Tanpa biaya sewa per karyawan—sistem & server kami kelola penuh sehingga tim Anda tinggal pakai.",
            en: "Zero per-user rental fees—we manage the system and servers end-to-end so your team simply uses it.",
          },
          {
            id: "Siap terintegrasi API WhatsApp, payment gateway, printer, dan ekspansi fitur baru.",
            en: "Ready for WhatsApp APIs, payment gateways, hardware printers, and future expansions.",
          },
        ],
        image: "/images/v2/custom-after.webp",
      },
    },
    features: {
      titleLine1: { id: "Keunggulan Utama", en: "Key Advantages of" },
      titleHighlight: { id: "Custom Software BidTech", en: "BidTech Custom Software" },
      items: [
        {
          num: "01",
          title: { id: "Arsitektur Modular & Mudah Dikembangkan", en: "Modular, Future-Proof Architecture" },
          description: {
            id: "Dirancang rapi agar mudah ditambah fitur, cabang, maupun integrasi baru di masa depan.",
            en: "Cleanly engineered so new features, branches, and integrations plug in smoothly anytime.",
          },
        },
        {
          num: "02",
          title: { id: "Integrasi API WhatsApp, Bank & Perangkat", en: "WhatsApp, Bank & Device API Integrations" },
          description: {
            id: "Hubungkan otomatis ke WhatsApp Gateway, Midtrans/Xendit, barcode scanner, hingga IoT.",
            en: "Connect seamlessly to WhatsApp Gateways, Midtrans/Xendit, barcode scanners, and IoT hardware.",
          },
        },
        {
          num: "03",
          title: { id: "Keamanan Berlapis & Role Permission Ketat", en: "Layered Security & Granular Permissions" },
          description: {
            id: "Atur hak akses detail per jabatan lengkap dengan log aktivitas dan backup otomatis harian.",
            en: "Fine-grained access control per role backed by full activity audit logs and automated daily backups.",
          },
        },
        {
          num: "04",
          title: { id: "100% Terima Beres & Didampingi Penuh", en: "100% Turnkey Delivery & Full Support" },
          description: {
            id: "Tanpa repot urus teknis atau server—sistem langsung siap pakai lengkap dengan pelatihan tim dan perawatan rutin.",
            en: "Zero server or technical hassle—your system launches ready to use with staff onboarding and ongoing maintenance.",
          },
        },
      ],
    },
    useCases: {
      titleLine1: { id: "Custom Software Cocok untuk", en: "Custom Software Fits Best for" },
      titleHighlight: { id: "Kebutuhan Khusus Apa?", en: "Which Custom Needs?" },
      items: [
        {
          title: { id: "Portal Layanan & Institusi", en: "Institutional & Service Portals" },
          description: {
            id: "Website organisasi, keanggotaan online, pendaftaran event, hingga kanal aspirasi publik.",
            en: "Organization portals, online membership directories, event registrations, and public channels.",
          },
        },
        {
          title: { id: "Dashboard Analitik & BI", en: "Executive BI & Analytics Dashboards" },
          description: {
            id: "Gabungkan data penjualan, operasional, dan performa tim dalam grafik eksekutif live.",
            en: "Consolidate sales, operations, and team KPIs into live executive visual dashboards.",
          },
        },
        {
          title: { id: "Sistem Klinik & Laboratorium", en: "Clinics & Laboratory Systems" },
          description: {
            id: "Antrean pasien, rekam medis elektronik, farmasi, dan laporan kunjungan sesuai regulasi.",
            en: "Patient queues, electronic medical records, pharmacy inventory, and regulatory reporting.",
          },
        },
        {
          title: { id: "Otomasi Alur Kerja Unik (SOP)", en: "Unique SOP Workflow Automation" },
          description: {
            id: "Digitalisasi proses persetujuan berjenjang, kalkulator harga khusus, atau sistem sewa.",
            en: "Digitize multi-tier approval chains, custom pricing engines, or fleet booking rules.",
          },
        },
      ],
      estimates: [
        { id: "Estimasi Pengerjaan: 2–8 Minggu (Sesuai Scope)", en: "Estimated Delivery: 2–8 Weeks (Scope-Based)" },
        { id: "Skema DP 30–50% Bertahap", en: "30–50% Milestone Payment" },
        { id: "100% Terima Beres & Bebas Biaya Langganan Per User", en: "100% Turnkey & Zero Per-User Fees" },
      ],
    },
    relatedSolutionIds: ["ayo-cuci", "sapa-kerja", "fun-travel"],
  },

  hris: {
    slug: "hris",
    metaTitle: {
      id: "Sistem Absensi GPS & HRIS — Pantau Kehadiran Tim Real-Time",
      en: "GPS Attendance & HRIS System — Real-Time Team Presence",
    },
    metaDescription: {
      id: "Sistem absensi selfie GPS, shift, izin cuti, lembur, dan rekap kehadiran otomatis (seperti Sapa Kerja) untuk tim kantor maupun lapangan.",
      en: "GPS selfie attendance, shift management, leave approvals, and automatic monthly payroll recaps (like Sapa Kerja) for office and field teams.",
    },
    breadcrumb: { id: "Absensi & HRIS", en: "Attendance & HRIS" },
    hero: {
      titleLine1: { id: "Catat Kehadiran & Urusan", en: "Track Attendance & Staff Ops" },
      titleHighlight: { id: "Karyawan Tanpa Rekap Manual", en: "Without Manual Recaps" },
      description: {
        id: "Sistem absensi GPS/selfie dan manajemen HR (HRIS) untuk memantau kehadiran tim kantor maupun lapangan secara real-time, lengkap dengan izin cuti, lembur, dan rekap otomatis.",
        en: "GPS/selfie attendance and HRIS platform to monitor office and field staff in real-time—complete with shift scheduling, leave approvals, and instant payroll recaps.",
      },
      primaryCta: { id: "Konsultasi Sistem Absensi", en: "Free HRIS Consultation" },
      secondaryCta: { id: "Lihat Contoh: Sapa Kerja", en: "See Example: Sapa Kerja" },
      image: "/images/v2/hris-hero.webp",
      waMessage: {
        id: "Halo BidTech, saya ingin konsultasi gratis mengenai pembuatan sistem Absensi GPS & HRIS seperti Sapa Kerja.",
        en: "Hello BidTech, I would like a free consultation regarding a GPS Attendance & HRIS system like Sapa Kerja.",
      },
    },
    analogy: {
      eyebrow: { id: "PAHAM DALAM 1 MENIT · TANPA BAHASA IT", en: "UNDERSTAND IN 1 MINUTE · ZERO IT JARGON" },
      title: {
        id: "Bayangkan Punya Asisten HRD yang Rapi Mencatat Kehadiran, Shift & Cuti Otomatis",
        en: "Imagine Having an HR Assistant Logging Attendance, Shifts & Leave Automatically",
      },
      description: {
        id: "Karyawan cukup absen masuk & pulang dari HP masing-masing dengan verifikasi lokasi GPS dan foto selfie. Data langsung masuk dashboard HRD tanpa perlu tarik data USB atau rekap Excel akhir bulan.",
        en: "Employees clock in and out from their phones with verified GPS radius and selfie capture. Records sync live to HR dashboards with zero USB exports or month-end Excel recaps.",
      },
      bullets: [
        {
          id: "Validasi lokasi GPS & foto selfie mencegah titip absen di kantor maupun lapangan.",
          en: "GPS geofencing and live selfie checks prevent buddy punching in offices and field sites.",
        },
        {
          id: "Pengajuan izin, sakit, cuti, dan lembur disetujui atasan langsung lewat HP.",
          en: "Leave, sick notes, and overtime requests are approved by supervisors right from mobile.",
        },
        {
          id: "Rekap keterlambatan & laporan kehadiran bulanan siap pakai untuk hitung gaji.",
          en: "Monthly tardiness and attendance recaps export cleanly for effortless payroll calculation.",
        },
      ],
      image: "/images/v2/hris-analogy.webp",
    },
    comparison: {
      titleLine1: { id: "Sebelum vs Sesudah Pakai", en: "Before vs After Using" },
      titleHighlight: { id: "Sistem Absensi & HRIS", en: "Attendance & HRIS System" },
      subtitle: {
        id: "Akhiri drama rekap absensi manual setiap akhir bulan dengan pemantauan kehadiran yang transparan.",
        en: "End month-end attendance recap headaches with transparent, automated presence tracking.",
      },
      before: {
        badge: { id: "SEBELUM · ABSENSI MANUAL / FINGERPRINT TERPISAH", en: "BEFORE · MANUAL / SILOED FINGERPRINT" },
        title: { id: "Rekap Lama, Rawan Titip Absen & Lembur Tak Jelas", en: "Slow Recaps, Buddy Punching & Unclear Overtime" },
        points: [
          {
            id: "Admin harus tarik data USB/Excel dari tiap cabang lalu menyusun ulang jam telat manual.",
            en: "Admins pull USB/Excel logs from every branch and manually calculate late hours.",
          },
          {
            id: "Staf lapangan atau sales sulit dipantau apakah sudah tiba di lokasi tugas tepat waktu.",
            en: "Hard to verify if field technicians or sales reps actually arrived at client sites on time.",
          },
          {
            id: "Pengajuan izin & cuti lewat chat WhatsApp sering terlupa saat penghitungan gaji.",
            en: "Leave requests sent over WhatsApp chats get missed during payroll processing.",
          },
        ],
        image: "/images/v2/hris-before.webp",
      },
      after: {
        badge: { id: "SESUDAH · ABSENSI & HRIS BIDTECH", en: "AFTER · BIDTECH ATTENDANCE & HRIS" },
        title: { id: "Kehadiran Real-Time, Akurat & Rekap 1 Klik", en: "Real-Time Presence, Accurate Logs & 1-Click Recaps" },
        points: [
          {
            id: "Pantau siapa yang hadir, terlambat, atau izin di semua cabang langsung dari satu layar.",
            en: "See who is present, late, or on leave across every branch live on one screen.",
          },
          {
            id: "Radius GPS & selfie otomatis memverifikasi lokasi kerja staf kantor maupun lapangan.",
            en: "GPS geofencing and selfie validation verify exact work locations automatically.",
          },
          {
            id: "Ekspor rekap absensi, lembur, dan potongan keterlambatan langsung ke Excel/slip gaji.",
            en: "Export attendance, overtime, and deduction summaries directly to Excel or payslips.",
          },
        ],
        image: "/images/v2/hris-after.webp",
      },
    },
    features: {
      titleLine1: { id: "Contoh Nyata & Fitur Utama:", en: "Live Example & Core Features:" },
      titleHighlight: { id: "Sapa Kerja (Web & Mobile)", en: "Sapa Kerja (Web & Mobile)" },
      items: [
        {
          num: "01",
          title: { id: "Absensi Selfie & Radius GPS Akurat", en: "Accurate Selfie & GPS Radius Check-In" },
          description: {
            id: "Atur titik lokasi kantor, proyek, atau kunjungan lapangan dengan penguncian anti-fake GPS.",
            en: "Set office, project site, or client visit geofences protected with anti-fake GPS detection.",
          },
        },
        {
          num: "02",
          title: { id: "Manajemen Shift, Izin, Cuti & Lembur", en: "Shift, Leave & Overtime Management" },
          description: {
            id: "Karyawan ajukan izin/cuti langsung dari HP, supervisor tinggal klik setujui dalam 5 detik.",
            en: "Staff submit leave or overtime from mobile while managers approve with one tap in seconds.",
          },
        },
        {
          num: "03",
          title: { id: "Rekap Keterlambatan & Analitik Live", en: "Tardiness Recaps & Live Analytics" },
          description: {
            id: "Tampilkan grafik kedisiplinan, jam kerja aktual, dan daftar karyawan belum absen hari ini.",
            en: "View punctuality trends, actual hours worked, and real-time unclocked staff alerts.",
          },
        },
        {
          num: "04",
          title: { id: "Integrasi Payroll & Slip Gaji Otomatis", en: "Payroll & Automated PDF Payslips" },
          description: {
            id: "Bisa disesuaikan dengan aturan tunjangan, potongan telat, BPJS, dan slip gaji PDF perusahaan Anda.",
            en: "Customizable to your exact allowance rules, late deductions, BPJS, and automatic PDF payslips.",
          },
        },
      ],
    },
    useCases: {
      titleLine1: { id: "Absensi & HRIS Cocok untuk", en: "Attendance & HRIS Fits Best for" },
      titleHighlight: { id: "Perusahaan Seperti Apa?", en: "Which Companies?" },
      items: [
        {
          title: { id: "Perusahaan Multi-Cabang & Outlet", en: "Multi-Branch & Retail Chains" },
          description: {
            id: "Pantau seluruh cabang dan pergantian shift kasir/staf dari kantor pusat secara real-time.",
            en: "Monitor every store branch and shift rotation centrally from headquarters.",
          },
        },
        {
          title: { id: "Tim Lapangan, Sales & Teknisi", en: "Field Sales, Couriers & Technicians" },
          description: {
            id: "Verifikasi absensi kunjungan di titik klien lengkap dengan koordinat GPS dan foto lapangan.",
            en: "Verify client-site check-ins with timestamped GPS coordinates and field photo proof.",
          },
        },
        {
          title: { id: "Kontraktor, Proyek & Pabrik", en: "Contractors, Projects & Factories" },
          description: {
            id: "Kelola absensi kru proyek, jam lembur otomatis, dan rekap upah berkala tanpa selisih.",
            en: "Track project crew attendance, automated overtime hours, and clean payroll recaps.",
          },
        },
        {
          title: { id: "Kantor Korporasi & Agensi", en: "Corporate Offices & Agencies" },
          description: {
            id: "Dukung kerja WFO/WFH fleksibel, persetujuan cuti berjenjang, dan slip gaji digital.",
            en: "Support flexible hybrid WFO/WFH check-ins, tiered leave approvals, and digital payslips.",
          },
        },
      ],
      estimates: [
        { id: "Estimasi Pengerjaan: 2–5 Minggu", en: "Estimated Delivery: 2–5 Weeks" },
        { id: "Web + Android & iOS · Skema DP 30–50%", en: "Web + Android & iOS · 30–50% Milestone" },
        { id: "100% Terima Beres & Gratis Training HRD", en: "100% Turnkey & Free HR Training" },
      ],
    },
    relatedSolutionIds: ["sapa-kerja"],
  },
};
