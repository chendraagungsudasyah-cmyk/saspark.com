export const MEDIA_ASSETS = {
  heroGate: '/src/assets/images/sas_hero_smart_gate_1798017151127.jpg',
  mobileAppDashboard: '/src/assets/images/sas_mobile_app_dashboard_1798017153381.jpg',
  hardwareAnpr: '/src/assets/images/jpark_hardware_anpr_1798014317356.jpg',
  cashlessTap: '/src/assets/images/jpark_cashless_tap_1798014317758.jpg',
  dashboardOps: '/src/assets/images/jpark_dashboard_ops_1798014315472.jpg',
  portfolioTower: '/src/assets/images/jpark_portfolio_tower_1798014314502.jpg',
  direksiKomisaris: '/src/assets/images/sas_direksi_komisaris_1798472950427.jpg',
  dewanDireksi: '/src/assets/images/sas_dewan_direksi_1798473461905.jpg',
  dewanKomisaris: '/src/assets/images/sas_dewan_komisaris_1798473462516.jpg',
  teamJakarta: '/src/assets/images/sas_team_jakarta_1798473463835.jpg',
  teamSurabaya: '/src/assets/images/sas_team_surabaya_1798473464367.jpg',
  mallImmersive: '/src/assets/images/sas_mall_parking_immersive_1798619392663.jpg',
  hospitalImmersive: '/src/assets/images/sas_hospital_parking_immersive_1798619392133.jpg',
  commercialImmersive: '/src/assets/images/sas_commercial_market_immersive_1798619392757.jpg',
  partnershipSkyline: '/src/assets/images/sas_partnership_skyline_immersive_1798619393141.jpg',
};

export type AboutSubSection =
  | 'profil-perusahaan'
  | 'visi-misi'
  | 'core-values'
  | 'direksi'
  | 'faq';

export interface CoreValueItem {
  id: string;
  index: string;
  title: string;
  description: string;
}

export const CORE_VALUES: CoreValueItem[] = [
  {
    id: 'integritas',
    index: '01',
    title: 'Integritas & Transparansi',
    description:
      'Menjaga keakuratan setiap transaksi dan laporan keuangan yang dapat diaudit secara terbuka oleh mitra.',
  },
  {
    id: 'keandalan',
    index: '02',
    title: 'Keandalan SLA',
    description:
      'Berkomitmen pada uptime cloud 99,8%, respons teknisi 24/7, dan pemeliharaan preventif tepat jadwal.',
  },
  {
    id: 'inovasi',
    index: '03',
    title: 'Inovasi Berkelanjutan',
    description:
      'Terus menyempurnakan integrasi cashless QRIS, kamera ANPR, dan analitik operasional berbasis data.',
  },
  {
    id: 'kemitraan',
    index: '04',
    title: 'Fokus Kemitraan',
    description:
      'Membangun solusi fleksibel yang berorientasi pada peningkatan pendapatan dan kepuasan pengguna gedung.',
  },
];

