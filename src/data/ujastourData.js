import asitaLogo from '../../assets/asita.webp';
import bnspLogo from '../../assets/bnsp.webp';
import kesthuriLogo from '../../assets/Kesthuri.png';
import akreditasiKanLogo from '../../assets/LOGO PPIU PT AL BAYAN PERMATA UJAS (UJAS TOUR & TRAVEL) .png';
import kemenhajLogo from '../../assets/Logo_Kementerian_Haji_dan_Umrah.png';
import siskopatuhLogo from '../../assets/siskopatuh.webp';

import photoKaabaNight from '../assets/photos/kaaba-night.jpg';
import photoNabawiUmbrellas from '../assets/photos/nabawi-umbrellas.jpg';
import photoQubaGrup184 from '../assets/photos/quba-grup184.jpg';
import photoManasikPodium from '../assets/photos/manasik-podium.jpg';
import photoManasikSeminar from '../assets/photos/manasik-seminar.jpg';
import photoBandaraNov2026 from '../assets/photos/bandara-nov2026.jpg';
import photoBandaraGrup198 from '../assets/photos/bandara-grup198.jpg';

export const SITE_PHOTOS = {
  kaabaNight: photoKaabaNight,
  nabawiUmbrellas: photoNabawiUmbrellas,
  qubaGrup184: photoQubaGrup184,
  manasikPodium: photoManasikPodium,
  manasikSeminar: photoManasikSeminar,
  bandaraNov2026: photoBandaraNov2026,
  bandaraGrup198: photoBandaraGrup198,
};

export const GALLERY_MOMENTS = [
  {
    id: 'gal-kaaba',
    src: photoKaabaNight,
    category: 'Tanah Suci',
    title: 'Jamaah Umroh Akbar di Pelataran Masjidil Haram',
    subtitle: 'Momen khusyuk di depan Ka’bah & Zamzam Tower malam hari',
  },
  {
    id: 'gal-nabawi',
    src: photoNabawiUmbrellas,
    category: 'Tanah Suci',
    title: 'Kebersamaan Jamaah di Payung Masjid Nabawi',
    subtitle: 'Ziarah & ibadah nyaman di Madinah Al-Munawwarah',
  },
  {
    id: 'gal-quba',
    src: photoQubaGrup184,
    category: 'Tanah Suci',
    title: 'Rombongan Grup 184 di Masjid Quba',
    subtitle: 'City tour ziarah sejarah Islam bersama pembimbing UJAS TOUR',
  },
  {
    id: 'gal-bandara-nov',
    src: photoBandaraNov2026,
    category: 'Keberangkatan Bandara',
    title: 'Pelepasan Rombongan Jamaah Umrah — 08 Nov 2026',
    subtitle: 'Suasana penuh haru & kebahagiaan di terminal keberangkatan',
  },
  {
    id: 'gal-bandara-198',
    src: photoBandaraGrup198,
    category: 'Keberangkatan Bandara',
    title: 'Rombongan Grup 198 — 22–23 Juli 2026',
    subtitle: 'Jamaah Makassar & Gowa siap bertolak dengan koper resmi UJAS',
  },
  {
    id: 'gal-manasik-podium',
    src: photoManasikPodium,
    category: 'Manasik',
    title: 'Manasik Umrah Akbar UJAS TOUR',
    subtitle: 'Sambutan & pembekalan oleh M. Abyan Usman sebelum keberangkatan',
  },
  {
    id: 'gal-manasik-seminar',
    src: photoManasikSeminar,
    category: 'Manasik',
    title: 'Sesi Bimbingan Teknis & Ibadah',
    subtitle: 'Pembimbing berseragam batik UJAS mendampingi tanya-jawab jamaah',
  },
];

export const BRAND = {
  name: 'UJAS TOUR',
  legalName: 'PT Al-Bayan Permata Ujas',
  tagline: 'Semua Bisa Bahagia',
  motto: 'NYATA (Nyaman, Hikmat, Amanah)',
  ppiu: 'PPIU No. 073 Tahun 2020',
  ppiuShort: 'PPIU 073/2020',
  pihk: 'PIHK No. 498 Tahun 2020',
  pihkShort: 'PIHK 498/2020',
  whatsappNumber: '62811444720',
  whatsappDisplay: '0811-444720',
  phoneDisplay: '(62) 811444720',
  address: 'Jl. Hertasning Baru Blok AB 1 Raya Baru, Kota Makassar, Sulawesi Selatan',
  mapsUrl: 'https://maps.app.goo.gl/Kwt6MpL9s9EiQPCv6',
  mapsEmbedUrl: 'https://www.google.com/maps?q=-5.177565,119.4630772&z=16&output=embed',
  coordinates: '-5.177565, 119.4630772',
  instagram: '@ujastour_',
  instagramUrl: 'https://www.instagram.com/ujastour_/',
  youtube: 'ujas.official',
  youtubeUrl: 'https://www.youtube.com/@ujas.official',
  website: 'ujastour.id',
};

