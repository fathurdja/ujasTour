import { useState } from 'react';
import {
  ShieldCheck,
  Search,
  CheckCircle2,
  Play,
  ArrowRight,
  Plane,
  Building2,
  MessageCircle,
  MapPin,
  Landmark,
  Phone,
  Users,
  Sparkles,
  ChevronDown,
  Calendar,
  Menu,
  X,
} from 'lucide-react';
import {
  BRAND,
  ACCREDITATIONS,
  LEADERSHIP,
  QUOTE_TESTIMONIALS,
  FAQ_COLUMNS,
  BANK_ACCOUNTS,
  SITE_PHOTOS,
  buildWhatsAppUrl,
} from '../data/ujastourData';
import { useUjasContent } from '../context/UjasContentContext';
import { BrandLogo } from '../components/shared/BrandMark';
import { Reveal } from '../components/shared/Reveal';
import { RegistrationForm } from '../components/shared/RegistrationForm';
import { PhotoGalleryStrip } from '../components/shared/PhotoGalleryStrip';
import ProfileStructureSlide from '../components/shared/ProfileStructureSlide';
import BranchesNetworkSlide from '../components/shared/BranchesNetworkSlide';
import sampulUjasImg from '../../assets/sampul-ujas-tour.png';

const CATEGORIES = ['Semua', 'Umrah', 'Haji Khusus', 'Wisata Religi'];

const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Konsultasi & Pemilihan Paket',
    desc: 'Pilih program Umrah, Haji Khusus Antri/Langsung, atau Wisata Religi dengan rincian kamar transparan.',
  },
  {
    step: '02',
    title: 'Verifikasi Dokumen & DP Resmi',
    desc: 'Setoran aman langsung ke rekening PT Al-Bayan Permata Ujas (Mandiri, BRI, atau BSI).',
  },
  {
    step: '03',
    title: 'Manasik & Perlengkapan Lengkap',
    desc: 'Pembekalan ibadah di Makassar (Dalton Hotel) beserta koper, seragam batik, ihram/mukena, dan buku manasik.',
  },
  {
    step: '04',
    title: 'Keberangkatan & Bimbingan NYATA',
    desc: 'Penerbangan nyaman menuju Tanah Suci didampingi Mutawwif & Tour Leader bersertifikasi hingga kembali.',
  },
];