export interface TeamCardItem {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const TEAM_CARDS: TeamCardItem[] = [
  {
    id: 'direksi',
    kicker: 'Pimpinan Eksekutif',
    title: 'Direksi',
    subtitle: 'PT Sejahtera Aman Sejati',
    description:
      'Memimpin arah strategis perusahaan, pengembangan teknologi aplikasi parkir pintar, serta kemitraan jangka panjang bersama pengelola properti nasional.',
    image: MEDIA_ASSETS.dewanDireksi,
    imageAlt: 'Jajaran Dewan Direksi PT Sejahtera Aman Sejati di kantor pusat Jakarta',
  },
  {
    id: 'komisaris',
    kicker: 'Dewan Pengawas',
    title: 'Komisaris',
    subtitle: 'Tata Kelola & Kepatuhan',
    description:
      'Menjalankan fungsi pengawasan independen atas kepatuhan operasional, transparansi audit keuangan, dan standar tata kelola perusahaan.',
    image: MEDIA_ASSETS.dewanKomisaris,
    imageAlt: 'Jajaran Dewan Komisaris PT Sejahtera Aman Sejati di ruang rapat eksekutif',
  },
  {
    id: 'team-jakarta',
    kicker: 'Operasional & Teknis',
    title: 'Team Jakarta',
    subtitle: 'Area Jabodetabek & Pusat',
    description:
      'Menangani survei lokasi, instalasi gerbang otomatis ANPR, integrasi pembayaran cashless, serta dukungan teknis 24/7 untuk wilayah Jabodetabek.',
    image: MEDIA_ASSETS.teamJakarta,
    imageAlt: 'Team Jakarta PT Sejahtera Aman Sejati di depan gerbang parkir otomatis',
  },
  {
    id: 'team-surabaya',
    kicker: 'Operasional & Teknis',
    title: 'Team Surabaya',
    subtitle: 'Area Jawa Timur & Indonesia Timur',
    description:
      'Mengawal implementasi sistem parkir digital, pemeliharaan preventif perangkat keras, dan pendampingan mitra properti di Surabaya dan sekitarnya.',
    image: MEDIA_ASSETS.teamSurabaya,
    imageAlt: 'Team Surabaya PT Sejahtera Aman Sejati di kawasan komersial Surabaya',
  },
];

export interface HeroSlide {
  id: string;
  index: string;
  tabLabel: string;
  title: string;
  caption: string;
  image: string;
  videoSrc?: string;
  alt: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'smart-gate',
    index: '01',
    tabLabel: 'Gerbang Otomatis',
    title: 'Gerbang Parkir Otomatis Modern',
    caption: 'Akses kendaraan tertib dengan indikator jalur real-time dan proteksi anti-bocor.',
    image: MEDIA_ASSETS.heroGate,
    alt: 'Gerbang parkir otomatis modern bernuansa biru tua dan indikator biru cyan milik PT Sejahtera Aman Sejati',
  },
  {
    id: 'cashless-tap',
    index: '02',
    tabLabel: 'Cashless & QRIS',
    title: 'Pembayaran Nontunai Cepat & Aman',
    caption: 'Mendukung QRIS dinamis, e-wallet, dan kartu uang elektronik multi-bank dalam satu terminal.',
    image: MEDIA_ASSETS.cashlessTap,
    alt: 'Pengemudi melakukan pembayaran parkir nontunai menggunakan kartu elektronik di gerbang otomatis Jakarta',
  },
  {
    id: 'multi-sector',
    index: '03',
    tabLabel: 'Area Properti',
    title: 'Terintegrasi di Berbagai Sektor Properti',
    caption: 'Solusi fleksibel untuk gedung perkantoran, pusat perbelanjaan, rumah sakit, dan apartemen.',
    image: MEDIA_ASSETS.portfolioTower,
    alt: 'Kompleks gedung perkantoran, rumah sakit, dan pusat perbelanjaan dengan area parkir terkelola modern',
  },
  {
    id: 'command-center',
    index: '04',
    tabLabel: 'Monitoring 24/7',
    title: 'Pusat Monitoring & Audit Real-Time',
    caption: 'Pantau arus lalu lintas, status perangkat, dan pendapatan seluruh cabang kapan saja.',
    image: MEDIA_ASSETS.dashboardOps,
    alt: 'Tim operasional PT Sejahtera Aman Sejati memantau dashboard okupansi parkir dan laporan keuangan real-time',
  },
];

export interface AchievementStat {
  value: string;
  label: string;
  detail: string;
}

export const ACHIEVEMENT_STATS: AchievementStat[] = [
  { value: '180+', label: 'Lokasi Dikelola', detail: 'Gedung kantor, mal, RS & bandara' },
  { value: '95.000+', label: 'Kapasitas Slot Parkir', detail: 'Terintegrasi sistem cloud aktif' },
  { value: '99,9%', label: 'Akurasi Transaksi', detail: 'Audit otomatis & anti-bocor' },
  { value: '24/7', label: 'Dukungan Teknis', detail: 'Pemantauan & respons lapangan' },
];

export interface SolutionItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  categoryLabel: string;
  summary: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  specs: { label: string; value: string }[];
}