export function buildWhatsAppUrl(message) {
  const defaultMsg =
    'Assalamualaikum UJAS TOUR, saya ingin berkonsultasi mengenai paket Umrah / Haji Khusus.';
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message || defaultMsg)}`;
}

export const BANK_ACCOUNTS = [
  {
    bank: 'Bank Mandiri',
    accountNumber: '17405150520009',
    altNote: 'Konfirmasi ulang digit rekening ke admin sebelum transfer',
    holder: 'PT Al-Bayan Permata Ujas',
    badge: 'Mandiri',
  },
  {
    bank: 'Bank BRI',
    accountNumber: '005001002128562',
    altNote: 'BRI Pettarani Haji Khusus: 187201050509500',
    holder: 'PT Al-Bayan Permata Ujas',
    badge: 'BRI',
  },
  {
    bank: 'Bank Syariah Indonesia (BSI)',
    accountNumber: '7771505095',
    altNote: 'Rekening Resmi Syariah',
    holder: 'PT Al-Bayan Permata Ujas',
    badge: 'BSI',
  },
];

export const ACCREDITATIONS = [
  {
    code: 'AKREDITASI A · KAN',
    title: 'DTM Certified & KAN LSUHK-024-IDN',
    subtitle: 'Akreditasi A · PPIU & PIHK Resmi',
    logo: akreditasiKanLogo,
  },
  {
    code: 'KEMENHAJ RI',
    title: 'Kementerian Haji dan Umrah RI',
    subtitle: 'Resmi PPIU & PIHK Republik Indonesia',
    logo: kemenhajLogo,
  },
  {
    code: 'SISKOPATUH',
    title: 'SISKOPATUH Kemenhaj',
    subtitle: 'Sistem Pengawasan Terpadu Umrah',
    logo: siskopatuhLogo,
  },
  {
    code: 'BNSP',
    title: 'BNSP Sertifikasi',
    subtitle: 'Pembimbing & Tour Leader Tersertifikasi',
    logo: bnspLogo,
  },
  {
    code: 'ASITA',
    title: 'ASITA Indonesia',
    subtitle: 'Association of The Indonesian Tours',
    logo: asitaLogo,
  },
  {
    code: 'KESTHURI',
    title: 'KESTHURI',
    subtitle: 'Kesatuan Tour Travel Haji Umrah RI',
    logo: kesthuriLogo,
  },
];

export const STATS = [
  { value: 1000, suffix: '+', label: 'Jamaah Diberangkatkan' },
  { value: 183, suffix: '+', label: 'Grup Keberangkatan' },
  { value: 2020, suffix: '', label: 'Izin Resmi PPIU & PIHK' },
  { value: 100, suffix: '%', label: 'Komitmen NYATA Amanah' },
];

export const PILLARS = [
  {
    id: 'jaminan',
    title: 'Jaminan Berangkat & Kemudahan',
    shortLabel: 'Jaminan Pasti Berangkat',
    description:
      'UJAS TOUR memberikan kepastian jadwal keberangkatan serta kemudahan skema pembayaran bagi setiap calon jamaah Umrah dan Haji Khusus.',
    highlight: false,
  },
  {
    id: 'pelayanan',
    title: 'Pelayanan Prima & Pembimbing Cakap',
    shortLabel: 'Tour Leader Berpengalaman',
    description:
      'Didampingi langsung oleh pembimbing (Mutawwif & Tour Leader) bersertifikasi yang cakap berkomunikasi dan mendampingi ibadah sejak manasik hingga tanah suci.',
    highlight: false,
  },
  {
    id: 'berizin',
    title: 'Berizin Resmi & Terintegrasi',
    shortLabel: 'PPIU 073/2020 · PIHK 498/2020',
    description:
      'Legalitas resmi Kementerian Agama RI untuk Umrah (PPIU No. 073 Tahun 2020) dan Haji Khusus (PIHK No. 498 Tahun 2020), terhubung SISKOPATUH.',
    highlight: true,
  },
  {
    id: 'fasilitas',
    title: 'Fasilitas Hotel & Maskapai Eksklusif',
    shortLabel: 'Hotel Dekat Masjid & Fullboard',
    description:
      'Mengutamakan akomodasi hotel nyaman dekat pelataran Masjid Nabawi & Masjidil Haram serta penerbangan terbaik Makassar langsung Jeddah/Madinah.',
    highlight: false,
  },
];

export const LEADERSHIP = {
  director: 'Dr. H. Usman Jasad, S.Ag., M.Pd',
  directorRole: 'Direktur',
  commissioner: 'Hj. A. Ardiana Usman, S.Ag',
  commissionerRole: 'Komisaris',
  visi: 'Sebagai penyelenggaraan umrah dan haji khusus yang amanah, mengedepankan kenyamanan, dan mengimplementasikan makna filosofis ritual umrah dan haji dalam kehidupan.',
  misi: [
    'Mengembangkan pelayanan umrah dan haji khusus yang amanah, bertanggung jawab, dan memberi kepastian pada setiap jamaah.',
    'Mengembangkan pelayanan umrah dan haji khusus dengan akomodasi, konsumsi, dan transportasi yang nyaman sesuai program.',
    'Mengembangkan pelayanan umrah dan haji khusus yang hikmat sehingga jamaah mampu mengimplementasikan makna filosofis ritual umrah dan haji dalam praktek kehidupan sehari-hari.',
  ],
  serviceMotto: [
    {
      label: 'Nyaman',
      desc: 'Memberikan pelayanan umrah dan haji khusus dengan fasilitas pemondokan dan transportasi yang nyaman sesuai program yang dipilih oleh jamaah.',
    },
    {
      label: 'Hikmat',
      desc: 'Memberikan pelayanan umrah dan haji khusus yang memadukan antara aspek ritual dan filosofis sehingga jamaah mampu mengimplementasikan makna filosofis ritual umrah dan haji tersebut dalam praktek kehidupan sehari-hari.',
    },
    {
      label: 'Amanah',
      desc: 'Memberikan pelayanan umrah dan haji khusus yang bertanggung jawab dan memberikan kepastian pada setiap jamaah.',
    },
  ],
  corporateValues: [
    {
      label: 'Integrity',
      desc: 'Setiap personil dalam perusahaan memiliki kepribadian yang jujur dan bertanggung jawab.',
    },
    {
      label: 'Friendly',
      desc: 'Setiap personil dalam perusahaan memiliki keramahtamahan dan kepedulian sosial dalam pergaulan.',
    },
    {
      label: 'Professional',
      desc: 'Setiap personil dalam perusahaan memiliki kecakapan dan keterampilan yang mumpuni dalam bekerja.',
    },
  ],
  team: [
    { name: 'Erna Dusra, S.I.Kom', role: 'Divisi Humas & Pemasaran' },
    { name: 'Fadhil Thaufiq Thoriq Mutiara', role: 'Divisi Administrasi' },
    { name: 'Rasyikatul Jannah, SE', role: 'Divisi Keuangan' },
    { name: 'Fatahuddin, S.Sos', role: 'Divisi Tiket, Visa, Hotel & Transportasi' },
    { name: 'Harisal Habil, S.Pd.I', role: 'Divisi Handling & Layanan Ibadah' },
  ],
};

export const PACKAGES = [
  {
    id: 'umrah-thaif',
    slug: 'umrah-bahagia-plus-thaif',
    category: 'Umrah',
    title: 'Umrah Bahagia Plus Thaif',
    subtitle: 'Program spesial city tour Kota Thaif dengan penerbangan langsung Garuda Indonesia',
    badge: 'Promo 15 Free 1',
    quotaBadge: 'Terbatas 45 Seat / Grup',
    featured: false,
    currency: 'IDR',
    startingPriceNum: 30500000,
    startingPriceLabel: 'Rp 30.500.000',
    dpLabel: 'Booking Seat Rp 5.000.000',
    dpNumIdr: 5000000,
    duration: '12–13 Hari',
    airline: 'Garuda Indonesia',
    route: 'UPG–JED | MED–UPG',
    schedules: ['19 Oktober 2025', '16 November 2025', 'Keberangkatan Reguler Bulanan'],
    hotels: {
      madinah: '★★★ Plaza Inn Ohud / Setaraf',
      makkah: '★★★★ Al-Olayan Golden / Setaraf',
    },
    rooms: [
      { type: 'Quad', desc: '4 Orang / Kamar', priceLabel: 'Rp 30.500.000', priceNum: 30500000 },
      { type: 'Triple', desc: '3 Orang / Kamar', priceLabel: 'Rp 33.500.000', priceNum: 33500000 },
      { type: 'Double', desc: '2 Orang / Kamar', priceLabel: 'Rp 35.500.000', priceNum: 35500000 },
    ],
    highlights: [
      'Tiket PP Garuda Indonesia (UPG–JED)',
      'Visa Umrah & Terdaftar SISKOPATUH',
      'City Tour Kota Thaif & Makkah/Madinah',
      'Mutawwif, Handling & Nasi Box',
    ],
    included: [
      'Tiket Pesawat Internasional PP (Garuda Indonesia)',
      'Visa Umrah & Registrasi SISKOPATUH Kemenag',
      'Akomodasi Hotel Madinah (★3) & Makkah (★4)',
      'Bus AC Eksekutif & City Tour Thaif',
      'Pembimbing Ibadah / Mutawwif Berpengalaman',
      'Handling Bandara Jeddah & Nasi Box Kedatangan/Kepulangan',
    ],
    excluded: [
      'Biaya Pembuatan / Perpanjangan Paspor',
      'Suntik Vaksinasi Meningitis',
      'Biaya Transportasi dari Daerah Asal ke Makassar',
    ],
    terms: [
      'Program 13 Hari dikenakan penyesuaian tambahan Rp 500.000.',
      'Promo 15 Free 1 berlaku untuk pendaftaran rombongan dalam 1 grup.',
      'Harga dan jadwal dapat menyesuaikan regulasi maskapai & hotel.',
    ],
    documents: ['KTP & Kartu Keluarga', 'Paspor berlaku min. 7 bulan', 'Buku Nikah (Pasutri)', 'Pas Foto latar putih'],
    themeTone: 'gold',
  },
  {
    id: 'umrah-bahagia',
    slug: 'paket-umrah-bahagia',
    category: 'Umrah',
    title: 'Paket Umrah Bahagia',
    subtitle: 'Paket reguler favorit keluarga dengan fullboard hotel & sajian menu Indonesia',
    badge: 'Paket Favorit',
    quotaBadge: 'Keberangkatan Rutin',
    featured: false,
    currency: 'IDR',
    startingPriceNum: 29500000,
    startingPriceLabel: 'Rp 29.500.000',
    dpLabel: 'Booking Seat Rp 5.000.000',
    dpNumIdr: 5000000,
    duration: '12–13 Hari',
    airline: 'Lion Air / Garuda Indonesia',
    route: 'UPG–JED / MED',
    schedules: ['Setiap Bulan (Grup Terjadwal dari Makassar)'],
    hotels: {
      madinah: 'Dar Al-Naem / ODST / Setaraf (5 Hari)',
      makkah: 'Al-Raya Grand / Dallat / Setaraf (5 Hari)',
    },
    rooms: [
      { type: 'Quad', desc: '4 Orang / Kamar', priceLabel: 'Rp 29.500.000', priceNum: 29500000 },
      { type: 'Triple', desc: '3 Orang / Kamar', priceLabel: 'Rp 31.500.000', priceNum: 31500000 },
      { type: 'Double', desc: '2 Orang / Kamar', priceLabel: 'Rp 34.500.000', priceNum: 34500000 },
    ],
    highlights: [
      'Tiket Internasional PP dari Makassar',
      'Fullboard Hotel & Menu Masakan Indonesia',
      'Mutawwif & Asuransi Perjalanan Umrah',
      'Opsi Upgrade Garuda / Landing Madinah',
    ],
    included: [
      'Tiket Pesawat Internasional PP (Base Lion Air 12 Hari)',
      'Visa Umrah Resmi',
      'Hotel Makkah & Madinah Fullboard (Menu Indonesia)',
      'Transportasi Bus AC selama di Arab Saudi',
      'Mutawwif / Pembimbing Ibadah & Asuransi Perjalanan Umrah',
    ],
    excluded: [
      'Pembuatan Paspor & Suntik Vaksinasi',
      'Biaya Muhrim (bila diperlukan)',
      'Transportasi dari daerah asal menuju Bandara Makassar',
    ],
    terms: [
      'Upgrade maskapai Garuda Indonesia: +Rp 1.500.000.',
      'Program 13 Hari: +Rp 1.000.000 – Rp 2.000.000.',
      'Landing langsung Madinah: +Rp 500.000.',
    ],
    documents: ['KTP & Kartu Keluarga', 'Paspor berlaku min. 7 bulan', 'Buku Nikah (Pasutri)', 'Pas Foto 4x6'],
    themeTone: 'bronze',
  },
  {
    id: 'haji-antri',
    slug: 'paket-haji-khusus-antri',
    category: 'Haji Khusus',
    title: 'Haji Khusus Antri',
    subtitle: 'Program Haji Khusus kuota resmi Kemenag RI (estimasi tunggu 5–7 tahun) dengan nomor porsi',
    badge: 'Kuota Resmi PIHK',
    quotaBadge: 'DP Minimal $5.000',
    featured: false,
    currency: 'USD',
    usdRateRef: 15000,
    startingPriceNum: 15500,
    startingPriceLabel: '$15.500',
    idrApproxLabel: '± Rp 232.500.000 (kurs acuan Rp 15.000)',
    dpLabel: 'DP Minimal $5.000',
    dpNumUsd: 5000,
    duration: 'Masa Tunggu 5–7 Tahun',
    airline: 'Saudia Airlines / Setaraf (Ekonomi PP)',
    route: 'CGK / UPG – JED / MED',
    schedules: ['Pendaftaran Porsi Resmi Kemenag RI Sepanjang Tahun'],
    hotels: {
      makkah: '★★★★★ Hotel Anjum / Pullman Zamzam',
      madinah: '★★★★★ Hotel Grand Plaza / Emar Royal',
    },
    rooms: [
      { type: 'Quad', desc: '4 Orang / Kamar', priceLabel: '$15.500', priceNum: 15500 },
      { type: 'Triple', desc: '3 Orang / Kamar', priceLabel: '$16.500', priceNum: 16500 },
      { type: 'Double', desc: '2 Orang / Kamar', priceLabel: '$17.500', priceNum: 17500 },
    ],
    highlights: [
      'Nomor Porsi Resmi Kemenag (PIHK 498/2020)',
      'Hotel Bintang 5 Anjum / Pullman Zamzam',
      'Maktab Arafah & Mina + Handling CGK & Saudia',
      'Perlengkapan Haji Lengkap (Pria / Wanita)',
    ],
    included: [
      'Perlengkapan Haji Eksklusif (Koper, Batik, Kain Ihram/Mukena, Tas Paspor, Buku Manasik)',
      'Handling Bandara CGK & Arab Saudi',
      'Tiket Pesawat Ekonomi PP & Visa Haji Resmi',
      'Hotel Makkah (Anjum/Pullman Zamzam) & Madinah (Grand Plaza/Emar Royal)',
      'Maktab Arafah & Mina serta City Tour Makkah & Madinah',
    ],
    excluded: [
      'Biaya DAM (Haji Tamattu)',
      'Pembuatan Paspor & Suntik Vaksinasi',
      'Pengeluaran Pribadi & Biaya Daerah Asal ke Makassar',
    ],
    terms: [
      'Estimasi masa tunggu 5–7 tahun (mengacu ketentuan & pengumuman resmi Kemenag RI).',
      'Pembayaran DP minimal $5.000 untuk pengurusan nomor porsi resmi.',
    ],
    documents: [
      'Fotokopi KTP & Kartu Keluarga',
      'Pas Foto 4x3 cm (9 lembar)',
      'Fotokopi Buku Nikah (bagi pasutri)',
      'Paspor aktif & Kartu BPJS Kesehatan',
    ],
    themeTone: 'slate',
  },
  {
    id: 'haji-langsung',
    slug: 'paket-haji-khusus-langsung',
    category: 'Haji Khusus',
    title: 'Haji Khusus Langsung Berangkat',
    subtitle: 'Program Haji Non-Quota langsung berangkat di musim haji berjalan tanpa masa tunggu antrean',
    badge: 'Langsung Berangkat',
    quotaBadge: 'Non-Quota · DP $10.000',
    featured: true,
    currency: 'USD',
    usdRateRef: 15000,
    startingPriceNum: 19500,
    startingPriceLabel: '$19.500',
    idrApproxLabel: 'Kurs menyesuaikan (± Rp 292,5 jt – Rp 382,5 jt)',
    dpLabel: 'DP Minimal $10.000',
    dpNumUsd: 10000,
    duration: 'Langsung Berangkat (Musim Haji)',
    airline: 'Saudia Airlines / Setaraf (PP)',
    route: 'CGK – JED / MED',
    schedules: ['Keberangkatan Musim Haji 1446 H / Tahun Berjalan'],
    hotels: {
      makkah: '★★★★★ Hotel Anjum / Pullman Zamzam',
      madinah: '★★★★★ Hotel Grand Plaza / Emar Royal',
    },
    rooms: [
      { type: 'Quad', desc: '4 Orang / Kamar', priceLabel: '$19.500', priceNum: 19500 },
      { type: 'Triple', desc: '3 Orang / Kamar', priceLabel: '$20.500', priceNum: 20500 },
      { type: 'Double', desc: '2 Orang / Kamar', priceLabel: '$21.500', priceNum: 21500 },
    ],
    highlights: [
      'Tanpa Antri — Langsung Berangkat Musim Haji',
      'Hotel Anjum / Pullman Zamzam & Grand Plaza',
      'Handling CGK & Saudia + Maktab Arafah Mina',
      'Bimbingan Intensif & Perlengkapan Lengkap',
      'City Tour Makkah & Madinah',
      'Tiket Pesawat PP & Visa Haji Non-Quota',
      'Izin Resmi PIHK No. 498 Tahun 2020',
    ],
    included: [
      'Visa Haji Langsung Berangkat & Tiket Pesawat PP',
      'Hotel Makkah (Anjum / Pullman Zamzam) & Madinah (Grand Plaza / Emar Royal)',
      'Maktab Arafah Mina & Handling Bandara CGK / Arab Saudi',
      'Perlengkapan Haji Pria / Wanita (Koper, Batik, Ihram/Mukena, Tas Paspor, Buku Manasik)',
      'City Tour Makkah & Madinah bersama Pembimbing Senior',
    ],
    excluded: [
      'Biaya DAM & Pengeluaran Pribadi',
      'Pembuatan Paspor & Suntik Vaksinasi',
      'Biaya transportasi dari daerah asal ke Makassar/Jakarta',
    ],
    terms: [
      'Kuota terbatas sesuai alokasi visa haji non-quota musim berjalan.',
      'DP minimal $10.000 disetorkan ke rekening resmi PT Al-Bayan Permata Ujas.',
    ],
    documents: [
      'Fotokopi KTP & Kartu Keluarga',
      'Pas Foto 4x3 cm (9 lembar)',
      'Fotokopi Buku Nikah (pasutri)',
      'Paspor aktif & BPJS Kesehatan',
    ],
    themeTone: 'obsidian',
  },
  {
    id: 'wisata-religi',
    slug: 'wisata-religi',
    category: 'Wisata Religi',
    title: 'Wisata Religi 3 Negara',
    subtitle: 'Jelajah sejarah & wisata halal Singapura, Malaysia, dan Thailand bersama keluarga',
    badge: 'Best Value 6H5M',
    quotaBadge: 'Cocok Keluarga & Komunitas',
    featured: false,
    currency: 'IDR',
    startingPriceNum: 7900000,
    startingPriceLabel: 'Rp 7.900.000',
    dpLabel: 'Booking Seat Rp 2.500.000',
    dpNumIdr: 2500000,
    duration: '6 Hari 5 Malam',
    airline: 'Pesawat PP Terjadwal',
    route: 'SIN – KUL – HKT/BKK',
    schedules: ['Jadwal Grup Sepanjang Tahun'],
    hotels: {
      madinah: 'Hotel Pilihan Standar Internasional (5 Malam)',
      makkah: 'Rute Singapura · Malaysia · Thailand',
    },
    rooms: [
      { type: 'Quad', desc: 'Paket Standar Sharing', priceLabel: 'Rp 7.900.000', priceNum: 7900000 },
      { type: 'Triple', desc: 'Kamar Triple (Request)', priceLabel: 'Rp 8.400.000', priceNum: 8400000 },
      { type: 'Double', desc: 'Twin / Double Sharing', priceLabel: 'Rp 8.900.000', priceNum: 8900000 },
    ],
    highlights: [
      'Tiket Pesawat PP & Hotel 5 Malam',
      'Transportasi Bus Wisata Selama Tour',
      'Destinasi Ikonik 3 Negara Asia Tenggara',
      'Sudah Termasuk Tipping Guide',
    ],
    included: [
      'Tiket Pesawat PP',
      'Akomodasi Hotel selama 5 Malam',
      'Transportasi Wisata & Tiket Masuk Destinasi',
      'Tipping Tour Leader / Guide',
    ],
    excluded: ['Pengeluaran Pribadi (Laundry, Belanja Pribadi, Optional Tour)'],
    terms: ['Paspor aktif minimal 7 bulan sebelum keberangkatan.', 'Tersedia penjadwalan grup komunitas / keluarga.'],
    documents: ['Paspor aktif min. 7 bulan', 'Fotokopi KTP'],
    themeTone: 'emerald',
  },
];

export const QUOTE_TESTIMONIALS = [
  {
    id: 'prof-nelson',
    name: 'Prof. Nelson Pomalingo',
    role: 'Bupati Gorontalo · Jamaah UJAS TOUR',
    origin: 'Gorontalo',
    quote:
      'Di Ujas Tour kita beribadah dibimbing, alhamdulillah dengan baik di Madinah dan Makkah.',
  },
  {
    id: 'nanang',
    name: 'Bapak Nanang',
    role: 'Jamaah Umroh UJAS TOUR',
    origin: 'Makassar',
    quote: 'Saya dapat fasilitas lebih di Ujas Tour, insya Allah kualitas terbaik.',
  },
  {
    id: 'siti-darmawati',
    name: 'Ibu Siti Darmawati',
    role: 'Jamaah Umroh UJAS TOUR',
    origin: 'Kab. Gowa, Sulsel',
    quote:
      'Ujas Tour tawwa bagus bukan kaleng-kaleng. Jamaah bisa bahagia, saya menikmati langsung.',
  },
  {
    id: 'hj-rahmawati',
    name: 'Hj. Rahmawati Salam',
    role: 'Ketua BKMT Bone · Jamaah UJAS TOUR',
    origin: 'Kab. Bone',
    quote: 'Nyata di Ujas Tour, semua bisa bahagia.',
  },
];

export const VIDEO_TESTIMONIALS = [
  {
    id: 'vid-1',
    title: 'Testimoni Arifin — Jamaah Ujas Tour Grup 158',
    duration: '1:20',
    region: 'Makassar',
    youtubeSearchUrl: 'https://www.youtube.com/results?search_query=Testimoni+Arifin+Jamaah+Ujas+Tour+Grup+158',
  },
  {
    id: 'vid-2',
    title: 'Testimoni Ujas Tour Oleh Nanang',
    duration: '1:24',
    region: 'Sulawesi Selatan',
    youtubeSearchUrl: 'https://www.youtube.com/results?search_query=Testimoni+Ujas+Tour+Oleh+Nanang',
  },
  {
    id: 'vid-3',
    title: 'Testimoni Rombongan Jamaah Gorontalo',
    duration: '1:31',
    region: 'Gorontalo',
    youtubeSearchUrl: 'https://www.youtube.com/results?search_query=Testimoni+Ujas+Tour+Gorontalo',
  },
  {
    id: 'vid-4',
    title: 'Testimoni Jamaah Asal Poso',
    duration: '1:15',
    region: 'Poso',
    youtubeSearchUrl: 'https://www.youtube.com/results?search_query=Testimoni+Jamaah+Ujas+Tour+Poso',
  },
  {
    id: 'vid-5',
    title: 'Testimoni Irma — Jamaah Grup 158',
    duration: '3:31',
    region: 'Makassar',
    youtubeSearchUrl: 'https://www.youtube.com/results?search_query=Testimoni+Irma+Ujas+Tour+Grup+158',
  },
  {
    id: 'vid-6',
    title: 'Testimoni Jamaah Dari Kolaka',
    duration: '1:32',
    region: 'Kolaka',
    youtubeSearchUrl: 'https://www.youtube.com/results?search_query=Testimoni+Ujas+Tour+Kolaka',
  },
];

export const INITIAL_METRICS = {
  totalJamaah: 1000,
  totalGroups: 183,
  yearLicensed: 2020,
  amanahPercent: 100,
};

export const INITIAL_ARTICLES = [
  {
    id: 'art-1',
    title: 'Panduan Lengkap Persiapan Fisik & Mental Jamaah Sebelum Manasik Umrah',
    category: 'Panduan Manasik',
    author: 'Dr. H. Usman Jasad, S.Ag., M.Pd',
    readTime: '4 Menit Baca',
    date: '05 Desember 2026',
    coverImage: photoManasikSeminar,
    summary:
      'Persiapan ibadah Umrah bukan hanya soal koper dan paspor, melainkan menata niat, latihan berjalan untuk thawaf & sai, serta menjaga stamina sejak di tanah air.',
    content:
      'Ibadah Umrah adalah perjalanan ruhani sekaligus aktivitas fisik yang memerlukan kebugaran prima. Pembimbing UJAS TOUR selalu menyarankan calon jamaah mulai membiasakan jalan kaki ringan 20–30 menit setiap pagi sejak sebulan sebelum keberangkatan.\n\nSelain kesiapan fisik, jamaah perlu memahami rukun dan wajib umrah agar setiap langkah di Masjidil Haram dan Masjid Nabawi dijalani dengan penuh kekhusyukan sesuai motto NYATA: Nyaman, Hikmat, dan Amanah.',
  },
  {
    id: 'art-2',
    title: 'Perbedaan Haji Khusus Antri Resmi Kemenag vs Haji Khusus Langsung Berangkat',
    category: 'Edukasi Haji & Umrah',
    author: 'Tim Layanan Haji UJAS TOUR',
    readTime: '5 Menit Baca',
    date: '28 November 2026',
    coverImage: photoManasikPodium,
    summary:
      'Memahami skema nomor porsi PIHK dengan masa tunggu 5–7 tahun dibandingkan program Non-Quota langsung berangkat di musim haji berjalan.',
    content:
      'Banyak calon jamaah bertanya mengenai perbedaan antara Haji Khusus Antri ($15.500, DP minimal $5.000) dan Haji Khusus Langsung Berangkat ($19.500, DP minimal $10.000). Kedua program ini sama-sama dilayani oleh PT Al-Bayan Permata Ujas dengan fasilitas hotel bintang 5 Anjum/Pullman Zamzam di Makkah serta Grand Plaza/Emar Royal di Madinah.\n\nPerbedaan utamanya terletak pada jalur kuota: Haji Khusus Antri mendapatkan nomor porsi resmi Kemenag RI dengan estimasi tunggu 5–7 tahun, sedangkan Langsung Berangkat menggunakan alokasi visa haji non-quota untuk keberangkatan musim berjalan.',
  },
  {
    id: 'art-3',
    title: 'Keutamaan Shalat Arbain dan Ziarah Kota Thaif dalam Rangkaian Umrah Bahagia',
    category: 'Kisah Hikmah',
    author: 'Harisal Habil, S.Pd.I',
    readTime: '3 Menit Baca',
    date: '14 November 2026',
    coverImage: photoNabawiUmbrellas,
    summary:
      'Mengenal sejarah perjuangan dakwah Rasulullah SAW di Kota Thaif serta kesejukan udara pegunungan yang menjadi destinasi spesial jamaah UJAS TOUR.',
    content:
      'Dalam program Umrah Bahagia Plus Thaif, jamaah tidak hanya beribadah di Makkah dan Madinah, tetapi juga diajak menapaki jejak sejarah Islam di Kota Thaif. Kota berhawa sejuk di dataran tinggi ini menjadi saksi keteguhan dakwah Nabi Muhammad SAW.\n\nDengan penerbangan langsung Garuda Indonesia dari Makassar menuju Jeddah, jamaah dapat menjaga energi sehingga ziarah berjalan nyaman dan penuh makna.',
  },
];

export const INITIAL_GROUP_DOCS = [
  {
    id: 'grp-202',
    groupCode: 'Umroh Akbar · 08 Nov 2026',
    departureDate: '08 November 2026',
    jamaahCount: 201,
    programName: 'Paket Umrah Bahagia',
    route: 'UPG – JED (Makassar Langsung)',
    description:
      'Pelepasan khidmat jamaah Umroh Akbar UJAS TOUR dari terminal keberangkatan menuju Tanah Suci dengan momen doa bersama di depan Ka’bah.',
    photos: [
      { id: 'p-202-1', url: photoBandaraNov2026, caption: 'Rombongan di Terminal Keberangkatan' },
      { id: 'p-202-2', url: photoKaabaNight, caption: 'Doa Bersama di Masjidil Haram' },
    ],
    videos: [
      {
        id: 'v-201',
        title: 'Suasana Doa Bersama & Pelepasan Jamaah Umroh Akbar',
        url: 'https://www.youtube.com/results?search_query=Ujas+Tour+201+Jamaah+Umroh+Akbar',
        isLocalFile: false,
      },
    ],
  },
  {
    id: 'grp-198',
    groupCode: 'Grup 198 · 22–23 Juli 2026',
    departureDate: '22–23 Juli 2026',
    jamaahCount: 47,
    programName: 'Umrah Bahagia Plus Thaif',
    route: 'UPG – JED | MED – UPG',
    description:
      'Dokumentasi rombongan Grup 198 bersama koper resmi UJAS TOUR di bandara hingga ibadah nyaman di pelataran payung Masjid Nabawi.',
    photos: [
      { id: 'p-198-1', url: photoBandaraGrup198, caption: 'Rombongan Grup 198 di Bandara' },
      { id: 'p-198-2', url: photoNabawiUmbrellas, caption: 'Pelataran Payung Masjid Nabawi' },
    ],
    videos: [
      {
        id: 'v-183',
        title: 'Dokumentasi Manasik & Keberangkatan Grup UJAS TOUR',
        url: 'https://www.youtube.com/results?search_query=Manasik+Umrah+Ujas+Tour+Grup+183',
        isLocalFile: false,
      },
    ],
  },
  {
    id: 'grp-184',
    groupCode: 'Grup 184 · Ziarah Quba',
    departureDate: '14 Agustus 2025',
    jamaahCount: 45,
    programName: 'Paket Umrah Bahagia (13 Hari)',
    route: 'UPG – JED Direct',
    description:
      'Rombongan Grup 184 mengikuti pembekalan manasik hingga ziarah penuh kebahagiaan di Masjid Quba dan Tanah Suci.',
    photos: [
      { id: 'p-184-1', url: photoQubaGrup184, caption: 'Foto Bersama di Masjid Quba' },
      { id: 'p-184-2', url: photoManasikPodium, caption: 'Manasik Umrah Akbar UJAS TOUR' },
    ],
    videos: [],
  },
];

export const NEWS_ARTICLES = [
  {
    id: 'news-1',
    date: '08 November 2026',
    location: 'Makassar',
    category: 'Keberangkatan Akbar',
    coverImage: photoBandaraNov2026,
    title: '201 Jamaah Umroh Akbar Ujas Tour Berangkat ke Tanah Suci, Suasana Bandara Penuh Doa dan Berkah',
    excerpt:
      'Sebanyak 201 jamaah dilepas secara khidmat dari Bandara Sultan Hasanuddin Makassar menuju Tanah Suci dengan bimbingan lengkap tim UJAS TOUR.',
  },
  {
    id: 'news-2',
    date: 'November 2025',
    location: 'Dalton Hotel Makassar',
    category: 'Manasik Ibadah',
    coverImage: photoManasikPodium,
    title: 'Manasik Umrah Akbar Ujas Tour: Semangat Baru dan Berkah Melimpah di Dalton Hotel Makassar',
    excerpt:
      'Pembekalan tata cara ibadah, simulasi thawaf & sai, serta pengenalan teknis perjalanan agar seluruh jamaah siap secara lahir dan batin.',
  },
  {
    id: 'news-3',
    date: '22–23 Juli 2026',
    location: 'Makassar · Gowa',
    category: 'Grup 198',
    coverImage: photoBandaraGrup198,
    title: 'Ujas Tour Memberangkatkan Jamaah Umroh Grup 198 ke Tanah Suci dengan Layanan NYATA',
    excerpt:
      'Rombongan Grup 198 bertolak menuju Madinah dan Makkah bersama pembimbing berpengalaman dan fasilitas hotel strategis.',
  },
  {
    id: 'news-4',
    date: '2025',
    location: 'Dalton Hotel Makassar',
    category: 'Manasik & Pembekalan',
    coverImage: photoManasikSeminar,
    title: 'Manasik Umrah Ujas Tour Grup 183: Semangat Pelayanan Amanah Sepeninggalan Sang Pendiri',
    excerpt:
      'Sebanyak 47 jamaah mengikuti manasik penuh haru dan tekad melanjutkan warisan pelayanan amanah bagi tamu-tamu Allah.',
  },
  {
    id: 'news-5',
    date: '14 Agustus 2025',
    location: 'Masjid Quba · Madinah',
    category: 'Grup 184',
    coverImage: photoQubaGrup184,
    title: 'Jamaah Ujas Tour Grup 184 Menjalani Ziarah Masjid Quba & Ibadah di Madinah',
    excerpt:
      'Penerbangan langsung tanpa transit melelahkan memudahkan jamaah keluarga dan lansia menjaga stamina sejak tiba di Tanah Suci.',
  },
  {
    id: 'news-6',
    date: '18 Agustus 2024',
    location: 'Masjidil Haram · Makkah',
    category: 'Dokumentasi Makkah',
    coverImage: photoKaabaNight,
    title: 'Doa Bersama Jamaah Ujas Tour di Pelataran Ka’bah: Senang Bersyukur, Susah Bersabar',
    excerpt:
      'Catatan kebersamaan jamaah menghayati nilai kesabaran dan rasa syukur sepanjang rangkaian ibadah di Madinah dan Makkah.',
  },
];

export const FAQ_COLUMNS = [
  [
    {
      q: 'Apakah UJAS TOUR memiliki izin resmi Kementerian Agama RI?',
      a: 'Ya. PT Al-Bayan Permata Ujas (UJAS TOUR) berizin resmi Penyelenggara Perjalanan Ibadah Umrah (PPIU) No. 073 Tahun 2020 dan Penyelenggara Ibadah Haji Khusus (PIHK) No. 498 Tahun 2020, serta terintegrasi dengan SISKOPATUH Kemenag RI.',
    },
    {
      q: 'Apa perbedaan Haji Khusus Antri dan Haji Khusus Langsung Berangkat?',
      a: 'Haji Khusus Antri menggunakan kuota resmi pemerintah dengan nomor porsi (estimasi tunggu 5–7 tahun, mulai $15.500, DP minimal $5.000). Sedangkan Haji Khusus Langsung Berangkat adalah program non-quota langsung berangkat di musim haji berjalan tanpa antrean tahunan (mulai $19.500, DP minimal $10.000).',
    },
    {
      q: 'Apa saja dokumen persyaratan untuk mendaftar Umrah atau Haji Khusus?',
      a: 'Persyaratan meliputi fotokopi KTP, fotokopi KK, paspor aktif minimal 7 bulan, pas foto ukuran 4x3 cm (9 lembar untuk Haji Khusus), fotokopi buku nikah bagi pasangan suami istri, serta kartu BPJS Kesehatan.',
    },
  ],
  [
    {
      q: 'Bagaimana keamanan pembayaran biaya paket di UJAS TOUR?',
      a: 'Seluruh transaksi pembayaran resmi hanya ditujukan ke rekening perusahaan atas nama PT Al-Bayan Permata Ujas (Bank Mandiri, Bank BRI, atau Bank Syariah Indonesia / BSI) dan dikonfirmasi langsung melalui admin resmi 0811-444720.',
    },
    {
      q: 'Apakah sudah termasuk perlengkapan, manasik, dan pembimbing dari Makassar?',
      a: 'Ya. Setiap jamaah mendapatkan bimbingan manasik sebelum berangkat (seperti di Hotel Dalton Makassar), pendampingan Tour Leader / Mutawwif berpengalaman, serta paket perlengkapan ibadah (koper, batik seragam, kain ihram/mukena, tas paspor, dan buku manasik).',
    },
    {
      q: 'Bisakah mendaftar untuk jamaah lansia atau rombongan dari luar Makassar?',
      a: 'Tentu. UJAS TOUR melayani jamaah dari seluruh Indonesia Timur (Bone, Gowa, Gorontalo, Poso, Kolaka, dan daerah lainnya) dengan penerbangan langsung Makassar–Jeddah/Madinah yang ramah untuk jamaah lanjut usia.',
    },
  ],
];

export const BRANCHES = [
  {
    id: 'makassar',
    region: 'Makassar',
    province: 'Sulawesi Selatan',
    zone: 'Sulawesi Selatan',
    isHQ: true,
    members: [
      { name: 'Dr. Ilham Hamid DM, S.Ag, M.Ag., MPd', role: 'Kepala Cabang', phone: '081342174121' },
      { name: 'Andi Husniawati, SE., MM', role: 'Wakil Kepala Cabang', phone: '082310109993' },
      { name: 'St. Chadijah', role: 'Perwakilan Makassar', phone: '082190163921' },
      { name: 'Andi Laila Syahidan', role: 'Perwakilan Makassar', phone: '085298394656' },
      { name: 'Dr. Syamsuddin AB', role: 'Perwakilan Makassar', phone: '081354866185' },
      { name: 'Hj. Rahma Rara', role: 'Perwakilan Makassar', phone: '08124216698' },
      { name: 'Darmawati, S.Ag.', role: 'Perwakilan Makassar', phone: '085342502460' },
      { name: 'Tauhid, S.Ag.', role: 'Perwakilan Makassar', phone: null },
      { name: 'Neni Suwila', role: 'Perwakilan Makassar', phone: '085299951951' },
      { name: 'Hj. Rosanty Achmad', role: 'Perwakilan Makassar', phone: '085343909579' },
      { name: 'Siti Suryati Wahyuni', role: 'Perwakilan Makassar', phone: null },
      { name: 'Dr. Andi Agussalim AJ, M.Hum.', role: 'Perwakilan Makassar', phone: '08114151337' },
      { name: 'Nur Muhrianti Hasan, S.Pd., M.Pd', role: 'Perwakilan Makassar', phone: '085242414428' },
      { name: 'Aswar Nurdin, SE', role: 'Perwakilan Makassar', phone: '082349490239' },
      { name: 'Prof. Dr. H. Mahmuddin, M.Ag', role: 'Perwakilan Makassar', phone: '08124247798' },
    ],
  },
  {
    id: 'gowa',
    region: 'Gowa',
    province: 'Sulawesi Selatan',
    zone: 'Sulawesi Selatan',
    members: [
      { name: 'Misbahuddin, S.Pd', role: 'Kepala Cabang', phone: null },
      { name: 'Hj. Wahida Rani', role: 'Wakil Kepala Cabang', phone: null },
      { name: 'H. Mustakim Machmud', role: 'Perwakilan Gowa', phone: null },
      { name: 'H.M. Arsyad Gassing', role: 'Perwakilan Gowa', phone: null },
      { name: 'Hj. Hasbawati, S.Ag., M.Pd', role: 'Perwakilan Gowa', phone: null },
      { name: 'H. Rahman, S.Kep', role: 'Perwakilan Gowa', phone: null },
      { name: 'H.M. Syarifuddin, M', role: 'Perwakilan Malino', phone: null },
    ],
  },
  {
    id: 'takalar',
    region: 'Takalar',
    province: 'Sulawesi Selatan',
    zone: 'Sulawesi Selatan',
    members: [
      { name: 'Rormina', role: 'Kepala Cabang', phone: null },
      { name: 'Hj. Nurhaedah', role: 'Wakil Kepala Cabang', phone: null },
      { name: 'H. Amirullah Jalil, S.Ag., M.Si.', role: 'Pembimbing Ibadah', phone: null },
      { name: 'Hasmawati', role: 'Perwakilan Takalar', phone: null },
    ],
  },
  {
    id: 'bulukumba',
    region: 'Bulukumba',
    province: 'Sulawesi Selatan',
    zone: 'Sulawesi Selatan',
    members: [
      { name: 'Ir. H. Saleh Rais, MT', role: 'Wakil Kepala Cabang', phone: null },
      { name: 'Hj. Sri Zarsani, S.Ag., M.Pd', role: 'Perwakilan Bulukumba', phone: null },
      { name: 'Edi Bahtiar Syam', role: 'Perwakilan Bulukumba', phone: null },
      { name: 'Drs. Mardianto, MM.', role: 'Perwakilan Bulukumba', phone: null },
      { name: 'Andi Bungarosi, S.Ag', role: 'Perwakilan Bulukumba', phone: null },
      { name: 'Evi Nas', role: 'Perwakilan Bulukumba', phone: null },
      { name: 'Kamaluddin Tajibu', role: 'Perwakilan Bulukumba', phone: null },
    ],
  },
  {
    id: 'sinjai',
    region: 'Sinjai',
    province: 'Sulawesi Selatan',
    zone: 'Sulawesi Selatan',
    members: [
      { name: 'Sulaeha', role: 'Kepala Cabang', phone: null },
      { name: 'Abdul Salam, S.Kom.I', role: 'Perwakilan Sinjai', phone: null },
    ],
  },
  {
    id: 'maros',
    region: 'Maros',
    province: 'Sulawesi Selatan',
    zone: 'Sulawesi Selatan',
    members: [
      { name: 'Muhammad Arifin, S.Pd., M.Si', role: 'Kepala Cabang', phone: null },
      { name: 'Ramlah Idrus, S.Pd', role: 'Perwakilan Maros', phone: null },
    ],
  },
  {
    id: 'bone',
    region: 'Bone',
    province: 'Sulawesi Selatan',
    zone: 'Sulawesi Selatan',
    members: [
      { name: 'Arifin M. Nur', role: 'Kepala Cabang', phone: null },
      { name: 'Anisuriyani', role: 'Perwakilan Bone', phone: null },
    ],
  },
  {
    id: 'pinrang',
    region: 'Pinrang',
    province: 'Sulawesi Selatan',
    zone: 'Sulawesi Selatan',
    members: [
      { name: 'Nur Alam, S.Ag., M.Pd', role: 'Kepala Cabang', phone: null },
      { name: 'Drs. Abdul Hafid', role: 'Perwakilan Pinrang', phone: null },
    ],
  },
  {
    id: 'enrekang',
    region: 'Enrekang',
    province: 'Sulawesi Selatan',
    zone: 'Sulawesi Selatan',
    members: [{ name: 'Drs. Dian Baco, MM', role: 'Perwakilan Enrekang', phone: null }],
  },
  {
    id: 'sidrap',
    region: 'Sidrap',
    province: 'Sulawesi Selatan',
    zone: 'Sulawesi Selatan',
    members: [{ name: 'Sahidah', role: 'Perwakilan Sidrap', phone: null }],
  },
  {
    id: 'gorontalo',
    region: 'Gorontalo',
    province: 'Gorontalo',
    zone: 'Sulawesi Lainnya',
    members: [
      { name: 'H. A. Rahman Adam, SE', role: 'Kepala Cabang', phone: null },
      { name: 'Aisya Rinny Mahmud', role: 'Perwakilan Gorontalo', phone: null },
    ],
  },
  {
    id: 'boalemo',
    region: 'Boalemo',
    province: 'Gorontalo',
    zone: 'Sulawesi Lainnya',
    members: [
      { name: 'Lisna Kiki', role: 'Kepala Cabang', phone: null },
      { name: 'Farman Pakaya', role: 'Wakil Kepala Cabang', phone: null },
    ],
  },
  {
    id: 'poso',
    region: 'Poso',
    province: 'Sulawesi Tengah',
    zone: 'Sulawesi Lainnya',
    members: [{ name: 'Hj. Hartini', role: 'Perwakilan Poso Sulteng', phone: null }],
  },
  {
    id: 'bitung',
    region: 'Kota Bitung',
    province: 'Sulawesi Utara',
    zone: 'Sulawesi Lainnya',
    members: [{ name: 'H. Basmi Said, SE., M.Si', role: 'Perwakilan Kota Bitung', phone: null }],
  },
  {
    id: 'manado',
    region: 'Manado',
    province: 'Sulawesi Utara',
    zone: 'Sulawesi Lainnya',
    members: [{ name: 'Hj. Asra Samueli', role: 'Perwakilan Manado', phone: null }],
  },
  {
    id: 'mamuju',
    region: 'Mamuju',
    province: 'Sulawesi Barat',
    zone: 'Sulawesi Lainnya',
    members: [
      { name: 'H. Afandi Abidin', role: 'Kepala Cabang', phone: null },
      { name: 'Hj. Rezky N', role: 'Perwakilan Mamuju', phone: null },
    ],
  },
  {
    id: 'baubau',
    region: 'Bau-Bau',
    province: 'Sulawesi Tenggara',
    zone: 'Sulawesi Lainnya',
    members: [
      { name: 'Waode Jumaida Hadana, SP', role: 'Kepala Cabang', phone: null },
      { name: 'Lalu Suharja Hambali, S.PdI., M.Pd', role: 'Perwakilan Bau-Bau', phone: null },
    ],
  },
  {
    id: 'manokwari',
    region: 'Manokwari',
    province: 'Papua Barat',
    zone: 'Indonesia Timur',
    members: [
      { name: 'H. Nasrullah Pali', role: 'Kepala Cabang', phone: null },
      { name: 'Hj. Mulyati', role: 'Wakil Kepala Cabang', phone: null },
      { name: 'Jusmiati', role: 'Perwakilan Manokwari', phone: null },
    ],
  },
];
