export type ProductCategory =
  | 'Semua'
  | 'Peralatan Makan'
  | 'Perawatan Diri'
  | 'Kebutuhan Rumah';

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'Semua'>;
  ecoLabel: string;
  price: number;
  image?: string;
  artworkType?: 'beeswax';
  shortDesc: string;
  material: string;
  careTip: string;
  annualPlasticSaved: string;
}

export interface ImpactStat {
  id: string;
  value: number;
  decimals?: number;
  suffix: string;
  label: string;
  context: string;
}

export interface Principle5R {
  number: string;
  term: string;
  indonesian: string;
  summary: string;
  dailyAction: string;
  impactNote: string;
}

export interface BeginnerZone {
  zone: string;
  subtitle: string;
  swaps: {
    before: string;
    after: string;
    benefit: string;
  }[];
}

export interface CarbonFact {
  title: string;
  metric: string;
  unit: string;
  detail: string;
  comparisonLabel: string;
  comparisonPercent: number;
  ecoLabel: string;
  ecoPercent: number;
}

export interface GreenHabit {
  id: string;
  title: string;
  description: string;
  category: string;
  points: number;
  plasticItemsPerMonth: number;
  co2KgPerMonth: number;
  tipIfUnchecked: string;
}

export const HERO_IMAGE_PATH =
  '/src/assets/images/hero_zerowaste_editorial_1796183811339.jpg';

export const IMPACT_STATS: ImpactStat[] = [
  {
    id: 'national-waste',
    value: 68.5,
    decimals: 1,
    suffix: ' Juta Ton',
    label: 'Timbulan Sampah Nasional',
    context: 'Volume sampah per tahun di Indonesia berdasarkan data KLHK, dengan porsi organik dan plastik terbesar.',
  },
  {
    id: 'plastic-share',
    value: 18.5,
    decimals: 1,
    suffix: '%',
    label: 'Dominasi Plastik Sekali Pakai',
    context: 'Proporsi sampah plastik dari total timbulan nasional yang membutuhkan ratusan tahun untuk terurai.',
  },
  {
    id: 'community-members',
    value: 14280,
    decimals: 0,
    suffix: '+',
    label: 'Anggota Gerakan #BebasSampah',
    context: 'Individu dan keluarga di 28 kota Indonesia yang aktif menerapkan kebiasaan minim sampah harian.',
  },
  {
    id: 'plastic-prevented',
    value: 3.8,
    decimals: 1,
    suffix: ' Ton',
    label: 'Plastik Berhasil Dicegah',
    context: 'Akumulasi estimasi pengurangan sampah plastik sekali pakai komunitas BumiLestari dalam 12 bulan terakhir.',
  },
];

export const PRINCIPLES_5R: Principle5R[] = [
  {
    number: '01.',
    term: 'Refuse',
    indonesian: 'Tolak yang Tidak Perlu',
    summary:
      'Langkah paling efektif untuk mencegah sampah adalah menolak benda sekali pakai sebelum masuk ke rumah Anda.',
    dailyAction:
      'Ucapkan "tanpa kantong plastik dan tanpa sedotan, terima kasih" saat berbelanja di minimarket atau kedai kopi.',
    impactNote: 'Mencegah rata-rata 400+ kantong plastik per orang setiap tahun.',
  },
  {
    number: '02.',
    term: 'Reduce',
    indonesian: 'Kurangi Konsumsi Berlebih',
    summary:
      'Pilih kualitas dibanding kuantitas. Beli kebutuhan harian secara sadar dan hindari kemasan sachet sekali pakai.',
    dailyAction:
      'Catat daftar belanja sebelum ke pasar dan pilih kemasan isi ulang (bulk store) untuk beras, minyak, dan sabun.',
    impactNote: 'Menekan sampah kemasan rumah tangga hingga 35% sejak bulan pertama.',
  },
  {
    number: '03.',
    term: 'Reuse',
    indonesian: 'Gunakan Kembali Berkali-kali',
    summary:
      'Gantikan produk sekali buang dengan alternatif tahan lama yang dapat dicuci dan digunakan bertahun-tahun.',
    dailyAction:
      'Selalu simpan tas kain lipat, tumbler minum, dan wadah makan pribadi di dalam tas kerja atau kendaraan Anda.',
    impactNote: 'Satu tumbler stainless menggantikan lebih dari 150 botol plastik per tahun.',
  },
  {
    number: '04.',
    term: 'Recycle',
    indonesian: 'Daur Ulang Secara Bertanggung Jawab',
    summary:
      'Untuk material yang tidak bisa ditolak atau dipakai ulang, pastikan dipilah dalam keadaan bersih dan kering.',
    dailyAction:
      'Bilas botol kaca, kardus, dan kaleng bekas lalu setorkan secara rutin ke Bank Sampah atau mitra daur ulang lokal.',
    impactNote: 'Material bersih dan terpilah memiliki tingkat daur ulang 3x lebih tinggi.',
  },
  {
    number: '05.',
    term: 'Rot',
    indonesian: 'Komposkan Sisa Organik',
    summary:
      'Lebih dari separuh sampah rumah tangga Indonesia adalah sisa makanan yang seharusnya kembali menyuburkan tanah.',
    dailyAction:
      'Olah kulit buah, ampas kopi, dan potongan sayur menggunakan ember komposter tumpuk atau lubang biopori di rumah.',
    impactNote: 'Mengurangi emisi gas metana TPA secara signifikan sekaligus menghasilkan pupuk alami.',
  },
];