export const MAIN_SOLUTIONS: SolutionItem[] = [
  {
    id: 'cashless-system',
    index: '01',
    title: 'Sistem Manajemen Parkir Digital',
    shortTitle: 'Cashless & QRIS',
    categoryLabel: 'Pembayaran Nontunai & E-Wallet',
    summary:
      'Modernisasi arus pembayaran kendaraan tanpa uang tunai menggunakan QRIS dinamis, e-wallet (GoPay, OVO, DANA, LinkAja), serta kartu uang elektronik multi-bank untuk mempercepat transaksi dan menutup celah kebocoran kas.',
    image: MEDIA_ASSETS.cashlessTap,
    imageAlt: 'Pengemudi melakukan pembayaran parkir cashless menggunakan kartu elektronik di gerbang otomatis',
    highlights: [
      'Mendukung QRIS dinamis, e-wallet nasional, dan kartu tap multi-bank dalam satu terminal',
      'Pencatatan pendapatan otomatis dengan enkripsi end-to-end langsung ke rekening mitra',
      'Mode cadangan offline sehingga operasional gerbang tetap aman saat jaringan terganggu',
    ],
    specs: [
      { label: 'Kecepatan Tap', value: '2 – 3 detik' },
      { label: 'Settlement', value: 'H+1 terverifikasi' },
      { label: 'Metode Bayar', value: 'QRIS · e-Wallet · Tap' },
    ],
  },
  {
    id: 'mobile-app',
    index: '02',
    title: 'Aplikasi Parkir Pintar',
    shortTitle: 'Mobile App Pintar',
    categoryLabel: 'Untuk Pengguna & Pengelola',
    summary:
      'Aplikasi mobile terpadu yang memudahkan pengunjung memesan slot, melihat ketersediaan ruang parkir, melakukan pembayaran digital, serta perpanjangan member bulanan tanpa mengantre di loket kasir.',
    image: MEDIA_ASSETS.mobileAppDashboard,
    imageAlt: 'Tampilan aplikasi parkir pintar dengan akses QR di smartphone berdampingan dengan dashboard pengelola di laptop',
    highlights: [
      'Tiket digital dan QR Access Pass terhubung langsung dengan histori kendaraan pengguna',
      'Perpanjangan langganan tenant dan penghuni apartemen dilakukan mandiri dari ponsel',
      'Akses pengelola untuk memantau okupansi, jadwal petugas, dan persetujuan tarif khusus',
    ],
    specs: [
      { label: 'Platform', value: 'iOS · Android · Web' },
      { label: 'Akses Member', value: 'QR & RFID Terpadu' },
      { label: 'Notifikasi', value: 'Real-time alert' },
    ],
  },
  {
    id: 'hardware-anpr',
    index: '03',
    title: 'Perangkat Keras & Integrasi Palang Otomatis',
    shortTitle: 'ANPR, RFID & Gate',
    categoryLabel: 'Hardware & Akses Keamanan',
    summary:
      'Pengadaan dan integrasi barrier gate kecepatan tinggi, kamera ANPR (pembaca plat nomor otomatis), pemindai RFID jarak jauh, serta terminal tap card yang tangguh untuk operasional luar ruang maupun basement.',
    image: MEDIA_ASSETS.hardwareAnpr,
    imageAlt: 'Perangkat palang parkir otomatis dilengkapi kamera pembaca plat nomor ANPR dan pembaca kartu',
    highlights: [
      'Pembacaan plat nomor otomatis mencocokkan identitas kendaraan masuk dan keluar',
      'Integrasi kartu RFID untuk akses penghuni apartemen, VIP, dan karyawan perkantoran',
      'Konstruksi tahan cuaca dengan sensor keselamatan loop detector anti-benturan',
    ],
    specs: [
      { label: 'Waktu Buka Palang', value: '1,2 – 1,8 detik' },
      { label: 'Akurasi ANPR', value: '98,5% siang & malam' },
      { label: 'Standar Proteksi', value: 'IP65 outdoor ready' },
    ],
  },
  {
    id: 'realtime-dashboard',
    index: '04',
    title: 'Dashboard Monitoring & Laporan Keuangan Real-Time',
    shortTitle: 'Dashboard Real-Time',
    categoryLabel: 'Transparansi & Analitik Cloud',
    summary:
      'Pusat kendali berbasis cloud yang menyajikan arus kendaraan masuk-keluar, rasio okupansi tiap lantai, pendapatan harian per jalur gerbang, serta log audit petugas secara real-time dalam satu layar.',
    image: MEDIA_ASSETS.dashboardOps,
    imageAlt: 'Tim operasional memantau dashboard okupansi parkir dan laporan keuangan secara real-time',
    highlights: [
      'Rekap transaksi harian, mingguan, dan bulanan siap diekspor untuk kebutuhan audit',
      'Pembatasan hak akses berbasis peran (role-based access) bagi manajemen dan keuangan',
      'Deteksi dini anomali transaksi dan status kesehatan perangkat keras di seluruh cabang',
    ],
    specs: [
      { label: 'Latensi Data', value: '< 5 detik live' },
      { label: 'Ketersediaan Cloud', value: '99,8% uptime SLA' },
      { label: 'Keamanan', value: 'Audit trail terenkripsi' },
    ],
  },
];

