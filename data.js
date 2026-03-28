// ========================================
// GRAHACINEMA.ID - COMPLETE DATA
// 18 Premium Contents (8 Photos, 6 Videos, 4 Exclusive)
// Ready for Marketing
// ========================================

// ==================== FOTO PREMIUM (8 Items) ====================
const photoItems = [
  {
    id: 1,
    title: "Golden Hour Paradise",
    category: "photo",
    type: "foto",
    format: "JPG",
    resolution: "8K Ultra HD",
    size: "28.5 MB",
    price: 35000,
    icon: "fa-sun",
    description:
      "Matahari terbenam di pantai eksotis dengan warna keemasan yang memukau. Perfect untuk wallpaper atau print besar.",
    tags: ["pantai", "sunset", "golden hour", "tropical"],
    featured: true,
  },
  {
    id: 2,
    title: "Neon City Night",
    category: "photo",
    type: "foto",
    format: "JPG",
    resolution: "4K",
    size: "18.2 MB",
    price: 25000,
    icon: "fa-city",
    description:
      "Gemerlap kota Tokyo di malam hari dengan lampu neon yang memukau.",
    tags: ["city", "night", "neon", "urban"],
    featured: false,
  },
  {
    id: 3,
    title: "Majestic Mountain Peak",
    category: "photo",
    type: "foto",
    format: "RAW",
    resolution: "8K",
    size: "52.3 MB",
    price: 45000,
    icon: "fa-mountain",
    description:
      "Puncak gunung bersalju dengan detail tekstur es yang luar biasa.",
    tags: ["mountain", "snow", "nature", "peak"],
    featured: true,
  },
  {
    id: 4,
    title: "Ocean Blue Waves",
    category: "photo",
    type: "foto",
    format: "JPG",
    resolution: "4K",
    size: "22.1 MB",
    price: 25000,
    icon: "fa-water",
    description:
      "Ombak laut biru yang dramatis dengan percikan air yang indah.",
    tags: ["ocean", "wave", "sea", "blue"],
    featured: false,
  },
  {
    id: 5,
    title: "Mystic Forest Morning",
    category: "photo",
    type: "foto",
    format: "JPG",
    resolution: "4K",
    size: "26.8 MB",
    price: 30000,
    icon: "fa-tree",
    description:
      "Hutan berkabut di pagi hari dengan sinar matahari menembus pepohonan.",
    tags: ["forest", "morning", "mist", "nature"],
    featured: false,
  },
  {
    id: 6,
    title: "Urban Street Portrait",
    category: "photo",
    type: "foto",
    format: "PNG",
    resolution: "4K",
    size: "32.4 MB",
    price: 40000,
    icon: "fa-user",
    description: "Potret model dengan latar belakang street art yang artistik.",
    tags: ["portrait", "urban", "street", "fashion"],
    featured: false,
  },
  {
    id: 7,
    title: "Wildlife Safari",
    category: "photo",
    type: "foto",
    format: "RAW",
    resolution: "8K",
    size: "68.9 MB",
    price: 55000,
    icon: "fa-paw",
    description:
      "Singa Afrika dalam potret close-up dengan detail rambut yang tajam.",
    tags: ["wildlife", "lion", "safari", "animal"],
    featured: true,
  },
  {
    id: 8,
    title: "Aurora Borealis",
    category: "photo",
    type: "foto",
    format: "TIFF",
    resolution: "8K",
    size: "95.2 MB",
    price: 65000,
    icon: "fa-star",
    description:
      "Aurora di langit malam dengan warna hijau dan ungu yang mempesona.",
    tags: ["aurora", "northern lights", "sky", "night"],
    featured: true,
  },
];