export const BEGINNER_ZONES: BeginnerZone[] = [
  {
    zone: 'Dapur & Penyimpanan',
    subtitle: 'Area penyumbang sampah terbesar di rumah tangga yang paling mudah diubah.',
    swaps: [
      {
        before: 'Plastik wrap sekali pakai',
        after: 'Beeswax food wrap atau wadah kaca bertutup',
        benefit: 'Menjaga kesegaran buah dan makanan hingga 1 tahun pemakaian ulang.',
      },
      {
        before: 'Spons cuci piring sintetis',
        after: 'Loofah alami atau sabut kelapa',
        benefit: '100% dapat dikomposkan setelah habis pakai tanpa melepaskan mikroplastik.',
      },
      {
        before: 'Sisa potongan sayur ke tempat sampah campur',
        after: 'Wadah kompos dapur tertutup',
        benefit: 'Memotong volume sampah rumah tangga hingga 50% secara langsung.',
      },
    ],
  },
  {
    zone: 'Kamar Mandi & Perawatan Diri',
    subtitle: 'Beralih dari botol plastik sekali pakai ke formulasi padat yang lembut di kulit.',
    swaps: [
      {
        before: 'Sikat gigi plastik konvensional',
        after: 'Sikat gigi gagang bambu Moso',
        benefit: 'Gagang bambu terurai alami di tanah dalam waktu kurang dari 6 bulan.',
      },
      {
        before: 'Sabun & sampo cair botol plastik',
        after: 'Sabun batang natural & shampoo bar',
        benefit: 'Lebih hemat 2x lipat, bebas kemasan plastik, dan praktis dibawa bepergian.',
      },
      {
        before: 'Kapas wajah sekali pakai',
        after: 'Kapas kain katun organik (reusable pads)',
        benefit: 'Cukup dicuci ulang dengan sabun lembut dan dipakai ratusan kali.',
      },
    ],
  },
  {
    zone: 'Belanja & Aktivitas Luar',
    subtitle: 'Persiapan sederhana di dalam tas membuat kebiasaan minim sampah terasa alami.',
    swaps: [
      {
        before: 'Air mineral kemasan botol',
        after: 'Tumbler vakum isi ulang 600 ml',
        benefit: 'Hemat biaya minuman harian sekaligus memutus rantai botol PET sekali pakai.',
      },
      {
        before: 'Kresek belanja pasar & minimarket',
        after: 'Tas kanvas katun organik & kantong jaring sayur',
        benefit: 'Lebih kuat membawa beban berat dan tidak mudah robek.',
      },
      {
        before: 'Sedotan & alat makan plastik takeaway',
        after: 'Set sedotan stainless steel & pouch kain',
        benefit: 'Higienis, bebas rasa logam, dan sangat ringkas masuk ke saku tas.',
      },
    ],
  },
];