export interface AdvantageItem {
  index: string;
  title: string;
  description: string;
  metric: string;
}

export const ADVANTAGES: AdvantageItem[] = [
  {
    index: '01',
    title: 'Keamanan Transaksi Anti-Bocor',
    description:
      'Setiap transaksi nontunai tercatat otomatis beserta foto kendaraan masuk dan keluar sehingga meminimalkan risiko selisih kas maupun manipulasi tiket.',
    metric: '99,9% akurasi rekonsiliasi',
  },
  {
    index: '02',
    title: 'Dukungan Teknis 24/7',
    description:
      'Tim teknisi lapangan dan helpdesk pusat bersiaga sepanjang waktu untuk menangani pemeliharaan preventif, kalibrasi sensor, maupun gangguan mendadak.',
    metric: 'SLA respons cepat di lokasi',
  },
  {
    index: '03',
    title: 'Sistem Cloud yang Stabil',
    description:
      'Arsitektur server redundan dengan mode sinkronisasi otomatis memastikan gerbang tetap beroperasi lancar meskipun koneksi internet terputus sementara.',
    metric: '99,8% ketersediaan sistem',
  },
  {
    index: '04',
    title: 'Integrasi Multi-Sektor Fleksibel',
    description:
      'Dirancang untuk langsung terhubung dengan kebijakan tarif dan alur akses gedung perkantoran, mal, rumah sakit, apartemen, hingga kawasan bandara.',
    metric: '5+ sektor properti utama',
  },
];

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
  duration: string;
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: '01',
    title: 'Survei Lokasi',
    description:
      'Tim teknis memetakan kapasitas slot, titik gerbang masuk-keluar, alur lalu lintas jam sibuk, serta kebutuhan skema pembayaran properti Anda.',
    duration: 'Hari 1 – 3',
  },
  {
    step: '02',
    title: 'Instalasi & Integrasi',
    description:
      'Pemasangan barrier gate, kamera ANPR/RFID, terminal cashless, serta penyambungan dashboard cloud dan rekening settlement mitra.',
    duration: 'Hari 4 – 14',
  },
  {
    step: '03',
    title: 'Pelatihan Tim',
    description:
      'Pendampingan langsung kepada pengelola, staf keuangan, dan petugas lapangan terkait SOP operasional, penggunaan aplikasi, dan prosedur darurat.',
    duration: 'Hari 15 – 17',
  },
  {
    step: '04',
    title: 'Operasional & Maintenance',
    description:
      'Layanan berjalan penuh dengan pemantauan 24/7, laporan keuangan rutin transparan, pemeliharaan berkala, dan dukungan suku cadang.',
    duration: 'Berkelanjutan 24/7',
  },
];

export type ClientSector = 'Semua' | 'Mal & Ritel' | 'Perkantoran' | 'Apartemen' | 'Rumah Sakit';

export interface ClientPartner {
  name: string;
  sector: string;
  city: string;
  capacity: string;
}

export const CLIENT_PARTNERS: ClientPartner[] = [
  { name: 'Sentral Plaza Jakarta', sector: 'Mal & Ritel', city: 'Jakarta Selatan', capacity: '1.250 slot' },
  { name: 'Menara Nusantara Tower', sector: 'Perkantoran', city: 'Jakarta Pusat', capacity: '840 slot' },
  { name: 'Graha Harmoni Residence', sector: 'Apartemen', city: 'Tangerang', capacity: '620 slot' },
  { name: 'RS Medika Sejahtera', sector: 'Rumah Sakit', city: 'Bandung', capacity: '510 slot' },
  { name: 'Terminal Parkir Angkasa', sector: 'Bandara & Publik', city: 'Surabaya', capacity: '1.800 slot' },
  { name: 'Karya Mandiri Center', sector: 'Perkantoran', city: 'Jakarta Barat', capacity: '460 slot' },
  { name: 'Cahaya Mall Bekasi', sector: 'Mal & Ritel', city: 'Bekasi', capacity: '920 slot' },
  { name: 'Samudra View Suites', sector: 'Apartemen', city: 'Jakarta Utara', capacity: '540 slot' },
];

