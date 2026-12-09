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
  buildWhatsAppUrl,
} from '../data/ujastourData';
import { useUjasContent } from '../context/UjasContentContext';
import { BrandLogo, HaramainArtwork } from '../components/shared/BrandMark';
import { Reveal } from '../components/shared/Reveal';
import { RegistrationForm } from '../components/shared/RegistrationForm';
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

  const flatFaq = [...FAQ_COLUMNS[0], ...FAQ_COLUMNS[1]];

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FBF9F4] text-[#261B0D]">
      {/* Light Editorial Header */}
      <header className="sticky top-[44px] z-30 border-b border-[#E8E0D0] bg-[#FBF9F4]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-4 sm:h-20 sm:px-6">
          <a href="#ivory-top" onClick={(e) => { e.preventDefault(); scrollTo('ivory-top'); }}>
            <BrandLogo darkText />
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigasi Warm Sanctuary">
            {[
              ['Katalog Paket', 'ivory-katalog'],
              ['Tabel Perbandingan', 'ivory-compare'],
              ['Alur Ibadah', 'ivory-alur'],
              ['Profil & Tim', 'ivory-tim'],
              ['Pendaftaran', 'ivory-daftar'],
            ].map(([label, target]) => (
              <button
                key={target}
                type="button"
                onClick={() => scrollTo(target)}
                className="text-sm font-semibold text-[#4A453E] transition hover:text-[#9C6F00]"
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
              className="hidden items-center gap-2 rounded-full bg-[#261B0D] px-5 py-2.5 text-sm font-bold text-[#FBF9F4] transition hover:bg-[#9C6F00] sm:inline-flex"
            >
              <MessageCircle className="h-4 w-4 text-[#F9B405]" />
              <span>Konsultasi Gratis</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigasi Warm Sanctuary"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DFD5C3] bg-white text-[#261B0D] lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-[#E8E0D0] bg-white px-4 py-4 shadow-lg lg:hidden">
            <div className="mx-auto grid max-w-6xl gap-1.5 sm:grid-cols-2">
              {[
                ['Katalog Paket', 'ivory-katalog'],
                ['Tabel Perbandingan', 'ivory-compare'],
                ['Alur Ibadah', 'ivory-alur'],
                ['Profil & Tim', 'ivory-tim'],
                ['Pendaftaran', 'ivory-daftar'],
              ].map(([label, target]) => (
                <button
                  key={target}
                  type="button"
                  onClick={() => scrollTo(target)}
                  className="rounded-xl px-4 py-2.5 text-left text-sm font-bold text-[#261B0D] hover:bg-[#F7F1E1] hover:text-[#9C6F00]"
                >
                  {label}
                </button>
              ))}
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#261B0D] px-4 py-2.5 text-sm font-bold text-[#FBF9F4] sm:col-span-2"
              >
                <MessageCircle className="h-4 w-4 text-[#F9B405]" />
                Konsultasi Gratis via WhatsApp
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Editorial Light Hero */}
      <section id="ivory-top" className="border-b border-[#E8E0D0] bg-gradient-to-b from-white to-[#FBF9F4] pb-16 pt-10 lg:pt-14">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal direction="up">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C58F07]/50 bg-[#F7F1E1] px-4 py-1.5 text-xs font-bold text-[#9C6F00]">
                <ShieldCheck className="h-4 w-4" />
                Izin Resmi Kemenag RI · {BRAND.ppiuShort} &amp; {BRAND.pihkShort}
              </div>

              <h1 className="mt-5 text-[28px] font-extrabold leading-[1.15] tracking-tight text-[#261B0D] sm:text-4xl lg:text-5xl">
                Ibadah Tenang untuk Keluarga &amp; Orang Tua Tercinta.
              </h1>

              <p className="mt-5 max-w-xl text-[17px] leading-[1.7] text-[#4A453E]">
                Dirancang dengan kejelasan jadwal, huruf nyaman dibaca, serta bimbingan{' '}
                <strong className="text-[#261B0D]">{BRAND.motto}</strong> oleh tim{' '}
                <strong>{BRAND.legalName}</strong> Makassar.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollTo('ivory-katalog')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#9C6F00] px-7 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-[#261B0D]"
                >
                  Lihat Paket Tersedia
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenVideo(videoTestimonials[0]?.id)}
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#D4C7B0] bg-white px-6 py-3.5 text-base font-bold text-[#261B0D] transition hover:border-[#9C6F00]"
                >
                  <Play className="h-4 w-4 fill-[#9C6F00] text-[#9C6F00]" />
                  Video Jamaah
                </button>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal direction="left" delay={120}>
              <div className="rounded-[32px] border border-[#E6DCC8] bg-white p-4 shadow-xl">
                <HaramainArtwork variant="nabawi" className="h-64 w-full rounded-[24px]" />
                <div className="mt-4 grid grid-cols-3 divide-x divide-[#ECE4D4] text-center">
                  <div className="px-2 py-2">
                    <div className="text-xl font-extrabold text-[#9C6F00]">
                      {metrics.totalJamaah.toLocaleString('id-ID')}+
                    </div>
                    <div className="text-xs font-medium text-[#5A544B]">Jamaah</div>
                  </div>
                  <div className="px-2 py-2">
                    <div className="text-xl font-extrabold text-[#9C6F00]">
                      {metrics.totalGroups}+
                    </div>
                    <div className="text-xs font-medium text-[#5A544B]">Grup</div>
                  </div>
                  <div className="px-2 py-2">
                    <div className="text-xl font-extrabold text-[#9C6F00]">
                      {metrics.yearLicensed}
                    </div>
                    <div className="text-xs font-medium text-[#5A544B]">Resmi RI</div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Accreditation Minimalist Trust Strip */}
        <div className="mx-auto mt-12 max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E8E0D0] bg-white px-6 py-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#9C6F00]">
              Terakreditasi &amp; Diawasi:
            </span>
            <div className="flex flex-wrap items-center gap-4">
              {ACCREDITATIONS.map((acc) => (
                <div key={acc.code} className="flex items-center gap-2 rounded-xl bg-[#FBF9F4] px-3 py-1.5">
                  {acc.logo && (
                    <img src={acc.logo} alt={acc.title} className="h-6 w-auto object-contain" />
                  )}
                  <span className="text-xs font-bold text-[#261B0D]">{acc.code}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Package Finder & Cards */}
      <section id="ivory-katalog" className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#9C6F00]">
                Katalog Terstruktur
              </div>
              <h2 className="mt-1.5 text-3xl font-extrabold text-[#261B0D] sm:text-4xl">
                Pilih Program Ibadah Sesuai Kebutuhan
              </h2>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9C6F00]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari paket, hotel, maskapai..."
                className="w-full rounded-full border border-[#DFD5C3] bg-white py-2.5 pl-11 pr-4 text-sm text-[#261B0D] placeholder:text-[#7A7267] focus:border-[#9C6F00] focus:outline-none"
              />
            </div>
          </div>

          {/* Category Filter Tabs */}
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
                      ? 'bg-[#261B0D] text-white'
                      : 'border border-[#DFD5C3] bg-white text-[#4A453E] hover:border-[#9C6F00]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Cards */}
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPackages.map((pkg) => (
              <article
                key={pkg.id}
                className="flex flex-col rounded-3xl border border-[#E6DCC8] bg-white p-6 shadow-sm transition hover:border-[#C58F07] hover:shadow-lg"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#F7F1E1] px-3 py-1 text-xs font-bold text-[#9C6F00]">
                    {pkg.category}
                  </span>
                  <span className="text-xs font-semibold text-[#5A544B]">{pkg.quotaBadge}</span>
                </div>

                {pkg.brochureImage && (
                  <button
                    type="button"
                    onClick={() => onOpenBrochure && onOpenBrochure(pkg)}
                    className="group relative mt-4 overflow-hidden rounded-2xl border border-[#E6DCC8]"
                  >
                    <img
                      src={pkg.brochureImage}
                      alt={`Brosur ${pkg.title}`}
                      className="h-44 w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    <span className="absolute bottom-2.5 right-2.5 rounded-full bg-[#261B0D]/85 px-3 py-1 text-[11px] font-bold text-[#F9B405]">
                      Lihat Brosur Resmi
                    </span>
                  </button>
                )}

                <h3 className="mt-4 text-2xl font-extrabold text-[#261B0D]">{pkg.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-[#4A453E]">{pkg.subtitle}</p>

                <div className="mt-5 space-y-2.5 rounded-2xl bg-[#FBF9F4] p-4 text-sm text-[#4A453E]">
                  <div className="flex items-center gap-2">
                    <Plane className="h-4 w-4 shrink-0 text-[#9C6F00]" />
                    <span className="font-semibold">{pkg.airline}</span>
                    <span>({pkg.route})</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9C6F00]" />
                    <span>{pkg.hotels.makkah}</span>
                  </div>
                </div>

                <ul className="mt-5 flex-1 space-y-2">
                  {pkg.highlights.slice(0, 4).map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-[#4A453E]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C58F07]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-[#ECE4D4] pt-5">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <div className="text-xs font-bold uppercase text-[#9C6F00]">Mulai dari</div>
                      <div className="text-2xl font-extrabold text-[#261B0D]">
                        {pkg.startingPriceLabel}
                      </div>
                      <div className="text-xs text-[#5A544B]">{pkg.dpLabel}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenPackage(pkg)}
                      className="rounded-full bg-[#261B0D] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#9C6F00]"
                    >
                      Detail Lengkap
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Transparent Comparison Table (Quad/Triple/Double Switcher) */}
      <section id="ivory-compare" className="border-y border-[#E8E0D0] bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#9C6F00]">
                Ramah Keluarga &amp; Lansia
              </div>
              <h2 className="mt-1.5 text-3xl font-extrabold text-[#261B0D]">
                Tabel Perbandingan Biaya Kamar &amp; Jadwal
              </h2>
            </div>

            <div className="inline-flex rounded-full border border-[#DFD5C3] bg-[#FBF9F4] p-1">
              {['Quad', 'Triple', 'Double'].map((room) => (
                <button
                  key={room}
                  type="button"
                  onClick={() => setSelectedRoom(room)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                    selectedRoom === room
                      ? 'bg-[#9C6F00] text-white'
                      : 'text-[#4A453E] hover:text-[#261B0D]'
                  }`}
                >
                  Kamar {room}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Card Comparison (< md) — zero horizontal scroll on phones */}
          <div className="mt-6 space-y-3 md:hidden">
            {packages.map((pkg) => {
              const roomObj =
                pkg.rooms.find((r) => r.type === selectedRoom) || pkg.rooms[0];
              return (
                <div
                  key={pkg.id}
                  className="rounded-2xl border border-[#E6DCC8] bg-[#FBF9F4] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-base font-extrabold text-[#261B0D]">{pkg.title}</div>
                      <div className="text-xs font-semibold text-[#9C6F00]">
                        {pkg.badge} · {pkg.duration}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] font-bold uppercase text-[#5A544B]">
                        {selectedRoom}
                      </div>
                      <div className="text-lg font-extrabold text-[#9C6F00]">
                        {roomObj.priceLabel}
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 border-t border-[#E6DCC8] pt-3 text-xs text-[#4A453E]">
                    <div>
                      <strong>Maskapai:</strong> {pkg.airline}
                    </div>
                    <div className="mt-0.5">
                      <strong>Hotel:</strong> {pkg.hotels.makkah}
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#261B0D]">{pkg.dpLabel}</span>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectFormPackage(pkg.title);
                          scrollTo('ivory-daftar');
                        }}
                        className="rounded-full bg-[#261B0D] px-4 py-1.5 text-xs font-bold text-white"
                      >
                        Pilih Paket
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Tablet & Desktop Table (md+) */}
          <div className="mt-8 hidden overflow-x-auto rounded-3xl border border-[#E6DCC8] md:block">
            <table className="w-full min-w-[700px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E6DCC8] bg-[#FBF9F4] text-xs font-extrabold uppercase tracking-wider text-[#9C6F00]">
                  <th className="px-6 py-4">Nama Program</th>
                  <th className="px-6 py-4">Durasi / Masa Tunggu</th>
                  <th className="px-6 py-4">Maskapai &amp; Hotel</th>
                  <th className="px-6 py-4">Harga ({selectedRoom})</th>
                  <th className="px-6 py-4">DP / Booking</th>
                  <th className="px-6 py-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE7D8] text-sm">
                {packages.map((pkg) => {
                  const roomObj =
                    pkg.rooms.find((r) => r.type === selectedRoom) || pkg.rooms[0];
                  return (
                    <tr key={pkg.id} className="transition hover:bg-[#FBF9F4]">
                      <td className="px-6 py-4">
                        <div className="font-extrabold text-[#261B0D]">{pkg.title}</div>
                        <div className="text-xs text-[#9C6F00]">{pkg.badge}</div>
                      </td>
                      <td className="px-6 py-4 font-semibold text-[#4A453E]">{pkg.duration}</td>
                      <td className="px-6 py-4 text-xs text-[#4A453E]">
                        <div className="font-bold text-[#261B0D]">{pkg.airline}</div>
                        <div>{pkg.hotels.makkah}</div>
                      </td>
                      <td className="px-6 py-4 text-base font-extrabold text-[#9C6F00]">
                        {roomObj.priceLabel}
                      </td>
                      <td className="px-6 py-4 text-xs font-semibold text-[#4A453E]">
                        {pkg.dpLabel}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            onSelectFormPackage(pkg.title);
                            scrollTo('ivory-daftar');
                          }}
                          className="rounded-full bg-[#261B0D] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#9C6F00]"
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

      {/* 4-Step Ibadah Timeline */}
      <section id="ivory-alur" className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <div className="text-xs font-bold uppercase tracking-widest text-[#9C6F00]">
              Pendampingan Terstruktur
            </div>
            <h2 className="mt-1.5 text-3xl font-extrabold text-[#261B0D]">
              4 Langkah Mudah Menuju Tanah Suci
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-3xl border border-[#E6DCC8] bg-white p-6 shadow-sm"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F7F1E1] text-base font-extrabold text-[#9C6F00]">
                  {item.step}
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-[#261B0D]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A453E]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Profil Organisasi, Visi Misi & Testimoni */}
      <section id="ivory-tim" className="border-y border-[#E8E0D0] bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Editorial Framed Brand Cover */}
          <div className="mb-12 overflow-hidden rounded-[28px] border border-[#C58F07]/40 bg-[#1C1409] p-2.5 shadow-[0_20px_50px_rgba(28,20,9,0.16)] sm:p-3.5">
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
              <div className="text-xs font-bold uppercase tracking-widest text-[#9C6F00]">
                Struktur Manajemen Resmi
              </div>
              <h2 className="mt-1.5 text-3xl font-extrabold text-[#261B0D]">
                Dikelola Tim Profesional &amp; Amanah
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4A453E]">
                {LEADERSHIP.visi}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#C58F07]/40 bg-[#FBF9F4] p-4">
                  <div className="text-xs font-bold uppercase text-[#9C6F00]">
                    {LEADERSHIP.commissionerRole}
                  </div>
                  <div className="mt-1 text-sm font-extrabold text-[#261B0D]">
                    {LEADERSHIP.commissioner}
                  </div>
                </div>
                <div className="rounded-2xl border border-[#C58F07]/40 bg-[#FBF9F4] p-4">
                  <div className="text-xs font-bold uppercase text-[#9C6F00]">
                    Direktur Utama
                  </div>
                  <div className="mt-1 text-sm font-extrabold text-[#261B0D]">
                    {LEADERSHIP.director}
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-2 rounded-2xl border border-[#E8E0D0] bg-[#FBF9F4] p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9C6F00]">
                  <Users className="h-4 w-4" /> Jajaran Divisi Operasional
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {LEADERSHIP.team.map((member) => (
                    <div key={member.name} className="text-xs">
                      <span className="font-bold text-[#261B0D]">{member.name}</span>
                      <span className="block text-[#5A544B]">{member.role}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Editorial Quote Testimonials */}
            <div className="space-y-4 lg:col-span-6">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold uppercase tracking-widest text-[#9C6F00]">
                  Testimoni Jamaah Daerah
                </div>
                <button
                  type="button"
                  onClick={() => onOpenVideo(videoTestimonials[0]?.id)}
                  className="text-xs font-bold text-[#9C6F00] hover:underline"
                >
                  Tonton {videoTestimonials.length} Video →
                </button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {QUOTE_TESTIMONIALS.map((t) => (
                  <div
                    key={t.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#E6DCC8] bg-[#FBF9F4] p-5"
                  >
                    <p className="text-sm font-semibold leading-relaxed text-[#261B0D]">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="mt-4 border-t border-[#E6DCC8] pt-3">
                      <div className="text-xs font-extrabold text-[#261B0D]">{t.name}</div>
                      <div className="text-[11px] text-[#9C6F00]">{t.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News & FAQ */}
      <section className="py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
          {/* News List */}
          <div className="lg:col-span-6">
            <div className="flex items-end justify-between gap-2">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#9C6F00]">
                  Kabar Terkini
                </div>
                <h2 className="mt-1.5 text-2xl font-extrabold text-[#261B0D]">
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
                  className="rounded-2xl border border-[#E6DCC8] bg-white p-5 transition hover:border-[#C58F07]"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-[#9C6F00]">
                    <Calendar className="h-3.5 w-3.5" />
                    {n.date} · {n.location}
                  </div>
                  <h3 className="mt-1.5 text-base font-extrabold text-[#261B0D]">{n.title}</h3>
                  <p className="mt-1.5 text-sm text-[#4A453E]">{n.excerpt}</p>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div className="lg:col-span-6">
            <div className="text-xs font-bold uppercase tracking-widest text-[#9C6F00]">
              Informasi Penting
            </div>
            <h2 className="mt-1.5 text-2xl font-extrabold text-[#261B0D]">
              Tanya Jawab Calon Jamaah
            </h2>
            <div className="mt-6 space-y-3">
              {flatFaq.map((item, idx) => {
                const open = openFaqIdx === idx;
                return (
                  <div
                    key={item.q}
                    className="overflow-hidden rounded-2xl border border-[#E6DCC8] bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(open ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left text-sm font-bold text-[#261B0D]"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#9C6F00] transition ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {open && (
                      <div className="border-t border-[#F0E8D8] bg-[#FBF9F4] px-5 py-4 text-sm leading-relaxed text-[#4A453E]">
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

      {/* Pendaftaran & Verifikasi Rekening */}
      <section id="ivory-daftar" className="border-t border-[#E8E0D0] bg-white py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F1E1] px-3 py-1 text-xs font-bold text-[#9C6F00]">
              <Sparkles className="h-3.5 w-3.5" /> Pendaftaran Resmi
            </div>
            <h2 className="mt-3 text-3xl font-extrabold text-[#261B0D]">
              Siap Melayani Konsultasi Keluarga Anda
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4A453E]">
              Kirim pertanyaan atau pilih paket melalui formulir di samping. Untuk keamanan
              transaksi, pastikan pembayaran hanya ke rekening resmi berikut:
            </p>

            <div className="mt-6 space-y-3">
              {BANK_ACCOUNTS.map((b) => (
                <div
                  key={b.bank}
                  className="flex items-center justify-between rounded-2xl border border-[#E6DCC8] bg-[#FBF9F4] px-4 py-3"
                >
                  <div>
                    <div className="text-xs font-bold text-[#9C6F00]">{b.bank}</div>
                    <div className="text-base font-extrabold text-[#261B0D]">{b.accountNumber}</div>
                    <div className="text-[11px] text-[#5A544B]">a.n. {b.holder}</div>
                  </div>
                  <Landmark className="h-5 w-5 text-[#C58F07]" />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#E6DCC8] bg-[#FBF9F4] p-6 sm:p-8 lg:col-span-7">
            <RegistrationForm preselectedPackage={selectedFormPackage} />
          </div>
        </div>
      </section>

      {/* Light Editorial Footer */}
      <footer className="border-t border-[#E8E0D0] bg-[#261B0D] px-4 py-12 text-white sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <BrandLogo />
            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-white/75">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#F9B405]" /> {BRAND.address}
              </span>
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
                className="rounded-full border border-white/15 px-4 py-1.5 text-xs font-semibold text-white/85 transition hover:border-[#F9B405] hover:text-[#F9B405]"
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