export const CARBON_FACTS: CarbonFact[] = [
  {
    title: 'Waktu Penguraian Alami di Tanah',
    metric: '450 Tahun',
    unit: 'Botol Plastik PET vs. 6 Bulan Bambu Alami',
    detail:
      'Setiap sikat gigi dan botol plastik yang pernah dibuat sejak 1950-an sebagian besar masih ada hingga hari ini dalam bentuk pecahan mikroplastik.',
    comparisonLabel: 'Plastik Konvensional (450 tahun)',
    comparisonPercent: 100,
    ecoLabel: 'Bambu & Serat Alami (6 bulan)',
    ecoPercent: 4,
  },
  {
    title: 'Jejak Karbon Minuman Kemasan Harian',
    metric: '82,8 kg CO₂e',
    unit: 'Ditekan per tahun hanya dengan 1 tumbler',
    detail:
      'Produksi, pendinginan, dan distribusi 1 botol air minum plastik setiap hari menghasilkan emisi setara perjalanan mobil sejauh 340 kilometer per tahun.',
    comparisonLabel: '365 Botol Plastik / Tahun',
    comparisonPercent: 100,
    ecoLabel: '1 Tumbler Stainless (Emisi Siklus Pakai)',
    ecoPercent: 9,
  },
  {
    title: 'Potensi Reduksi Emisi dari Kompos Dapur',
    metric: '54%',
    unit: 'Porsi sampah organik rumah tangga Indonesia',
    detail:
      'Sampah makanan yang membusuk tanpa oksigen di tumpukan TPA melepaskan gas metana (CH₄) yang daya pemanasan globalnya 28 kali lebih kuat dibanding CO₂.',
    comparisonLabel: 'Sampah Organik Dibuang ke TPA',
    comparisonPercent: 100,
    ecoLabel: 'Dikomposkan Secara Aerobik di Rumah',
    ecoPercent: 14,
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'sikat-gigi-bambu',
    name: 'Sikat Gigi Bambu Moso',
    category: 'Perawatan Diri',
    ecoLabel: '100% Biodegradable',
    price: 32000,
    image: '/src/assets/images/prod_bamboo_toothbrush_1796183812235.jpg',
    shortDesc:
      'Gagang bambu Moso panen lestari dengan bulu sikat lembut bebas BPA, nyaman untuk gusi sensitif.',
    material: '100% Bambu Moso alami & bulu sikat bio-nylon lembut bebas BPA',
    careTip: 'Simpan di tempat kering dengan posisi tegak setelah digunakan; komposkan gagang setiap 3 bulan.',
    annualPlasticSaved: '4 sikat gigi plastik per orang/tahun',
  },
  {
    id: 'sedotan-stainless-set',
    name: 'Sedotan Stainless Steel Set',
    category: 'Peralatan Makan',
    ecoLabel: 'Tahan Seumur Hidup',
    price: 48000,
    image: '/src/assets/images/prod_stainless_straw_set_1796183813058.jpg',
    shortDesc:
      'Set lengkap sedotan lurus, lengkung, sikat pembersih serat sisal alami, dan pouch katun tanpa pemutih.',
    material: 'Food-grade Stainless Steel 304, sikat serat sisal, kantong katun organik',
    careTip: 'Bilas segera setelah minum dan bersihkan bagian dalam dengan sikat sisal secara berkala.',
    annualPlasticSaved: '180+ sedotan plastik sekali pakai/tahun',
  },
  {
    id: 'tas-belanja-organik',
    name: 'Tas Belanja Katun Organik',
    category: 'Kebutuhan Rumah',
    ecoLabel: 'Katun Organik GOTS',
    price: 65000,
    image: '/src/assets/images/prod_organic_tote_bag_1796183813909.jpg',
    shortDesc:
      'Tas kanvas tebal tanpa pemutih kimia dengan jahitan ganda yang sanggup menopang belanjaan hingga 12 kg.',
    material: '100% Katun Kanvas Organik 12 oz tanpa pewarna sintetis',
    careTip: 'Cuci dengan air dingin dan jemur di tempat teduh agar serat kain tetap awet bertahun-tahun.',
    annualPlasticSaved: '350+ kantong kresek plastik/tahun',
  },
  {
    id: 'sabun-batang-natural',
    name: 'Sabun Batang Natural Zaitun & Teh Hijau',
    category: 'Perawatan Diri',
    ecoLabel: 'Tanpa Kemasan Plastik',
    price: 45000,
    image: '/src/assets/images/prod_natural_bar_soap_1796183814235.jpg',
    shortDesc:
      'Dibuat dengan metode cold-process dari minyak zaitun murni dan ekstrak teh hijau yang menenangkan kulit.',
    material: 'Minyak zaitun extra virgin, minyak kelapa, daun teh hijau kering, bebas SLS & paraben',
    careTip: 'Letakkan di atas tatakan sabun berlubang agar tetap kering di antara waktu mandi.',
    annualPlasticSaved: '6 botol sabun cair plastik/tahun',
  },
  {
    id: 'tumbler-vakum-sage',
    name: 'Tumbler Vakum Stainless 600 ml',
    category: 'Peralatan Makan',
    ecoLabel: 'Insulasi 12 Jam',
    price: 185000,
    image: '/src/assets/images/prod_insulated_tumbler_1796183815144.jpg',
    shortDesc:
      'Botol minum berdinding ganda berlapis matte sage green dengan tutup bambu kedap bocor untuk aktivitas harian.',
    material: 'Stainless Steel 304 dinding ganda, tutup bambu alami dengan segel silikon food-grade',
    careTip: 'Cuci manual dengan air hangat dan sabun lembut untuk menjaga lapisan matte serta tutup bambu.',
    annualPlasticSaved: '300+ botol air minum sekali pakai/tahun',
  },
  {
    id: 'beeswax-food-wrap',
    name: 'Beeswax Food Wrap Set (3 Ukuran)',
    category: 'Kebutuhan Rumah',
    ecoLabel: 'Lilin Lebah Alami',
    price: 95000,
    artworkType: 'beeswax',
    shortDesc:
      'Pembungkus makanan alami pengganti plastik wrap (ukuran S, M, L) yang lentur mengikuti bentuk mangkuk & buah.',
    material: 'Katun organik, lilin lebah lokal Nusantara, resin pinus, dan minyak jojoba murni',
    careTip: 'Bilas dengan air dingin dan sabun lembut; hindari air panas agar lapisan lilin lebah tetap rekat.',
    annualPlasticSaved: '20+ gulung plastik wrap/tahun',
  },
];