export interface TestimonialItem {
  id: string;
  sector: Exclude<ClientSector, 'Semua'>;
  quote: string;
  outcome: string;
  authorName: string;
  role: string;
  organization: string;
  city: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'sas-testi-1',
    sector: 'Mal & Ritel',
    quote:
      'Sebelumnya antrean keluar akhir pekan selalu padat karena pembayaran tunai manual. Setelah integrasi cashless QRIS dan kamera ANPR dari PT Sejahtera Aman Sejati, arus kendaraan bergerak jauh lebih lancar dan rekap kas harian dapat langsung diaudit.',
    outcome: 'Waktu keluar berkurang 44% pada jam sibuk',
    authorName: 'Darmawan Putra',
    role: 'General Manager',
    organization: 'Sentral Plaza Jakarta',
    city: 'Jakarta Selatan',
  },
  {
    id: 'sas-testi-2',
    sector: 'Perkantoran',
    quote:
      'Dashboard real-time membuat tim manajemen gedung bisa memantau tingkat okupansi dan pendapatan tenant dari satu layar tanpa menunggu laporan akhir bulan. Dukungan teknis 24/7 mereka juga sangat responsif ketika dibutuhkan.',
    outcome: '93% transaksi member beralih ke cashless',
    authorName: 'Siti Rahmawati',
    role: 'Head of Building Operations',
    organization: 'Menara Nusantara Tower',
    city: 'Jakarta Pusat',
  },
  {
    id: 'sas-testi-3',
    sector: 'Apartemen',
    quote:
      'Pemisahan jalur penghuni menggunakan RFID dan aplikasi parkir pintar sangat membantu menertibkan area basement. Penghuni tidak lagi kesulitan mengelola akses kendaraan dan laporan keuangan untuk pengurus selalu akurat.',
    outcome: 'Kepuasan penghuni mencapai 96% dalam survei tahunan',
    authorName: 'Bayu Prasetio',
    role: 'Building Manager',
    organization: 'Graha Harmoni Residence',
    city: 'Tangerang',
  },
  {
    id: 'sas-testi-4',
    sector: 'Rumah Sakit',
    quote:
      'Kelancaran akses darurat menjadi prioritas utama kami. Sistem palang otomatis dan pemantauan terpusat dari tim PT Sejahtera Aman Sejati menjaga jalur pasien tetap tertib sepanjang hari tanpa antrean berlebih.',
    outcome: 'Zero hambatan pada jalur prioritas IGD',
    authorName: 'dr. Rina Marlina',
    role: 'Operational Director',
    organization: 'RS Medika Sejahtera',
    city: 'Bandung',
  },
];

export const CONTACT_INFO = {
  company: 'PT Sejahtera Aman Sejati',
  address: 'Menara Sejahtera Lt. 12, Jl. Jend. Sudirman Kav. 45, Jakarta Selatan 12930',
  email: 'kontak@sejahteraamansejati.co.id',
  phone: '+62 21 5550 8890',
  whatsapp: '+62 812 8890 4500',
  hours: 'Layanan Konsultasi Senin–Jumat 08.30–17.30 WIB · Dukungan Teknis 24/7',
};