export function IvorySanctuaryView({
  onOpenPackage,
  onOpenBrochure,
  onOpenVideo,
  selectedFormPackage,
  onSelectFormPackage,
  onOpenPortal,
}) {
  const { packages, metrics, news, videoTestimonials } = useUjasContent();
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRoom, setSelectedRoom] = useState('Quad');
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredPackages = packages.filter((pkg) => {
    const matchCat = activeCategory === 'Semua' || pkg.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      pkg.title.toLowerCase().includes(q) ||
      pkg.subtitle.toLowerCase().includes(q) ||
      pkg.airline.toLowerCase().includes(q) ||
      pkg.hotels.makkah.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  const pkgPhotoFallbacks = [
    SITE_PHOTOS.nabawiUmbrellas,
    SITE_PHOTOS.kaabaNight,
    SITE_PHOTOS.bandaraNov2026,
    SITE_PHOTOS.qubaGrup184,
    SITE_PHOTOS.bandaraGrup198,
  ];

  const flatFaq = [...FAQ_COLUMNS[0], ...FAQ_COLUMNS[1]];

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#261B0D]">
      {/* Warm Espresso Header */}
      <header className="sticky top-[44px] z-30 border-b border-[#C58F07]/25 bg-[#1C1409]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-4 sm:h-20 sm:px-6">
          <a href="#ivory-top" onClick={(e) => { e.preventDefault(); scrollTo('ivory-top'); }}>
            <BrandLogo />
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigasi">
            {[
              ['Katalog', 'ivory-katalog'],
              ['Perbandingan', 'ivory-compare'],
              ['Struktur & Visi', 'ivory-struktur'],
              ['Cabang & Maps', 'ivory-cabang'],
              ['Pendaftaran', 'ivory-daftar'],
            ].map(([label, target]) => (
              <button
                key={target}
                type="button"
                onClick={() => scrollTo(target)}
                className="text-sm font-semibold text-[#EADBC0] transition hover:text-[#F9B405]"
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 rounded-full bg-[#F9B405] px-5 py-2.5 text-sm font-extrabold text-[#1C1409] transition hover:bg-[#9C6F00] hover:text-white sm:inline-flex"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Konsultasi Gratis</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigasi"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F9B405]/40 bg-[#261B0D] text-[#F9B405] lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-[#C58F07]/30 bg-[#1C1409] px-4 py-4 shadow-lg lg:hidden">
            <div className="mx-auto grid max-w-6xl gap-1.5 sm:grid-cols-2">
              {[
                ['Katalog Paket', 'ivory-katalog'],
                ['Tabel Perbandingan', 'ivory-compare'],
                ['Alur Ibadah', 'ivory-alur'],
                ['Struktur & Visi Misi', 'ivory-struktur'],
                ['Cabang & Maps Kantor', 'ivory-cabang'],
                ['Pendaftaran', 'ivory-daftar'],
              ].map(([label, target]) => (
                <button
                  key={target}
                  type="button"
                  onClick={() => scrollTo(target)}
                  className="rounded-xl px-4 py-2.5 text-left text-sm font-bold text-[#FFF8E8] hover:bg-[#2E210C] hover:text-[#F9B405]"
                >
                  {label}
                </button>
              ))}
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F9B405] px-4 py-2.5 text-sm font-extrabold text-[#1C1409] sm:col-span-2"
              >
                <MessageCircle className="h-4 w-4" />
                Konsultasi Gratis via WhatsApp
              </a>
            </div>
          </div>
        )}
      </header>

      {/* SLIDE 1 (IMPERIAL GOLD HERO): Masjid Nabawi Real Photo */}
      <section
        id="ivory-top"
        className="border-b border-[#F9B405]/25 bg-gradient-to-br from-[#8E6400] via-[#7A5500] to-[#4F3700] pb-16 pt-10 lg:pt-14"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal direction="up">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F9B405]/50 bg-[#1C1409]/65 px-4 py-1.5 text-xs font-bold text-[#F9B405]">
                <ShieldCheck className="h-4 w-4" />
                Izin Resmi Kemenhaj RI · {BRAND.ppiuShort} &amp; {BRAND.pihkShort}
              </div>

              <h1 className="mt-5 text-[28px] font-extrabold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl">
                Ibadah Tenang untuk Keluarga &amp; Orang Tua Tercinta.
              </h1>

              <p className="mt-5 max-w-xl text-[17px] leading-[1.7] text-[#FFF3D6]/90">
                Dirancang dengan kejelasan jadwal, huruf nyaman dibaca, serta bimbingan{' '}
                <strong className="text-[#F9B405]">{BRAND.motto}</strong> oleh tim{' '}
                <strong className="text-white">{BRAND.legalName}</strong> Makassar.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollTo('ivory-katalog')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1C1409] px-7 py-3.5 text-base font-bold text-[#F9B405] shadow-lg transition hover:bg-white hover:text-[#1C1409]"
                >
                  Lihat Paket Tersedia
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenVideo(videoTestimonials[0]?.id)}
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#FFF3D6]/40 bg-[#1C1409]/45 px-6 py-3.5 text-base font-bold text-white transition hover:border-[#F9B405] hover:bg-[#1C1409]"
                >
                  <Play className="h-4 w-4 fill-[#F9B405] text-[#F9B405]" />
                  Video Jamaah
                </button>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal direction="left" delay={120}>
              <div className="rounded-[32px] border border-[#F9B405]/45 bg-[#1C1409] p-3.5 shadow-2xl">
                <div className="relative h-64 w-full overflow-hidden rounded-[22px] sm:h-72">
                  <img
                    src={SITE_PHOTOS.nabawiUmbrellas}
                    alt="Jamaah UJAS TOUR di bawah Payung Masjid Nabawi Madinah"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C1409]/70 via-transparent to-transparent" />
                </div>
                <div className="mt-3 grid grid-cols-3 divide-x divide-[#C58F07]/25 text-center">
                  <div className="px-2 py-2">
                    <div className="text-xl font-extrabold text-[#F9B405]">
                      {metrics.totalJamaah.toLocaleString('id-ID')}+
                    </div>
                    <div className="text-xs font-medium text-[#DFCFAF]">Jamaah</div>
                  </div>
                  <div className="px-2 py-2">
                    <div className="text-xl font-extrabold text-[#F9B405]">
                      {metrics.totalGroups}+
                    </div>
                    <div className="text-xs font-medium text-[#DFCFAF]">Grup</div>
                  </div>
                  <div className="px-2 py-2">
                    <div className="text-xl font-extrabold text-[#F9B405]">
                      {metrics.yearLicensed}
                    </div>
                    <div className="text-xs font-medium text-[#DFCFAF]">Resmi RI</div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Accreditation Trust Strip */}
        <div className="mx-auto mt-12 max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#F9B405]/30 bg-white px-6 py-4 shadow-md">
            <span className="text-xs font-bold uppercase tracking-widest text-[#9C6F00]">
              Terakreditasi &amp; Diawasi:
            </span>
            <div className="flex flex-wrap items-center gap-3">
              {ACCREDITATIONS.map((acc) => (
                <div
                  key={acc.code}
                  className="flex items-center gap-2 rounded-xl border border-[#E8DEC9] bg-[#FAF7F0] px-3 py-1.5"
                >
                  {acc.logo && (
                    <img src={acc.logo} alt={acc.title} className="h-5 w-auto object-contain" />
                  )}
                  <span className="text-xs font-bold text-[#1C1409]">{acc.code}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 2 (SLIDE PUTIH): Katalog Paket dengan Foto Asli */}
      <section id="ivory-katalog" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#9C6F00]">
                Katalog Terstruktur
              </div>
              <h2 className="mt-1.5 text-3xl font-extrabold text-[#1C1409] sm:text-4xl">
                Pilih Program Ibadah Sesuai Kebutuhan
              </h2>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9C6F00]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari paket, hotel, maskapai..."
                className="w-full rounded-full border border-[#E2D6BE] bg-[#FAF7F0] py-2.5 pl-11 pr-4 text-sm text-[#1C1409] placeholder:text-[#5C4E3C]/65 focus:border-[#9C6F00] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-5 py-2 text-sm font-bold transition ${
                    active
                      ? 'bg-[#1C1409] text-[#F9B405]'
                      : 'border border-[#E2D6BE] bg-[#FAF7F0] text-[#5C4E3C] hover:border-[#9C6F00] hover:text-[#1C1409]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPackages.map((pkg, idx) => {
              const cardPhoto = pkg.brochureImage || pkgPhotoFallbacks[idx % pkgPhotoFallbacks.length];
              return (
                <article
                  key={pkg.id}
                  className="flex flex-col rounded-3xl border border-[#E8DEC9] bg-[#FAF7F0] p-5 shadow-sm transition hover:border-[#9C6F00] hover:shadow-lg"
                >
                  <div className="relative overflow-hidden rounded-2xl border border-[#E8DEC9]">
                    <img
                      src={cardPhoto}
                      alt={pkg.title}
                      className="h-44 w-full object-cover"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-[#F9B405] px-3 py-1 text-xs font-extrabold text-[#1C1409]">
                      {pkg.category}
                    </span>
                    {pkg.brochureImage && (
                      <button
                        type="button"
                        onClick={() => onOpenBrochure && onOpenBrochure(pkg)}
                        className="absolute bottom-2.5 right-2.5 rounded-full bg-[#1C1409]/90 px-3 py-1 text-[11px] font-bold text-[#F9B405]"
                      >
                        Lihat Brosur Resmi
                      </button>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between text-xs font-semibold text-[#9C6F00]">
                    <span>{pkg.badge}</span>
                    <span>{pkg.quotaBadge}</span>
                  </div>

                  <h3 className="mt-2 text-2xl font-extrabold text-[#1C1409]">{pkg.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-[#5C4E3C]">{pkg.subtitle}</p>

                  <div className="mt-5 space-y-2.5 rounded-2xl bg-white p-4 text-sm text-[#5C4E3C]">
                    <div className="flex items-center gap-2">
                      <Plane className="h-4 w-4 shrink-0 text-[#9C6F00]" />
                      <span className="font-semibold text-[#1C1409]">{pkg.airline}</span>
                      <span>({pkg.route})</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9C6F00]" />
                      <span>{pkg.hotels.makkah}</span>
                    </div>
                  </div>

                  <ul className="mt-5 flex-1 space-y-2">
                    {pkg.highlights.slice(0, 4).map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-[#4A3B28]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9C6F00]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 border-t border-[#E2D6BE] pt-5">
                    <div className="flex items-end justify-between gap-3">
                      <div>
                        <div className="text-xs font-bold uppercase text-[#9C6F00]">Mulai dari</div>
                        <div className="text-2xl font-extrabold text-[#1C1409]">
                          {pkg.startingPriceLabel}
                        </div>
                        <div className="text-xs text-[#5C4E3C]">{pkg.dpLabel}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenPackage(pkg)}
                        className="rounded-full bg-[#1C1409] px-5 py-3 text-sm font-extrabold text-[#F9B405] transition hover:bg-[#9C6F00] hover:text-white"
                      >
                        Detail Lengkap
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SLIDE 3 (DARK ESPRESSO): Tabel Perbandingan Biaya Kamar & Jadwal */}
      <section id="ivory-compare" className="bg-[#1C1409] py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#F9B405]">
                Ramah Keluarga &amp; Lansia
              </div>
              <h2 className="mt-1.5 text-3xl font-extrabold text-white">
                Tabel Perbandingan Biaya Kamar &amp; Jadwal
              </h2>
            </div>

            <div className="inline-flex rounded-full border border-[#C58F07]/40 bg-[#261B0D] p-1">
              {['Quad', 'Triple', 'Double'].map((room) => (
                <button
                  key={room}
                  type="button"
                  onClick={() => setSelectedRoom(room)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                    selectedRoom === room
                      ? 'bg-[#F9B405] text-[#1C1409]'
                      : 'text-[#DFCFAF] hover:text-white'
                  }`}
                >
                  Kamar {room}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 space-y-3 md:hidden">
            {packages.map((pkg) => {
              const roomObj =
                pkg.rooms.find((r) => r.type === selectedRoom) || pkg.rooms[0];
              return (
                <div
                  key={pkg.id}
                  className="rounded-2xl border border-[#C58F07]/35 bg-[#261B0D] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-base font-extrabold text-white">{pkg.title}</div>
                      <div className="text-xs font-semibold text-[#F9B405]">
                        {pkg.badge} · {pkg.duration}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] font-bold uppercase text-[#DFCFAF]">
                        {selectedRoom}
                      </div>
                      <div className="text-lg font-extrabold text-[#F9B405]">
                        {roomObj.priceLabel}
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 border-t border-[#C58F07]/25 pt-3 text-xs text-[#EADBC0]">
                    <div>
                      <strong className="text-white">Maskapai:</strong> {pkg.airline}
                    </div>
                    <div className="mt-0.5">
                      <strong className="text-white">Hotel:</strong> {pkg.hotels.makkah}
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span className="font-semibold text-white">{pkg.dpLabel}</span>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectFormPackage(pkg.title);
                          scrollTo('ivory-daftar');
                        }}
                        className="rounded-full bg-[#F9B405] px-4 py-1.5 text-xs font-extrabold text-[#1C1409]"
                      >
                        Pilih Paket
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 hidden overflow-x-auto rounded-3xl border border-[#C58F07]/35 bg-[#241A0A] md:block">
            <table className="w-full min-w-[700px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#C58F07]/30 bg-[#171005] text-xs font-extrabold uppercase tracking-wider text-[#F9B405]">
                  <th className="px-6 py-4">Nama Program</th>
                  <th className="px-6 py-4">Durasi / Masa Tunggu</th>
                  <th className="px-6 py-4">Maskapai &amp; Hotel</th>
                  <th className="px-6 py-4">Harga ({selectedRoom})</th>
                  <th className="px-6 py-4">DP / Booking</th>
                  <th className="px-6 py-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#C58F07]/20 text-sm">
                {packages.map((pkg) => {
                  const roomObj =
                    pkg.rooms.find((r) => r.type === selectedRoom) || pkg.rooms[0];
                  return (
                    <tr key={pkg.id} className="transition hover:bg-[#2F220D]">
                      <td className="px-6 py-4">
                        <div className="font-extrabold text-white">{pkg.title}</div>
                        <div className="text-xs text-[#F9B405]">{pkg.badge}</div>
                      </td>
                      <td className="px-6 py-4 font-semibold text-[#EADBC0]">{pkg.duration}</td>
                      <td className="px-6 py-4 text-xs text-[#DFCFAF]">
                        <div className="font-bold text-white">{pkg.airline}</div>
                        <div>{pkg.hotels.makkah}</div>
                      </td>
                      <td className="px-6 py-4 text-base font-extrabold text-[#F9B405]">
                        {roomObj.priceLabel}
                      </td>
                      <td className="px-6 py-4 text-xs font-semibold text-[#EADBC0]">
                        {pkg.dpLabel}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            onSelectFormPackage(pkg.title);
                            scrollTo('ivory-daftar');
                          }}
                          className="rounded-full bg-[#F9B405] px-4 py-2 text-xs font-extrabold text-[#1C1409] transition hover:bg-white"
                        >
                          Pilih Paket
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SLIDE 4 (SLIDE PUTIH): 4 Langkah Mudah Menuju Tanah Suci */}
      <section id="ivory-alur" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <div className="text-xs font-bold uppercase tracking-widest text-[#9C6F00]">
              Pendampingan Terstruktur
            </div>
            <h2 className="mt-1.5 text-3xl font-extrabold text-[#1C1409]">
              4 Langkah Mudah Menuju Tanah Suci
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-3xl border border-[#E8DEC9] bg-[#FAF7F0] p-6 shadow-sm"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1C1409] text-base font-extrabold text-[#F9B405]">
                  {item.step}
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-[#1C1409]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C4E3C]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SLIDE 5 (IMPERIAL GOLD): Profil Organisasi, Sampul & Testimoni */}
      <section
        id="ivory-tim"
        className="border-y border-[#F9B405]/25 bg-gradient-to-b from-[#6B4A00] to-[#3B2800] py-16 text-white"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 overflow-hidden rounded-[28px] border border-[#F9B405]/45 bg-[#1C1409] p-2.5 shadow-2xl sm:p-3.5">
            <div className="aspect-video overflow-hidden rounded-[20px] bg-[#9C6F00]">
              <img
                src={sampulUjasImg}
                alt="Sampul Resmi UJAS TOUR — Biro Perjalanan Umrah dan Haji Khusus"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="text-xs font-bold uppercase tracking-widest text-[#F9B405]">
                Struktur Manajemen Resmi
              </div>
              <h2 className="mt-1.5 text-3xl font-extrabold text-white">
                Dikelola Tim Profesional &amp; Amanah
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#FFF3D6]/90">
                {LEADERSHIP.visi}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#F9B405]/35 bg-[#1C1409]/85 p-4">
                  <div className="text-xs font-bold uppercase text-[#F9B405]">
                    {LEADERSHIP.commissionerRole}
                  </div>
                  <div className="mt-1 text-sm font-extrabold text-white">
                    {LEADERSHIP.commissioner}
                  </div>
                </div>
                <div className="rounded-2xl border border-[#F9B405]/35 bg-[#1C1409]/85 p-4">
                  <div className="text-xs font-bold uppercase text-[#F9B405]">
                    Direktur Utama
                  </div>
                  <div className="mt-1 text-sm font-extrabold text-white">
                    {LEADERSHIP.director}
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-2 rounded-2xl border border-[#C58F07]/30 bg-[#1C1409]/85 p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F9B405]">
                  <Users className="h-4 w-4" /> Jajaran Divisi Operasional
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {LEADERSHIP.team.map((member) => (
                    <div key={member.name} className="text-xs">
                      <span className="font-bold text-white">{member.name}</span>
                      <span className="block text-[#DFCFAF]">{member.role}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-6">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold uppercase tracking-widest text-[#F9B405]">
                  Testimoni Jamaah Daerah
                </div>
                <button
                  type="button"
                  onClick={() => onOpenVideo(videoTestimonials[0]?.id)}
                  className="text-xs font-bold text-[#F9B405] hover:underline"
                >
                  Tonton {videoTestimonials.length} Video →
                </button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {QUOTE_TESTIMONIALS.map((t) => (
                  <div
                    key={t.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#F9B405]/30 bg-[#1C1409]/85 p-5"
                  >
                    <p className="text-sm font-semibold leading-relaxed text-white">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="mt-4 border-t border-[#C58F07]/25 pt-3">
                      <div className="text-xs font-extrabold text-white">{t.name}</div>
                      <div className="text-[11px] text-[#F9B405]">{t.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 6 (SLIDE PUTIH): Struktur Organisasi, Visi Misi, Motto & Corporate Value */}
      <ProfileStructureSlide
        id="ivory-struktur"
        variant="white"
        branchesAnchor="#ivory-cabang"
      />

      {/* SLIDE 6B (WARM CREAM): Galeri Foto Dokumentasi Asli */}
      <PhotoGalleryStrip surface="cream" onOpenPortal={onOpenPortal} />

      {/* SLIDE 7 (SLIDE PUTIH): News & FAQ */}
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex items-end justify-between gap-2">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#9C6F00]">
                  Kabar Terkini
                </div>
                <h2 className="mt-1.5 text-2xl font-extrabold text-[#1C1409]">
                  Dokumentasi Keberangkatan &amp; Manasik
                </h2>
              </div>
              {onOpenPortal && (
                <button
                  type="button"
                  onClick={onOpenPortal}
                  className="shrink-0 text-xs font-extrabold text-[#9C6F00] hover:underline"
                >
                  Portal Berita →
                </button>
              )}
            </div>
            <div className="mt-6 space-y-4">
              {news.slice(0, 4).map((n) => (
                <div
                  key={n.id}
                  className="flex flex-col gap-4 rounded-2xl border border-[#E8DEC9] bg-white p-4 transition hover:border-[#9C6F00] sm:flex-row"
                >
                  {n.coverImage && (
                    <img
                      src={n.coverImage}
                      alt={n.title}
                      className="h-28 w-full shrink-0 rounded-xl object-cover sm:w-32"
                    />
                  )}
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold text-[#9C6F00]">
                      <Calendar className="h-3.5 w-3.5" />
                      {n.date} · {n.location}
                    </div>
                    <h3 className="mt-1 text-base font-extrabold text-[#1C1409]">{n.title}</h3>
                    <p className="mt-1 text-xs text-[#5C4E3C]">{n.excerpt}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="text-xs font-bold uppercase tracking-widest text-[#9C6F00]">
              Informasi Penting
            </div>
            <h2 className="mt-1.5 text-2xl font-extrabold text-[#1C1409]">
              Tanya Jawab Calon Jamaah
            </h2>
            <div className="mt-6 space-y-3">
              {flatFaq.map((item, idx) => {
                const open = openFaqIdx === idx;
                return (
                  <div
                    key={item.q}
                    className="overflow-hidden rounded-2xl border border-[#E8DEC9] bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(open ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left text-sm font-bold text-[#1C1409]"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#9C6F00] transition ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {open && (
                      <div className="border-t border-[#EFE7D8] bg-[#FAF7F0] px-5 py-4 text-sm leading-relaxed text-[#5C4E3C]">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 7B (WARM CREAM): Daftar Cabang & Perwakilan + Peta Kantor Makassar */}
      <BranchesNetworkSlide id="ivory-cabang" variant="white" />

      {/* SLIDE 8 (DARK ESPRESSO): Pendaftaran & Rekening */}
      <section id="ivory-daftar" className="bg-[#1C1409] py-16 text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#2B1F0D] px-3 py-1 text-xs font-bold text-[#F9B405]">
              <Sparkles className="h-3.5 w-3.5" /> Pendaftaran Resmi
            </div>
            <h2 className="mt-3 text-3xl font-extrabold text-white">
              Siap Melayani Konsultasi Keluarga Anda
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#DFCFAF]">
              Kirim pertanyaan atau pilih paket melalui formulir di samping. Untuk keamanan
              transaksi, pastikan pembayaran hanya ke rekening resmi berikut:
            </p>

            <div className="mt-6 space-y-3">
              {BANK_ACCOUNTS.map((b) => (
                <div
                  key={b.bank}
                  className="flex items-center justify-between rounded-2xl border border-[#F9B405]/30 bg-[#261B0D] px-4 py-3"
                >
                  <div>
                    <div className="text-xs font-bold text-[#F9B405]">{b.bank}</div>
                    <div className="text-base font-extrabold text-white">{b.accountNumber}</div>
                    <div className="text-[11px] text-[#DFCFAF]">a.n. {b.holder}</div>
                  </div>
                  <Landmark className="h-5 w-5 text-[#F9B405]" />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#F9B405]/35 bg-[#261B0D] p-6 sm:p-8 lg:col-span-7">
            <RegistrationForm preselectedPackage={selectedFormPackage} variant="dark" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#C58F07]/30 bg-[#150F06] px-4 py-12 text-white sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <BrandLogo />
            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#DFCFAF]">
              <a
                href={BRAND.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#F9B405]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#F9B405]" /> {BRAND.address} (Maps →)
              </a>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-[#F9B405]" /> {BRAND.phoneDisplay}
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {packages.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onOpenPackage(p)}
                className="rounded-full border border-[#F9B405]/30 px-4 py-1.5 text-xs font-semibold text-[#EADBC0] transition hover:border-[#F9B405] hover:text-[#F9B405]"
              >
                {p.title}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