export const GREEN_HABITS: GreenHabit[] = [
  {
    id: 'tumbler',
    title: 'Membawa botol minum (tumbler) sendiri',
    description: 'Mengisi ulang air minum dibanding membeli air mineral kemasan botol.',
    category: 'Konsumsi Harian',
    points: 15,
    plasticItemsPerMonth: 24,
    co2KgPerMonth: 2.1,
    tipIfUnchecked: 'Letakkan tumbler di dekat kunci rumah atau meja kerja agar tidak pernah tertinggal.',
  },
  {
    id: 'tote-bag',
    title: 'Menolak kantong plastik saat berbelanja',
    description: 'Membawa tas kain lipat sendiri ke pasar, supermarket, atau minimarket.',
    category: 'Belanja Sadar',
    points: 15,
    plasticItemsPerMonth: 20,
    co2KgPerMonth: 1.4,
    tipIfUnchecked: 'Simpan satu tas kain tipis yang selalu terlipat di dalam tas harian atau bagasi kendaraan.',
  },
  {
    id: 'no-straw',
    title: 'Menolak sedotan & alat makan plastik sekali pakai',
    description: 'Minum langsung dari gelas atau memakai sedotan stainless saat memesan minuman.',
    category: 'Konsumsi Harian',
    points: 10,
    plasticItemsPerMonth: 16,
    co2KgPerMonth: 0.6,
    tipIfUnchecked: 'Biasakan menambahkan catatan "tanpa sedotan & sendok plastik" saat memesan makanan daring.',
  },
  {
    id: 'reusable-container',
    title: 'Membawa wadah makan sendiri saat membeli makanan',
    description: 'Mengurangi kotak styrofoam, mika plastik, dan kertas laminasi saat takeaway.',
    category: 'Konsumsi Harian',
    points: 15,
    plasticItemsPerMonth: 12,
    co2KgPerMonth: 1.8,
    tipIfUnchecked: 'Mulai dengan membawa satu kotak makan ringan saat membeli sarapan atau makan siang di kantor.',
  },
  {
    id: 'sort-waste',
    title: 'Memilah sampah organik dan anorganik di rumah',
    description: 'Memisahkan sisa makanan dari plastik, kertas, dan kaca agar mudah didaur ulang.',
    category: 'Rumah Tangga',
    points: 15,
    plasticItemsPerMonth: 15,
    co2KgPerMonth: 2.4,
    tipIfUnchecked: 'Sediakan dua tempat sampah berdampingan di dapur: satu khusus sisa makanan, satu untuk kemasan kering.',
  },
  {
    id: 'solid-soap',
    title: 'Menggunakan sabun batang atau produk isi ulang',
    description: 'Mengurangi ketergantungan pada botol plastik dan sachet di kamar mandi.',
    category: 'Perawatan Diri',
    points: 10,
    plasticItemsPerMonth: 4,
    co2KgPerMonth: 0.9,
    tipIfUnchecked: 'Habiskan stok sabun cair yang ada terlebih dahulu, lalu beralih perlahan ke sabun batang natural.',
  },
  {
    id: 'no-food-waste',
    title: 'Menghabiskan makanan tanpa menyisakan food waste',
    description: 'Mengambil porsi secukupnya dan menyimpan sisa makanan dengan baik.',
    category: 'Rumah Tangga',
    points: 10,
    plasticItemsPerMonth: 0,
    co2KgPerMonth: 3.2,
    tipIfUnchecked: 'Rencanakan menu 3 hari ke depan sebelum belanja bahan segar agar tidak ada sayuran yang terbuang.',
  },
  {
    id: 'compost',
    title: 'Mengomposkan sisa dapur atau menyetor ke bank sampah',
    description: 'Mengembalikan nutrisi organik ke tanah dan memutar ekonomi sirkular lokal.',
    category: 'Aksi Komunitas',
    points: 10,
    plasticItemsPerMonth: 8,
    co2KgPerMonth: 2.8,
    tipIfUnchecked: 'Anda bisa memulai kompos skala apartemen dengan metode ember tumpuk yang tidak berbau.',
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