// ==================== VIDEO PREMIUM (6 Items) ====================
const videoItems = [
  {
    id: 9,
    title: "Cinematic Travel - Bali Dreams",
    category: "video",
    type: "video",
    format: "MP4",
    resolution: "4K 60fps",
    size: "845 MB",
    duration: "02:45",
    price: 85000,
    icon: "fa-video",
    description:
      "Video perjalanan cinematic di Bali dengan color grading yang memukau. Cocok untuk opening video atau travel vlog.",
    tags: ["travel", "bali", "cinematic", "drone"],
    featured: true,
  },
  {
    id: 10,
    title: "Slow Motion - Water Splash",
    category: "video",
    type: "video",
    format: "MOV",
    resolution: "1080p 240fps",
    size: "450 MB",
    duration: "00:35",
    price: 55000,
    icon: "fa-leaf",
    description: "Slow motion percikan air dengan detail droplet yang indah.",
    tags: ["slowmo", "water", "splash", "macro"],
    featured: false,
  },
  {
    id: 11,
    title: "City Timelapse - Jakarta",
    category: "video",
    type: "video",
    format: "MP4",
    resolution: "4K",
    size: "1.2 GB",
    duration: "01:45",
    price: 95000,
    icon: "fa-clock",
    description:
      "Timelapse Jakarta dari pagi hingga malam hari. Menampilkan kemacetan dan gemerlap kota.",
    tags: ["timelapse", "jakarta", "city", "traffic"],
    featured: true,
  },
  {
    id: 12,
    title: "Drone Shots - Mountain View",
    category: "video",
    type: "video",
    format: "MP4",
    resolution: "4K 60fps",
    size: "980 MB",
    duration: "01:20",
    price: 75000,
    icon: "fa-drone",
    description: "Shot udara pegunungan dengan kamera drone DJI Mavic 3.",
    tags: ["drone", "mountain", "aerial", "nature"],
    featured: false,
  },
  {
    id: 13,
    title: "Wedding Cinematic Highlights",
    category: "video",
    type: "video",
    format: "MP4",
    resolution: "4K",
    size: "2.1 GB",
    duration: "03:30",
    price: 125000,
    icon: "fa-heart",
    description:
      "Highlight pernikahan dengan editing profesional dan musik yang emosional.",
    tags: ["wedding", "cinematic", "couple", "romantic"],
    featured: true,
  },
  {
    id: 14,
    title: "Abstract Motion Graphics",
    category: "video",
    type: "video",
    format: "MOV",
    resolution: "1080p",
    size: "320 MB",
    duration: "00:50",
    price: 45000,
    icon: "fa-music",
    description:
      "Visual abstract motion graphics untuk background video atau intro.",
    tags: ["abstract", "motion", "background", "vfx"],
    featured: false,
  },
];

// ==================== EXCLUSIVE CONTENT (4 Items) ====================
const exclusiveItems = [
  {
    id: 15,
    title: "Exclusive - Underwater World",
    category: "exclusive",
    type: "exclusive",
    format: "MP4 + RAW",
    resolution: "8K",
    size: "3.5 GB",
    duration: "04:15",
    price: 150000,
    icon: "fa-fish",
    description:
      "[EXCLUSIVE] Video underwater dengan biota laut langka. Hanya tersedia terbatas!",
    tags: ["underwater", "exclusive", "coral", "marine"],
    featured: true,
    exclusiveBadge: "Limited Edition",
  },
  {
    id: 16,
    title: "Exclusive - Celebrity Photoshoot",
    category: "exclusive",
    type: "exclusive",
    format: "PNG + JPG",
    resolution: "8K",
    size: "450 MB",
    price: 125000,
    icon: "fa-star",
    description:
      "[EXCLUSIVE] Hasil photoshoot selebriti ternama. 10 foto dengan lisensi komersial.",
    tags: ["celebrity", "exclusive", "portrait", "commercial"],
    featured: true,
    exclusiveBadge: "Celebrity Edition",
  },
  {
    id: 17,
    title: "Exclusive - Virtual Production Set",
    category: "exclusive",
    type: "exclusive",
    format: "MP4 + ProRes",
    resolution: "4K",
    size: "4.2 GB",
    duration: "05:30",
    price: 200000,
    icon: "fa-film",
    description:
      "[EXCLUSIVE] Behind the scene virtual production dengan teknologi LED wall.",
    tags: ["virtual production", "exclusive", "bts", "film"],
    featured: true,
    exclusiveBadge: "VIP Access",
  },
  {
    id: 18,
    title: "Exclusive - NFT Art Collection",
    category: "exclusive",
    type: "exclusive",
    format: "PNG + GIF",
    resolution: "4K",
    size: "280 MB",
    price: 175000,
    icon: "fa-crown",
    description:
      "[EXCLUSIVE] Koleksi seni digital siap mint sebagai NFT. Termasuk sertifikat keaslian.",
    tags: ["nft", "exclusive", "digital art", "crypto"],
    featured: true,
    exclusiveBadge: "NFT Ready",
  },
];

// Gabungkan semua konten
const galleryItems = [...photoItems, ...videoItems, ...exclusiveItems];

// ==================== PAKET BUNDLE ====================
const packages = [
  {
    id: "starter",
    name: "Paket Starter",
    description: "Cocok untuk pemula",
    price: 50000,
    originalPrice: 100000,
    discount: "50%",
    features: [
      "5 Foto Premium 4K",
      "2 Video 1080p",
      "Lisensi Personal",
      "Link Download 7 Hari",
    ],
    icon: "fa-rocket",
    popular: false,
    color: "#FFD700",
  },
  {
    id: "pro",
    name: "Paket Pro",
    description: "Paling Laris!",
    price: 125000,
    originalPrice: 250000,
    discount: "50%",
    features: [
      "15 Foto Premium 8K",
      "8 Video 4K 60fps",
      "Lisensi Komersial",
      "Prioritas Support",
      "Bonus 3 Foto Exclusive",
    ],
    icon: "fa-crown",
    popular: true,
    color: "#FFA500",
  },
  {
    id: "ultimate",
    name: "Paket Ultimate",
    description: "Akses Tak Terbatas",
    price: 250000,
    originalPrice: 500000,
    discount: "50%",
    features: [
      "SEMUA Foto + Video",
      "Update Konten 3 Bulan",
      "Lisensi Full Commercial",
      "Support 24/7 Priority",
      "Free Custom Request",
    ],
    icon: "fa-gem",
    popular: false,
    color: "#FF6B6B",
  },
];