export const NOTE_STATEMENT = {
  label: 'Filosofi:',
  text: 'Keamanan transaksi anti-bocor, efisiensi operasional, dan transparansi pendapatan real-time di setiap gerbang parkir.',
};

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-cashless',
    question: 'Metode pembayaran cashless apa saja yang didukung sistem?',
    answer:
      'Terminal kami mendukung QRIS dinamis seluruh bank dan e-wallet (GoPay, OVO, DANA, LinkAja), serta kartu uang elektronik multi-bank dalam satu perangkat terintegrasi.',
  },
  {
    id: 'faq-offline',
    question: 'Bagaimana jika koneksi internet lokasi tiba-tiba terputus?',
    answer:
      'Setiap gerbang dilengkapi mode penyimpanan lokal terenkripsi (offline fallback) sehingga palang tetap beroperasi normal dan seluruh data otomatis tersinkronisasi kembali ke cloud saat jaringan pulih.',
  },
  {
    id: 'faq-install',
    question: 'Berapa lama proses survei hingga sistem siap beroperasi?',
    answer:
      'Untuk satu area properti standar, survei lapangan berlangsung 1–3 hari kerja, instalasi dan integrasi sistem sekitar 10–14 hari, lalu dilanjutkan pelatihan tim sebelum go-live penuh.',
  },
  {
    id: 'faq-security',
    question: 'Bagaimana sistem mencegah kebocoran pendapatan parkir?',
    answer:
      'Setiap transaksi dicatat secara otomatis dengan pencocokan foto kendaraan masuk-keluar, log audit petugas, dan penyetoran dana nontunai langsung ke rekening mitra dengan laporan real-time.',
  },
  {
    id: 'faq-hardware',
    question: 'Apakah perangkat lama di gedung kami masih bisa diintegrasikan?',
    answer:
      'Tim teknis kami akan melakukan audit kelayakan perangkat keras saat survei lokasi. Jika barrier gate atau jaringan yang ada masih memenuhi standar, kami dapat mengintegrasikannya dengan sistem cloud dan pembayaran baru.',
  },
  {
    id: 'faq-sla',
    question: 'Bagaimana dukungan teknis dan pemeliharaan setelah go-live?',
    answer:
      'Kami menyediakan helpdesk pemantauan 24/7, teknisi lapangan siaga untuk respons cepat, pemeliharaan preventif berkala, serta ketersediaan suku cadang guna menjaga operasional tetap lancar.',
  },
];

export type ArticleCategory = 'Semua' | 'Teknologi' | 'Keamanan' | 'Operasional';

export interface ArticleItem {
  id: string;
  category: Exclude<ArticleCategory, 'Semua'>;
  title: string;
  excerpt: string;
  date: string;
  isoDate: string;
  readTime: string;
  author: string;
  image: string;
  imageAlt: string;
  content: string[];
}

export const ARTICLES: ArticleItem[] = [
  {
    id: 'art-qris-cashless',
    category: 'Teknologi',
    title: 'Cara Pembayaran Cashless QRIS Memangkas Antrean Keluar Mal Hingga 40%',
    excerpt:
      'Transisi dari loket tunai ke pembayaran nontunai QRIS dan kartu tap mempercepat waktu transaksi gerbang sekaligus merapikan rekonsiliasi keuangan harian.',
    date: '14 Des 2026',
    isoDate: '2026-12-14',
    readTime: '4 menit baca',
    author: 'Tim Produk SAS',
    image: MEDIA_ASSETS.cashlessTap,
    imageAlt: 'Pengemudi melakukan pembayaran parkir cashless di gerbang otomatis',
    content: [
      'Pada jam sibuk akhir pekan, proses pencarian uang kembalian dan pencetakan struk manual menjadi penyebab utama kemacetan di jalur keluar pusat perbelanjaan maupun gedung perkantoran. Waktu transaksi tunai umumnya memakan 12 hingga 20 detik per kendaraan.',
      'Dengan mengadopsi terminal cashless terpadu yang menerima QRIS dinamis, e-wallet nasional, dan kartu uang elektronik multi-bank, durasi transaksi di gerbang dapat dipangkas menjadi 2 hingga 3 detik saja. Perputaran kendaraan menjadi jauh lebih tertib dan kepuasan pengunjung meningkat signifikan.',
      'Selain efisiensi arus lalu lintas, seluruh pemasukan nontunai tercatat otomatis ke sistem cloud dan langsung masuk ke rekening settlement mitra. Tim keuangan tidak lagi perlu menghabiskan waktu berjam-jam menghitung uang fisik maupun mencocokkan selisih kas per shift petugas.',
    ],
  },
  {
    id: 'art-anpr-security',
    category: 'Keamanan',
    title: 'Integrasi Kamera ANPR untuk Keamanan Kendaraan dan Pencegahan Kebocoran',
    excerpt:
      'Pencocokan otomatis plat nomor kendaraan saat masuk dan keluar membantu menutup celah manipulasi tiket serta meningkatkan keamanan penghuni apartemen dan kantor.',
    date: '05 Des 2026',
    isoDate: '2026-12-05',
    readTime: '5 menit baca',
    author: 'Divisi Rekayasa & IoT',
    image: MEDIA_ASSETS.hardwareAnpr,
    imageAlt: 'Barrier gate otomatis dengan kamera pembaca plat nomor ANPR',
    content: [
      'Sistem parkir konvensional yang hanya mengandalkan karcis kertas sangat rentan terhadap pertukaran tiket, klaim tiket hilang, hingga ketidaksesuaian data kendaraan keluar. Pada properti berkapasitas besar, celah kecil seperti ini dapat menimbulkan kerugian pendapatan tahunan yang signifikan.',
      'Kamera Automatic Number Plate Recognition (ANPR) merekam foto dan membaca karakter plat nomor secara otomatis dengan akurasi tinggi pada siang maupun malam hari. Saat kendaraan tiba di gerbang keluar, sistem mencocokkan identitas plat nomor dengan catatan transaksi masuk sebelum membuka barrier gate.',
      'Bagi pengelola apartemen, perkantoran, dan rumah sakit, teknologi ini juga mempercepat pemisahan akses VIP, penghuni terdaftar, serta kendaraan darurat tanpa perlu menurunkan kaca kendaraan atau berhenti lama di pintu masuk.',
    ],
  },
  {
    id: 'art-cloud-dashboard',
    category: 'Operasional',
    title: 'Mengapa Pengelola Properti Butuh Dashboard Monitoring Real-Time',
    excerpt:
      'Visibilitas okupansi lantai, performa gerbang, dan laporan keuangan harian dalam satu layar memudahkan pengambilan keputusan berbasis data.',
    date: '22 Nov 2026',
    isoDate: '2026-11-22',
    readTime: '4 menit baca',
    author: 'Tim Operasional SAS',
    image: MEDIA_ASSETS.dashboardOps,
    imageAlt: 'Tim operasional memantau dashboard okupansi parkir secara real-time',
    content: [
      'Menunggu rekap laporan bulanan secara manual membuat manajemen gedung terlambat mendeteksi lonjakan antrean, penurunan transaksi pada jalur tertentu, maupun gangguan perangkat keras di lapangan.',
      'Dashboard monitoring berbasis cloud menyajikan data kendaraan masuk-keluar, rasio okupansi tiap lantai, serta rincian pendapatan harian dengan pembaruan di bawah lima detik. Pengelola juga memperoleh peringatan dini apabila ada sensor palang atau pembaca kartu yang memerlukan pemeliharaan preventif.',
      'Didukung pembatasan hak akses berbasis peran (role-based access) dan jejak audit terenkripsi, pemilik properti, tim keuangan, dan supervisor operasional dapat berkolaborasi secara transparan dari mana saja.',
    ],
  },
  {
    id: 'art-mobile-experience',
    category: 'Teknologi',
    title: 'Meningkatkan Kepuasan Penghuni Apartemen Lewat Aplikasi Parkir Pintar',
    excerpt:
      'Mulai dari QR Access Pass hingga perpanjangan langganan mandiri, aplikasi mobile menghilangkan antrean administrasi bulanan di kantor pengelola.',
    date: '10 Nov 2026',
    isoDate: '2026-11-10',
    readTime: '3 menit baca',
    author: 'Tim Produk SAS',
    image: MEDIA_ASSETS.mobileAppDashboard,
    imageAlt: 'Aplikasi parkir pintar dengan QR pass pada smartphone berdampingan dengan dashboard',
    content: [
      'Di kawasan apartemen dan gedung perkantoran modern, penghuni mengharapkan akses kendaraan yang ringkas tanpa perlu datang ke kantor pengelola setiap bulan untuk memperpanjang kartu langganan parkir.',
      'Melalui Aplikasi Parkir Pintar PT Sejahtera Aman Sejati, tenant dapat mengecek sisa masa aktif member, mendaftarkan nomor polisi kendaraan, melakukan pembayaran digital, serta menggunakan QR Access Pass langsung dari smartphone.',
      'Sementara itu, tim manajemen properti menerima pembaruan data keanggotaan secara instan sehingga area basement tetap tertib, bebas kendaraan tidak terdaftar, dan seluruh riwayat transaksi terdokumentasi rapi.',
    ],
  },
];