// ==================== TESTIMONI ====================
const testimonials = [
  {
    id: 1,
    name: "Ahmad Rizki",
    role: "Content Creator (1.2M Followers)",
    rating: 5,
    text: "Kualitas konten Grahacinema luar biasa! Saya pakai untuk konten TikTok dan Instagram, engagement naik drastis. Video 4K-nya jernih banget!",
    avatar: "AR",
    verified: true,
  },
  {
    id: 2,
    name: "Siti Nurhaliza",
    role: "Professional Photographer",
    rating: 5,
    text: "Foto RAW dari Grahacinema sangat detail. Warna dan dynamic range-nya bagus banget untuk di-edit. Worth every penny!",
    avatar: "SN",
    verified: true,
  },
  {
    id: 3,
    name: "Budi Santoso",
    role: "Video Editor",
    rating: 5,
    text: "Stock footage di sini berkualitas tinggi. Proses pembayaran mudah dan link download cepat. Recommended untuk editor!",
    avatar: "BS",
    verified: true,
  },
  {
    id: 4,
    name: "Diana Putri",
    role: "Digital Marketer",
    rating: 5,
    text: "Paket Pro sangat worth it! Dapat banyak konten dengan harga terjangkau. Admin juga fast response via WA.",
    avatar: "DP",
    verified: true,
  },
  {
    id: 5,
    name: "Rangga Wijaya",
    role: "YouTuber (500K Subs)",
    rating: 5,
    text: "Exclusive content-nya keren banget! Cocok untuk opening video biar lebih profesional.",
    avatar: "RW",
    verified: true,
  },
  {
    id: 6,
    name: "Maya Anggraini",
    role: "Wedding Videographer",
    rating: 5,
    text: "Video wedding cinematic dari Grahacinema sangat membantu portfolio saya. Kualitas 4K 60fps smooth!",
    avatar: "MA",
    verified: true,
  },
];

// ==================== FAQ ====================
const faqs = [
  {
    question: "Bagaimana cara download setelah bayar?",
    answer:
      "Setelah melakukan pembayaran, Anda akan mengirim bukti transfer via WhatsApp. Admin akan mengirimkan link download Google Drive dalam waktu maksimal 1x24 jam. Link aktif selama 7 hari.",
  },
  {
    question: "Apakah file bisa digunakan untuk konten komersial?",
    answer:
      "Untuk Paket Starter hanya untuk personal use. Untuk penggunaan komersial, silakan pilih Paket Pro atau Ultimate yang sudah termasuk lisensi komersial penuh.",
  },
  {
    question: "Metode pembayaran apa saja?",
    answer:
      "Kami menerima DANA, OVO, GoPay, dan Transfer Bank (BCA, Mandiri, BNI). Semua metode aman dan terverifikasi.",
  },
  {
    question: "Apakah ada garansi jika file rusak?",
    answer:
      "Tentu! Jika file yang Anda download mengalami kerusakan atau tidak bisa diakses, kami akan memberikan link baru dalam 1x24 jam. Garansi 100% kepuasan.",
  },
  {
    question: "Berapa lama link download berlaku?",
    answer:
      "Link download aktif selama 7 hari setelah dikirim. Kami sarankan untuk segera download dan menyimpan file di device atau cloud storage Anda.",
  },
  {
    question: "Apakah bisa refund jika tidak sesuai?",
    answer:
      "Karena produk digital, refund hanya diberikan jika file yang dikirim tidak sesuai dengan deskripsi atau mengalami kerusakan yang tidak bisa diperbaiki.",
  },
];

// ==================== KONFIGURASI WA ====================
const WA_CONFIG = {
  phoneNumber: "6285926406250",
  adminName: "Grahacinema Admin",
  welcomeMessage: "Halo! Saya ingin order konten premium",
};

// ==================== METODE PEMBAYARAN ====================
const paymentMethods = {
  DANA: { number: "081234567890", name: "Grahacinema Official" },
  OVO: { number: "081234567890", name: "Grahacinema Official" },
  GoPay: { number: "081234567890", name: "Grahacinema Official" },
  BCA: {
    number: "1234567890",
    name: "PT Graha Cinema Digital",
    branch: "KCU Jakarta",
  },
  Mandiri: {
    number: "9876543210",
    name: "PT Graha Cinema Digital",
    branch: "KCU Thamrin",
  },
  BNI: {
    number: "5678912345",
    name: "PT Graha Cinema Digital",
    branch: "KCU Sudirman",
  },
};
