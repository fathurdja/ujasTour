import { useState } from 'react';
import {
  ChevronDown,
  Menu,
  X,
  Play,
  ShieldCheck,
  Award,
  Plane,
  HeartHandshake,
  Check,
  Phone,
  MapPin,
  Landmark,
  ArrowRight,
  MessageCircle,
  Quote,
  Instagram,
  Youtube,
  Calendar,
  Sparkles,
} from 'lucide-react';
import {
  BRAND,
  ACCREDITATIONS,
  PILLARS,
  LEADERSHIP,
  QUOTE_TESTIMONIALS,
  FAQ_COLUMNS,
  BANK_ACCOUNTS,
  SITE_PHOTOS,
  buildWhatsAppUrl,
} from '../data/ujastourData';
import { useUjasContent } from '../context/UjasContentContext';
import { BrandLogo, HaramainArtwork } from '../components/shared/BrandMark';
import { Reveal, CountUpNumber } from '../components/shared/Reveal';
import { RegistrationForm } from '../components/shared/RegistrationForm';
import { PhotoGalleryStrip } from '../components/shared/PhotoGalleryStrip';
import ProfileStructureSlide from '../components/shared/ProfileStructureSlide';
import BranchesNetworkSlide from '../components/shared/BranchesNetworkSlide';
import sampulUjasImg from '../../assets/sampul-ujas-tour.png';

export function ObsidianSignatureView({
  onOpenPackage,
  onOpenBrochure,
  onOpenVideo,
  selectedFormPackage,
  onSelectFormPackage,
  onOpenPortal,
}) {
  const { packages, metrics, news, videoTestimonials } = useUjasContent();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [paketDropdownOpen, setPaketDropdownOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState({ col0: 0, col1: 0 });
  const [activeQuoteIdx, setActiveQuoteIdx] = useState(0);

  const dynamicStats = [
    { value: metrics.totalJamaah, suffix: '+', label: 'Jamaah Diberangkatkan' },
    { value: metrics.totalGroups, suffix: '+', label: 'Grup Keberangkatan' },
    { value: metrics.yearLicensed, suffix: '', label: 'Izin Resmi PPIU & PIHK' },
    { value: metrics.amanahPercent, suffix: '%', label: 'Komitmen NYATA Amanah' },
  ];

  const defaultPkgPhotos = [
    SITE_PHOTOS.nabawiUmbrellas,
    SITE_PHOTOS.kaabaNight,
    SITE_PHOTOS.qubaGrup184,
    SITE_PHOTOS.bandaraNov2026,
    SITE_PHOTOS.bandaraGrup198,
  ];

  const pricingPackages = Array.from(
    new Set(
      [
        packages[0],
        packages.find((p) => p.id === 'haji-antri') || packages[2] || packages[1],
        packages.find((p) => p.featured) ||
          packages.find((p) => p.category === 'Haji Khusus') ||
          packages[packages.length - 1],
      ].filter(Boolean)
    )
  ).slice(0, 3);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    setPaketDropdownOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#261B0D]">
      {/* 1. Header Navigation (Dark Espresso) */}
      <header className="sticky top-0 z-30 border-b border-[#C58F07]/25 bg-[#1C1409]/95 text-white backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1300px] items-center justify-between px-4 sm:h-[84px] sm:px-6">
          <a href="#beranda" onClick={(e) => { e.preventDefault(); scrollToSection('beranda'); }}>
            <BrandLogo />
          </a>

          <nav className="hidden items-center gap-5 whitespace-nowrap xl:gap-7 lg:flex" aria-label="Navigasi utama">
            <button
              type="button"
              onClick={() => scrollToSection('beranda')}
              className="text-sm font-semibold text-[#F9B405] transition hover:text-white"
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('tentang')}
              className="text-sm font-semibold text-white/85 transition hover:text-[#F9B405]"
            >
              Tentang
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('struktur-visi')}
              className="text-sm font-semibold text-white/85 transition hover:text-[#F9B405]"
            >
              Struktur
            </button>

            <div
              className="relative"
              onMouseEnter={() => setPaketDropdownOpen(true)}
              onMouseLeave={() => setPaketDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setPaketDropdownOpen((v) => !v)}
                className="inline-flex items-center gap-1 text-sm font-semibold text-white/85 transition hover:text-[#F9B405]"
                aria-expanded={paketDropdownOpen}
              >
                Paket <ChevronDown className="h-4 w-4" />
              </button>
              {paketDropdownOpen && (
                <div className="absolute left-0 top-full pt-3">
                  <div className="w-[240px] rounded-2xl border border-[#F9B405]/35 bg-[#261B0D] p-2 shadow-2xl">
                    {packages.map((pkg) => (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => {
                          setPaketDropdownOpen(false);
                          onOpenPackage(pkg);
                        }}
                        className="group flex w-full flex-col rounded-xl px-3.5 py-2.5 text-left transition hover:bg-[#F9B405] hover:text-[#1C1409]"
                      >
                        <span className="text-xs font-bold">{pkg.title}</span>
                        <span className="text-[11px] text-[#F9B405] group-hover:text-[#1C1409]/80">
                          {pkg.startingPriceLabel} · {pkg.duration}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => scrollToSection('promo')}
              className="text-sm font-semibold text-white/85 transition hover:text-[#F9B405]"
            >
              Promo
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('cabang')}
              className="text-sm font-semibold text-white/85 transition hover:text-[#F9B405]"
            >
              Cabang &amp; Maps
            </button>
            {onOpenPortal && (
              <button
                type="button"
                onClick={onOpenPortal}
                className="rounded-full border border-[#F9B405]/40 bg-[#F9B405]/15 px-3.5 py-1.5 text-xs font-extrabold text-[#F9B405] transition hover:bg-[#F9B405] hover:text-[#1C1409]"
              >
                Portal Berita
              </button>
            )}
            <button
              type="button"
              onClick={() => scrollToSection('daftar')}
              className="text-sm font-semibold text-white/85 transition hover:text-[#F9B405]"
            >
              Daftar
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-[25px] bg-[#F9B405] px-6 py-2.5 text-sm font-bold text-[#1C1409] transition duration-300 hover:bg-[#9C6F00] hover:text-white sm:inline-flex"
            >
              Hubungi Kami
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Buka menu mobile"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#F9B405] text-[#F9B405] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Off-Canvas Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="ml-auto flex h-full w-full max-w-[350px] flex-col justify-between bg-[#1C1409] p-6 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <BrandLogo compact />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Tutup menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F9B405]/40 text-[#F9B405]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-6 space-y-2">
                {[
                  ['Beranda', 'beranda'],
                  ['Tentang Kami', 'tentang'],
                  ['Struktur & Visi Misi', 'struktur-visi'],
                  ['Paket Terbaik', 'paket'],
                  ['Perbandingan Harga', 'pricing'],
                  ['Berita & Dokumentasi', 'berita'],
                  ['Cabang & Maps Kantor', 'cabang'],
                  ['Daftar Sekarang', 'daftar'],
                ].map(([label, target]) => (
                  <button
                    key={target}
                    type="button"
                    onClick={() => scrollToSection(target)}
                    className="block w-full rounded-xl px-4 py-3 text-left text-base font-semibold text-white hover:bg-white/10 hover:text-[#F9B405]"
                  >
                    {label}
                  </button>
                ))}
                {onOpenPortal && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenPortal();
                    }}
                    className="block w-full rounded-xl border border-[#F9B405]/40 bg-[#F9B405]/15 px-4 py-3 text-left text-base font-extrabold text-[#F9B405] hover:bg-[#F9B405] hover:text-[#1C1409]"
                  >
                    Portal Berita &amp; Galeri Grup →
                  </button>
                )}
              </div>
              <div className="mt-6 border-t border-white/10 pt-4">
                <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[#F9B405]">
                  Pilihan Paket
                </div>
                <div className="space-y-1">
                  {packages.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenPackage(p);
                      }}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-white/80 hover:bg-white/10"
                    >
                      <span>{p.title}</span>
                      <span className="text-[#F9B405]">{p.startingPriceLabel}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F9B405] py-3 text-sm font-bold text-[#1C1409]"
            >
              <MessageCircle className="h-4 w-4" />
              Chat WA {BRAND.whatsappDisplay}
            </a>
          </div>
        </div>
      )}

      {/* 2. SLIDE HERO: Dark Espresso & Imperial Gold + Real Kaaba Photo */}
      <section id="beranda" className="bg-white px-3 pt-4 sm:px-6 sm:pt-6 lg:pt-8">
        <div className="relative mx-auto max-w-[1300px] overflow-hidden rounded-[28px] border border-[#C58F07]/35 bg-gradient-to-br from-[#1C1409] via-[#3A2800] to-[#7D5700] px-5 py-9 text-white shadow-2xl sm:px-10 sm:py-12 lg:rounded-[50px] lg:px-14 lg:py-16">
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#F9B405]/18 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal direction="down">
                <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#F9B405]/55 bg-[#1C1409]/65 px-4 py-1.5 text-xs font-bold tracking-wider text-[#F9B405]">
                  <ShieldCheck className="h-4 w-4" />
                  <span>{BRAND.ppiuShort} · {BRAND.pihkShort}</span>
                </div>
              </Reveal>

              <Reveal direction="left" delay={100}>
                <h1 className="mt-5 text-[28px] font-extrabold leading-[1.16] tracking-tight text-white sm:text-[36px] lg:text-[41px]">
                  Melayani Umroh dan Haji Khusus —{' '}
                  <span className="text-[#F9B405]">Semua Bisa Bahagia</span>
                </h1>
              </Reveal>

              <Reveal direction="up" delay={180}>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#FFF3D6]/90 sm:text-[17px]">
                  UJAS TOUR menghadirkan ibadah yang{' '}
                  <strong className="text-white">NYATA (Nyaman, Hikmat, Amanah)</strong> dengan
                  bimbingan pembimbing berpengalaman, akomodasi terbaik, dan jaminan keberangkatan resmi.
                </p>
              </Reveal>

              <Reveal direction="up" delay={260}>
                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => scrollToSection('daftar')}
                    className="rounded-[25px] bg-[#F9B405] px-7 py-3.5 text-sm font-bold text-[#1C1409] shadow-lg transition duration-300 hover:bg-white sm:text-base"
                  >
                    Daftar Sekarang
                  </button>

                  <div className="flex items-center gap-3.5">
                    <button
                      type="button"
                      onClick={() => onOpenVideo(videoTestimonials[0]?.id)}
                      aria-label="Putar video testimoni jamaah UJAS TOUR"
                      className="glow-ripple-btn flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#F9B405] text-[#1C1409] shadow-lg transition hover:scale-105 hover:bg-white"
                    >
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    </button>
                    <div className="text-xs leading-snug">
                      <div className="font-bold text-white">Tonton Video Testimoni</div>
                      <div className="text-[#F9B405]">
                        {videoTestimonials.length} Kisah Jamaah Makassar &amp; Daerah
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal direction="right" delay={150}>
                <div className="relative mx-auto max-w-md">
                  <div className="overflow-hidden rounded-[32px] border border-[#F9B405]/45 bg-[#1C1409] shadow-2xl">
                    <div className="relative h-64 w-full sm:h-72">
                      <img
                        src={SITE_PHOTOS.kaabaNight}
                        alt="Jamaah UJAS TOUR berdoa di depan Ka'bah Masjidil Haram"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1C1409] via-transparent to-transparent" />
                      <span className="absolute left-3 top-3 rounded-full bg-[#1C1409]/80 px-3 py-1 text-[11px] font-bold text-[#F9B405] backdrop-blur-sm">
                        Dokumentasi Asli Jamaah
                      </span>
                    </div>
                    <div className="border-t border-[#F9B405]/25 bg-gradient-to-b from-[#261B0D] to-[#1C1409] p-5">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-xs font-bold uppercase tracking-widest text-[#F9B405]">
                            Kantor Pusat Makassar
                          </div>
                          <div className="mt-1 text-base font-extrabold text-white">
                            {LEADERSHIP.director}
                          </div>
                          <div className="text-xs text-[#DFCFAF]">{LEADERSHIP.directorRole}</div>
                        </div>
                        <div className="rounded-2xl bg-[#F9B405]/15 px-3 py-2 text-center ring-1 ring-[#F9B405]/45">
                          <div className="text-lg font-extrabold text-[#F9B405]">
                            {metrics.totalGroups}+
                          </div>
                          <div className="text-[10px] font-semibold uppercase text-white/80">Grup</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SLIDE PUTIH: Afiliasi & Akreditasi Resmi */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-[1140px] px-4 text-center">
          <div className="text-[14px] font-bold uppercase tracking-[0.08em] text-[#9C6F00]">
            Legalitas &amp; Akreditasi
          </div>
          <h2 className="mt-1 text-2xl font-extrabold text-[#1C1409] sm:text-3xl">
            Terdaftar &amp; Terakreditasi Resmi
          </h2>
        </div>

        <div className="marquee-wrapper mx-auto mt-7 max-w-[1300px] overflow-hidden px-4">
          <div className="animate-marquee gap-5">
            {[...ACCREDITATIONS, ...ACCREDITATIONS].map((item, idx) => (
              <div
                key={`${item.code}-${idx}`}
                className="flex min-w-[225px] items-center gap-3 rounded-[30px] border border-[#E8DEC9] bg-[#FAF7F0] px-4 py-3 shadow-sm sm:min-w-[260px] sm:gap-3.5 sm:px-6 sm:py-4"
              >
                {item.logo ? (
                  <div className="flex h-11 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1">
                    <img
                      src={item.logo}
                      alt={item.title}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                ) : (
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-xs font-extrabold text-[#9C6F00]">
                    <Award className="h-5 w-5" />
                  </div>
                )}
                <div className="text-left">
                  <div className="text-sm font-extrabold text-[#1C1409]">{item.code}</div>
                  <div className="text-xs text-[#5C4E3C]">{item.subtitle}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SLIDE PUTIH HANGAT: Keunggulan Kami — 4 Pilar NYATA + Foto Manasik Podium */}
      <section className="bg-[#FAF7F0] py-12 lg:py-[75px]">
        <div className="mx-auto grid max-w-[1140px] items-center gap-12 px-4 lg:grid-cols-2">
          <Reveal direction="right">
            <div className="relative mx-auto max-w-md lg:mx-0">
              <div className="relative overflow-hidden rounded-[30px] border border-[#C58F07]/40 bg-white p-4 shadow-xl sm:rounded-[36px] sm:p-5">
                <div className="relative h-72 overflow-hidden rounded-[24px] sm:h-80">
                  <img
                    src={SITE_PHOTOS.manasikPodium}
                    alt="Pembekalan Manasik Umrah Akbar UJAS TOUR"
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C1409]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="text-[11px] font-bold uppercase tracking-widest text-[#F9B405]">
                      Manasik Umrah Akbar UJAS TOUR
                    </div>
                    <div className="text-sm font-extrabold">
                      {LEADERSHIP.director} &amp; Tim Pembimbing
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-center text-xs font-bold text-[#9C6F00]">
                  {BRAND.motto} · &ldquo;{BRAND.tagline}&rdquo;
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 lg:mt-0">
                {PILLARS.map((pillar, i) => {
                  const posClasses = [
                    'lg:absolute lg:-left-5 lg:top-6',
                    'lg:absolute lg:-right-5 lg:top-16',
                    'lg:absolute lg:-left-5 lg:bottom-12',
                    'lg:absolute lg:-right-4 lg:bottom-4',
                  ][i];
                  return (
                    <div
                      key={pillar.id}
                      className={`${posClasses} rounded-[13px] px-4 py-3 shadow-xl transition duration-300 hover:-translate-y-2 ${
                        pillar.highlight
                          ? 'bg-[#1C1409] text-[#F9B405] ring-1 ring-[#F9B405]/50'
                          : 'bg-white text-[#1C1409] ring-1 ring-[#E8DEC9]'
                      }`}
                    >
                      <div className="text-[11px] font-extrabold leading-tight">
                        {pillar.shortLabel}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal direction="left">
            <div>
              <div className="text-[14px] font-bold uppercase tracking-[0.08em] text-[#9C6F00]">
                Keunggulan UJAS TOUR
              </div>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.15] text-[#1C1409] lg:text-[45px]">
                Ibadah Nyaman, Hikmat &amp; Amanah
              </h2>
              <p className="mt-4 text-base leading-[1.65] text-[#5C4E3C]">
                Kombinasi legalitas resmi Kementerian Haji &amp; Umrah RI, pembimbing berpengalaman,
                serta perhatian penuh terhadap kenyamanan jamaah dari Makassar hingga Tanah Suci.
              </p>

              <div className="mt-6 space-y-4">
                {PILLARS.map((pillar, index) => {
                  const Icons = [ShieldCheck, HeartHandshake, Award, Plane];
                  const Icon = Icons[index];
                  return (
                    <div
                      key={pillar.id}
                      className="flex items-start gap-4 rounded-2xl border border-[#E8DEC9] bg-white p-4 shadow-sm"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FAF7F0] text-[#9C6F00]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-[#1C1409]">{pillar.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#5C4E3C]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. SLIDE DARK ESPRESSO: Tentang Kami + Sampul UJAS TOUR */}
      <section id="tentang" className="bg-[#1C1409] py-12 text-white lg:py-[75px]">
        <div className="mx-auto grid max-w-[1140px] items-center gap-12 px-4 lg:grid-cols-2">
          <Reveal direction="right">
            <div>
              <div className="text-[14px] font-bold uppercase tracking-[0.08em] text-[#F9B405]">
                Tentang Kami
              </div>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.15] text-white lg:text-[45px]">
                Travel Umrah &amp; Haji Khusus Terpercaya Sejak 2020
              </h2>
              <p className="mt-4 text-base leading-[1.65] text-[#DFCFAF]">
                UJAS TOUR ({BRAND.legalName}) telah memberangkatkan ribuan jamaah dari Makassar,
                Kabupaten Bone, Gowa, Gorontalo, Poso, Kolaka, dan berbagai wilayah Indonesia Timur
                dengan mengutamakan keamanan dan kekhusyukan ibadah keluarga Anda.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {LEADERSHIP.corporateValues.map((val) => (
                  <div
                    key={val.label}
                    className="rounded-2xl border border-[#C58F07]/30 bg-[#261B0D] p-4"
                  >
                    <div className="text-sm font-extrabold text-[#F9B405]">{val.label}</div>
                    <p className="mt-1 text-xs leading-relaxed text-[#DFCFAF]">{val.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('daftar')}
                  className="rounded-[25px] bg-[#F9B405] px-7 py-3 text-sm font-bold text-[#1C1409] transition duration-300 hover:bg-[#9C6F00] hover:text-white"
                >
                  Konsultasi Sekarang
                </button>
                <a
                  href="#kontak"
                  onClick={(e) => { e.preventDefault(); scrollToSection('kontak'); }}
                  className="rounded-[25px] border border-[#F9B405]/55 px-6 py-3 text-sm font-semibold text-[#F9B405] transition hover:bg-[#F9B405] hover:text-[#1C1409]"
                >
                  Cek Legalitas &amp; Rekening
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal direction="left">
            <div className="relative rounded-[32px] border border-[#F9B405]/45 bg-[#261B0D] p-3.5 text-white shadow-2xl sm:p-4">
              <div className="aspect-video overflow-hidden rounded-[22px] border border-[#F9B405]/30 bg-[#9C6F00]">
                <img
                  src={sampulUjasImg}
                  alt="Sampul Resmi UJAS TOUR — Biro Perjalanan Umrah dan Haji Khusus"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-3.5 rounded-2xl bg-[#1C1409] p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#F9B405]">
                  Jaringan Cabang &amp; Pelepasan Jamaah
                </div>
                <p className="mt-1.5 text-sm font-semibold text-white">
                  Seremoni Pelepasan Pemberangkatan Jamaah UJAS TOUR — Kantor Pusat Makassar &amp; Perwakilan Kabupaten Bone
                </p>
                <p className="mt-2 text-xs text-[#DFCFAF]">
                  Visi: {LEADERSHIP.visi}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5B. SLIDE PUTIH: Visi, Misi, Corporate Value, Motto Layanan & Struktur Organisasi */}
      <ProfileStructureSlide id="struktur-visi" variant="white" branchesAnchor="#cabang" />

      {/* 6. SLIDE WARM CREAM + BANNER GOLD WA */}
      <section className="bg-[#FAF7F0] px-4 py-12">
        <Reveal direction="up">
          <div className="relative mx-auto max-w-[1120px] overflow-hidden rounded-[32px] border border-[#F9B405]/35 bg-gradient-to-r from-[#5E4100] via-[#8A6100] to-[#3A2800] px-6 py-10 text-white shadow-2xl sm:px-12 lg:rounded-[80px] lg:py-12">
            <div className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full border-[18px] border-[#F9B405]/20" />
            <div className="relative grid items-center gap-8 lg:grid-cols-12">
              <div className="flex justify-center lg:col-span-4">
                <div className="w-56 rounded-[32px] border-4 border-[#F9B405]/70 bg-[#1C1409] p-4 shadow-2xl">
                  <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-white/20" />
                  <div className="rounded-2xl bg-[#261B0D] p-4 text-center">
                    <div className="text-xs font-extrabold text-[#F9B405]">ujastour.id</div>
                    <div className="mt-1 text-sm font-bold text-white">Admin Layanan Resmi</div>
                    <div className="mt-2 rounded-xl bg-[#F9B405]/15 px-3 py-2 text-[11px] text-[#F9B405]">
                      &ldquo;Assalamualaikum, silakan pilih jadwal keberangkatan Umrah / Haji Anda.&rdquo;
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-center lg:col-span-8 lg:text-left">
                <div className="text-[14px] font-bold uppercase tracking-[0.08em] text-[#F9B405]">
                  Konsultasi Cepat
                </div>
                <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-4xl">
                  Daftar &amp; Tanya Jadwal via WhatsApp
                </h2>
                <p className="mt-3 max-w-2xl text-base text-[#FFF3D6]/90">
                  Tim admin resmi UJAS TOUR di Makassar siap membantu pengecekan kursi tersedia,
                  simulasi kamar Quad/Triple/Double, hingga panduan pembuatan paspor &amp; dokumen.
                </p>
                <div className="mt-6">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-[25px] bg-[#F9B405] px-7 py-3.5 text-sm font-extrabold text-[#1C1409] transition duration-300 hover:bg-white"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Chat WhatsApp ({BRAND.whatsappDisplay})
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 7. SLIDE PUTIH: Paket Terbaik Kami (Dengan Foto Asli Jamaah) */}
      <section id="paket" className="bg-white py-12 lg:py-[75px]">
        <div className="mx-auto max-w-[1140px] px-4">
          <div className="text-center">
            <div className="text-[14px] font-bold uppercase tracking-[0.08em] text-[#9C6F00]">
              Program Pilihan
            </div>
            <h2 className="mt-2 text-[32px] font-bold leading-[1.15] text-[#1C1409] lg:text-[45px]">
              Paket Terbaik Kami
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-[#5C4E3C]">
              Seluruh rincian harga, maskapai, hotel, dan fasilitas tertulis transparan dalam teks
              terstruktur — mudah dibaca dan dibandingkan di ponsel maupun desktop.
            </p>
          </div>

          <div className="mt-11 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg, idx) => {
              const dirs = ['left', 'down', 'right'];
              const tabletSpan =
                packages.length % 2 === 1 && idx === packages.length - 1
                  ? 'md:col-span-2 lg:col-span-1'
                  : '';
              const coverSrc = pkg.brochureImage || defaultPkgPhotos[idx % defaultPkgPhotos.length];
              return (
                <Reveal
                  key={pkg.id}
                  direction={dirs[idx % dirs.length]}
                  delay={(idx % 3) * 90}
                  className={tabletSpan}
                >
                  <article className="flex h-full flex-col rounded-[24px] border border-[#E8DEC9] bg-[#FAF7F0] p-5 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                    <div className="relative overflow-hidden rounded-[20px]">
                      {pkg.brochureImage ? (
                        <button
                          type="button"
                          onClick={() => onOpenBrochure && onOpenBrochure(pkg)}
                          className="group relative block w-full"
                        >
                          <img
                            src={pkg.brochureImage}
                            alt={`Brosur ${pkg.title}`}
                            className="h-56 w-full object-cover object-top transition duration-300 group-hover:scale-105"
                          />
                          <span className="absolute bottom-3 right-3 rounded-full bg-[#1C1409]/85 px-3 py-1 text-[11px] font-bold text-[#F9B405]">
                            Lihat Pamflet
                          </span>
                        </button>
                      ) : coverSrc ? (
                        <img
                          src={coverSrc}
                          alt={pkg.title}
                          className="h-48 w-full object-cover"
                        />
                      ) : (
                        <HaramainArtwork variant="kaaba" className="h-48 w-full" />
                      )}
                      <span className="absolute left-3 top-3 rounded-full bg-[#F9B405] px-3 py-1 text-xs font-extrabold text-[#1C1409]">
                        {pkg.badge}
                      </span>
                    </div>

                    <div className="mt-5 flex flex-1 flex-col">
                      <h3 className="text-[22px] font-bold leading-snug text-[#1C1409] sm:text-[25px]">
                        {pkg.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#5C4E3C]">{pkg.subtitle}</p>

                      <ul className="mt-4 space-y-2">
                        {pkg.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm text-[#4A3B28]">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9C6F00]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="my-5 border-t border-dashed border-[#DFD2B8]" />

                      <div className="mt-auto">
                        <div className="text-xs font-semibold text-[#5C4E3C]">
                          {pkg.airline} · {pkg.duration}
                        </div>
                        <div className="mt-1 text-xs text-[#5C4E3C]">{pkg.hotels.madinah}</div>
                        <div className="mt-3 flex items-center justify-between gap-2">
                          <div>
                            <div className="text-[11px] font-bold uppercase text-[#9C6F00]">
                              Mulai Dari
                            </div>
                            <div className="text-xl font-extrabold text-[#9C6F00]">
                              {pkg.startingPriceLabel}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onOpenPackage(pkg)}
                            className="rounded-[25px] bg-[#1C1409] px-5 py-2.5 text-xs font-bold text-[#F9B405] transition hover:bg-[#9C6F00] hover:text-white"
                          >
                            Detail Paket
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. SLIDE DARK ESPRESSO: Stats Counter Strip */}
      <section className="bg-[#1C1409] py-16 text-white">
        <div className="mx-auto grid max-w-[1140px] grid-cols-2 gap-8 px-4 text-center md:grid-cols-4">
          {dynamicStats.map((stat) => (
            <div key={stat.label}>
              <div className="text-4xl font-extrabold text-[#F9B405] sm:text-[45px]">
                <CountUpNumber target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-2 text-xs font-bold uppercase tracking-wider text-white/95 sm:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. SLIDE PUTIH HANGAT: Perbandingan Paket Haji Khusus & Umrah */}
      <section id="pricing" className="bg-[#FAF7F0] py-14 lg:py-[85px]">
        <div className="mx-auto max-w-[1140px] px-4">
          <div className="text-center">
            <div className="text-[14px] font-bold uppercase tracking-[0.08em] text-[#9C6F00]">
              Transparansi Biaya
            </div>
            <h2 className="mt-2 text-[32px] font-bold leading-[1.15] text-[#1C1409] lg:text-[45px]">
              Perbandingan Umrah &amp; Haji Khusus
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-[#5C4E3C]">
              Perbedaan jelas antara program Umrah Plus Thaif, Haji Khusus Antri (5–7 Tahun), dan
              Haji Khusus Langsung Berangkat (Non-Quota).
            </p>
          </div>

          <div className="mt-12 grid items-stretch gap-8 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {pricingPackages.map((pkg) => {
              const isFeatured = pkg.featured;
              return (
                <Reveal
                  key={pkg.id}
                  direction="up"
                  className={isFeatured ? 'mt-6 md:col-span-2 lg:col-span-1 lg:mt-0' : ''}
                >
                  <div
                    className={`relative flex h-full flex-col rounded-[36px] p-6 transition duration-300 hover:-translate-y-2 sm:p-8 lg:rounded-[56px] ${
                      isFeatured
                        ? 'bg-gradient-to-b from-[#6B4A00] via-[#3A2800] to-[#1C1409] text-white shadow-2xl ring-2 ring-[#F9B405]'
                        : 'border border-[#E8DEC9] bg-white text-[#1C1409] shadow-md'
                    }`}
                  >
                    {isFeatured && (
                      <div className="mx-auto -mt-12 mb-4 inline-flex items-center gap-2 rounded-full border border-[#F9B405] bg-[#1C1409] px-5 py-2 text-xs font-extrabold uppercase tracking-wider text-[#F9B405] shadow-lg">
                        <Sparkles className="h-4 w-4" />
                        Program Unggulan Non-Quota
                      </div>
                    )}

                    <div className="text-center">
                      <span
                        className={`text-xs font-bold uppercase tracking-widest ${
                          isFeatured ? 'text-[#F9B405]' : 'text-[#9C6F00]'
                        }`}
                      >
                        {pkg.duration}
                      </span>
                      <h3 className="mt-2 text-2xl font-bold">{pkg.title}</h3>

                      <div
                        className={`mx-auto mt-5 inline-block rounded-[57px] px-7 py-3 ${
                          isFeatured
                            ? 'bg-[#F9B405] text-[#1C1409]'
                            : 'bg-[#FAF7F0] text-[#9C6F00] ring-1 ring-[#E8DEC9]'
                        }`}
                      >
                        <div className="text-2xl font-extrabold">
                          {pkg.startingPriceLabel} <span className="text-sm font-bold">/ Quad</span>
                        </div>
                      </div>
                      <div
                        className={`mt-2 text-xs font-semibold ${
                          isFeatured ? 'text-[#DFCFAF]' : 'text-[#5C4E3C]'
                        }`}
                      >
                        {pkg.dpLabel}
                      </div>
                    </div>

                    <div
                      className={`mt-6 grid grid-cols-3 gap-2 rounded-2xl p-3 text-center text-xs ${
                        isFeatured ? 'bg-[#171005]/70' : 'bg-[#FAF7F0]'
                      }`}
                    >
                      {pkg.rooms.map((r) => (
                        <div key={r.type}>
                          <div className={isFeatured ? 'text-[#DFCFAF]' : 'text-[#5C4E3C]'}>
                            {r.type}
                          </div>
                          <div className="font-extrabold">{r.priceLabel}</div>
                        </div>
                      ))}
                    </div>

                    <ul className="mt-6 flex-1 space-y-3">
                      {pkg.highlights.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm">
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                              isFeatured
                                ? 'bg-[#F9B405] text-[#1C1409]'
                                : 'bg-[#FAF7F0] text-[#9C6F00]'
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          <span className={isFeatured ? 'text-[#EADBC0]' : 'text-[#5C4E3C]'}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 space-y-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectFormPackage(pkg.title);
                          scrollToSection('daftar');
                        }}
                        className={`w-full rounded-[25px] py-3.5 text-sm font-extrabold transition duration-300 ${
                          isFeatured
                            ? 'bg-[#F9B405] text-[#1C1409] hover:bg-white'
                            : 'bg-[#9C6F00] text-white hover:bg-[#F9B405] hover:text-[#1C1409]'
                        }`}
                      >
                        Daftar Sekarang
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenPackage(pkg)}
                        className={`w-full rounded-[25px] py-2.5 text-xs font-bold transition ${
                          isFeatured
                            ? 'text-[#F9B405] hover:underline'
                            : 'text-[#5C4E3C] hover:text-[#1C1409]'
                        }`}
                      >
                        Lihat Syarat, Hotel &amp; Perlengkapan →
                      </button>
                      {pkg.brochureImage && onOpenBrochure && (
                        <button
                          type="button"
                          onClick={() => onOpenBrochure(pkg)}
                          className={`w-full rounded-[25px] border py-2 text-xs font-bold transition ${
                            isFeatured
                              ? 'border-[#F9B405]/45 text-[#F9B405] hover:bg-[#F9B405] hover:text-[#1C1409]'
                              : 'border-[#9C6F00]/35 text-[#9C6F00] hover:bg-[#FAF7F0]'
                          }`}
                        >
                          Lihat Brosur / Pamflet
                        </button>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. SLIDE IMPERIAL GOLD: Promo Strip CTA */}
      <section
        id="promo"
        className="bg-gradient-to-r from-[#5E4100] via-[#9C6F00] to-[#5E4100] py-16 text-center text-white"
      >
        <div className="mx-auto max-w-[1140px] px-4">
          <div className="text-[14px] font-bold uppercase tracking-[0.08em] text-[#FFF3D6]">
            Promo Terbatas 45 Seat / Grup
          </div>
          <h2 className="mt-2 text-[30px] font-semibold leading-tight text-white sm:text-[42px] md:text-[50px] lg:text-[60px]">
            Cek Promo Keberangkatan Terbaru
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-[#FFF3D6]/90">
            Manfaatkan program Umrah Bahagia Plus Thaif <strong>Promo 15 Free 1</strong> untuk
            rombongan keluarga dan majelis taklim.
          </p>
          <div className="mt-7">
            <button
              type="button"
              onClick={() => onOpenPackage(packages[0])}
              className="rounded-[25px] bg-[#1C1409] px-8 py-4 text-base font-extrabold text-[#F9B405] shadow-lg transition hover:bg-white hover:text-[#1C1409]"
            >
              Lihat Promo 15 Free 1
            </button>
          </div>
        </div>
      </section>

      {/* 11. SLIDE PUTIH: Galeri Dokumentasi Asli (7 Foto Terolah) */}
      <PhotoGalleryStrip surface="white" onOpenPortal={onOpenPortal} />

      {/* 12. SLIDE DARK ESPRESSO: Testimoni Video & Kutipan Jamaah */}
      <section className="bg-[#1C1409] py-14 text-white lg:py-[75px]">
        <div className="mx-auto max-w-[1140px] px-4">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="text-[14px] font-bold uppercase tracking-[0.08em] text-[#F9B405]">
                Suara Jamaah
              </div>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.15] text-white lg:text-[45px]">
                Testimoni Video &amp; Kutipan Jamaah
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenVideo(videoTestimonials[0]?.id)}
              className="inline-flex items-center gap-2 rounded-[25px] bg-[#F9B405] px-6 py-3 text-sm font-extrabold text-[#1C1409] transition hover:bg-[#9C6F00] hover:text-white"
            >
              <Play className="h-4 w-4 fill-current" />
              Buka Playlist Video ({videoTestimonials.length})
            </button>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[24px] border border-[#C58F07]/35 bg-[#261B0D] p-8 lg:col-span-7">
              <Quote className="h-10 w-10 text-[#F9B405]" />
              <p className="mt-4 text-xl font-bold leading-relaxed text-white sm:text-2xl">
                &ldquo;{QUOTE_TESTIMONIALS[activeQuoteIdx].quote}&rdquo;
              </p>
              <div className="mt-6 border-t border-[#C58F07]/25 pt-4">
                <div className="text-base font-extrabold text-white">
                  {QUOTE_TESTIMONIALS[activeQuoteIdx].name}
                </div>
                <div className="text-xs font-semibold text-[#F9B405]">
                  {QUOTE_TESTIMONIALS[activeQuoteIdx].role}
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {QUOTE_TESTIMONIALS.map((q, idx) => (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setActiveQuoteIdx(idx)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      idx === activeQuoteIdx
                        ? 'bg-[#F9B405] text-[#1C1409]'
                        : 'bg-[#1C1409] text-[#DFCFAF] hover:bg-[#9C6F00]/40'
                    }`}
                  >
                    {q.origin}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              {videoTestimonials.slice(0, 4).map((vid) => (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => onOpenVideo(vid.id)}
                  className="flex w-full items-center gap-4 rounded-2xl border border-[#C58F07]/30 bg-[#261B0D] p-4 text-left transition hover:border-[#F9B405] hover:bg-[#2F220F]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F9B405] text-[#1C1409]">
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-bold text-white">{vid.title}</div>
                    <div className="text-xs text-[#DFCFAF]">
                      {vid.region} · {vid.duration}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 13. SLIDE PUTIH HANGAT: Kontak, Formulir Pendaftaran & Rekening */}
      <section id="daftar" className="bg-[#FAF7F0] py-14 lg:py-[75px]">
        <div className="mx-auto max-w-[1140px] px-4">
          <div className="grid items-center gap-10 rounded-[32px] border border-[#E8DEC9] bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2">
            <div>
              <div className="text-[14px] font-bold uppercase tracking-[0.08em] text-[#9C6F00]">
                Pendaftaran Resmi
              </div>
              <h2 className="mt-2 text-3xl font-extrabold text-[#1C1409]">
                Formulir Pendaftaran &amp; Jadwal
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C4E3C]">
                Isi formulir konsultasi resmi di samping untuk memilih paket yang diminati. Data Anda
                dapat diteruskan langsung ke WhatsApp admin Makassar untuk konfirmasi seat dan
                rekening resmi.
              </p>
              <div className="mt-6 rounded-2xl border border-[#C58F07]/35 bg-[#FAF7F0] p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#9C6F00]">
                  Layanan Konsultasi CS Makassar
                </div>
                <div className="mt-2 space-y-2 text-sm text-[#1C1409]">
                  <div className="font-semibold">{BRAND.address}</div>
                  <div>
                    <a
                      href={BRAND.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#9C6F00] underline hover:text-[#1C1409]"
                    >
                      <MapPin className="h-3.5 w-3.5" /> Buka Peta Lokasi di Google Maps →
                    </a>
                  </div>
                  <div>
                    WhatsApp: <strong className="text-[#9C6F00]">{BRAND.whatsappDisplay}</strong>
                  </div>
                  <div className="text-xs text-[#5C4E3C]">
                    Seluruh pembayaran resmi hanya melalui rekening atas nama{' '}
                    <strong>PT Al-Bayan Permata Ujas</strong>.
                  </div>
                </div>
              </div>
            </div>

            <RegistrationForm preselectedPackage={selectedFormPackage} variant="light" />
          </div>

          <div
            id="kontak"
            className="mt-10 grid gap-6 rounded-[28px] bg-[#1C1409] p-6 text-white sm:p-8 md:grid-cols-2 lg:grid-cols-3"
          >
            <div className="group flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F9B405] text-[#1C1409] transition duration-300 group-hover:bg-white">
                <MapPin className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold uppercase tracking-wider text-[#F9B405]">
                  Kantor Pusat Makassar
                </div>
                <p className="mt-1 text-sm text-[#EADBC0]">{BRAND.address}</p>
                <a
                  href={BRAND.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-[#F9B405] hover:underline"
                >
                  Lihat Lokasi di Google Maps →
                </a>
              </div>
            </div>

            <div className="group flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F9B405] text-[#1C1409] transition duration-300 group-hover:bg-white">
                <Landmark className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold uppercase tracking-wider text-[#F9B405]">
                  Rekening Resmi PT
                </div>
                <div className="mt-1 space-y-1 text-xs text-[#EADBC0]">
                  {BANK_ACCOUNTS.map((b) => (
                    <div key={b.bank} className="break-all sm:break-normal">
                      <strong className="text-white">{b.badge}:</strong> {b.accountNumber}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="group flex items-start gap-4 md:col-span-2 lg:col-span-1">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F9B405] text-[#1C1409] transition duration-300 group-hover:bg-white">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#F9B405]">
                  Telepon / WhatsApp
                </div>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 block text-lg font-extrabold text-white hover:text-[#F9B405]"
                >
                  {BRAND.phoneDisplay}
                </a>
                <div className="text-xs text-[#DFCFAF]">
                  IG {BRAND.instagram} · YT {BRAND.youtube}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 14. SLIDE PUTIH: FAQ & Berita */}
      <section className="bg-white py-14 lg:py-[75px]">
        <div className="mx-auto max-w-[1140px] px-4">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="text-[14px] font-bold uppercase tracking-[0.08em] text-[#9C6F00]">
                Pusat Informasi
              </div>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.15] text-[#1C1409] lg:text-[42px]">
                Pertanyaan yang Sering Diajukan
              </h2>
              <p className="mt-3 text-base text-[#5C4E3C]">
                Penjelasan seputar izin resmi, perbedaan Haji Khusus Antri vs Langsung, dokumen, dan
                keamanan transaksi.
              </p>
            </div>
            <div className="lg:col-span-7">
              <div className="relative rounded-3xl border border-[#C58F07]/40 bg-[#FAF7F0] p-6">
                <div className="inline-flex items-center gap-2 rounded-[13px] bg-white px-4 py-2 text-xs font-bold text-[#1C1409] shadow-sm">
                  <HeartHandshake className="h-4 w-4 text-[#9C6F00]" />
                  Layanan Ramah &amp; Profesional
                </div>
                <p className="mt-3 text-sm text-[#5C4E3C]">
                  Masih ragu menentukan paket terbaik untuk orang tua atau keluarga? Tim kami siap
                  memberikan simulasi biaya dan jadwal langsung via WhatsApp.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {FAQ_COLUMNS.map((col, colIdx) => {
              const colKey = `col${colIdx}`;
              return (
                <div key={colKey} className="space-y-3">
                  {col.map((item, idx) => {
                    const isOpen = openFaq[colKey] === idx;
                    return (
                      <div
                        key={item.q}
                        className="overflow-hidden rounded-[10px] border-b-2 border-[#9C6F00] bg-[#FAF7F0]"
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() =>
                            setOpenFaq((prev) => ({
                              ...prev,
                              [colKey]: prev[colKey] === idx ? -1 : idx,
                            }))
                          }
                          className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-base font-semibold text-[#1C1409]"
                        >
                          <span>{item.q}</span>
                          <ChevronDown
                            className={`h-5 w-5 shrink-0 text-[#9C6F00] transition duration-300 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="bg-white px-6 py-4 text-sm leading-relaxed text-[#5C4E3C]">
                            {item.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Berita & Dokumentasi Keberangkatan (Warm Cream Slide) */}
      <section id="berita" className="bg-[#FAF7F0] py-14 lg:py-[75px]">
        <div className="mx-auto max-w-[1140px] px-4">
          <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
            <div>
              <div className="text-[14px] font-bold uppercase tracking-[0.08em] text-[#9C6F00]">
                Dokumentasi &amp; Kabar
              </div>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.15] text-[#1C1409] lg:text-[45px]">
                Berita &amp; Keberangkatan Jamaah
              </h2>
            </div>
            {onOpenPortal && (
              <button
                type="button"
                onClick={onOpenPortal}
                className="rounded-[25px] bg-[#1C1409] px-6 py-3 text-xs font-extrabold text-[#F9B405] transition hover:bg-[#9C6F00] hover:text-white"
              >
                Buka Portal Berita &amp; Galeri Grup →
              </button>
            )}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {news.slice(0, 3).map((article, idx) => (
              <article
                key={article.id}
                className={`group flex flex-col overflow-hidden rounded-[14px] border border-[#E8DEC9] bg-white shadow-sm ${
                  idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="overflow-hidden">
                  {article.coverImage ? (
                    <img
                      src={article.coverImage}
                      alt={article.title}
                      className="h-48 w-full object-cover transition duration-400 group-hover:scale-105"
                    />
                  ) : (
                    <HaramainArtwork
                      variant={idx === 0 ? 'kaaba' : idx === 1 ? 'nabawi' : 'thaif'}
                      className="h-48 w-full transition duration-400 group-hover:rotate-2 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#9C6F00]">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{article.date}</span>
                    <span>·</span>
                    <span>{article.location}</span>
                  </div>
                  <h3 className="mt-2 text-[20px] font-extrabold leading-snug text-[#1C1409]">
                    {article.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5C4E3C]">
                    {article.excerpt}
                  </p>
                  <button
                    type="button"
                    onClick={() => (onOpenPortal ? onOpenPortal() : scrollToSection('daftar'))}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#9C6F00] hover:text-[#1C1409]"
                  >
                    Baca di Portal Berita <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 14B. SLIDE DARK ESPRESSO: Daftar Cabang & Perwakilan + Peta Lokasi Kantor Pusat */}
      <BranchesNetworkSlide id="cabang" variant="espresso" />

      {/* 15. Footer */}
      <footer className="border-t border-[#F9B405]/20 bg-[#150F06] text-white">
        <div className="mx-auto grid max-w-[1268px] gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <BrandLogo />
            <p className="mt-4 text-sm leading-relaxed text-[#DFCFAF]">
              {BRAND.legalName} — Penyelenggara Ibadah Umrah ({BRAND.ppiuShort}) &amp; Haji Khusus ({BRAND.pihkShort}) dengan semangat {BRAND.motto}.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-[#F9B405]">
              Paket dan Program
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#EADBC0]">
              {packages.map((pkg) => (
                <li key={pkg.id}>
                  <button
                    type="button"
                    onClick={() => onOpenPackage(pkg)}
                    className="text-left transition hover:text-[#F9B405]"
                  >
                    {pkg.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-[#F9B405]">
              Navigasi &amp; Informasi
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#EADBC0]">
              {[
                ['Tentang Kami', 'tentang'],
                ['Struktur & Visi Misi', 'struktur-visi'],
                ['Perbandingan Harga', 'pricing'],
                ['Daftar Cabang & Maps', 'cabang'],
                ['Berita Keberangkatan', 'berita'],
                ['Formulir Pendaftaran', 'daftar'],
              ].map(([label, target]) => (
                <li key={target}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(target)}
                    className="transition hover:text-[#F9B405]"
                  >
                    {label}
                  </button>
                </li>
              ))}
              {onOpenPortal && (
                <li>
                  <button
                    type="button"
                    onClick={onOpenPortal}
                    className="font-bold text-[#F9B405] transition hover:underline"
                  >
                    Portal Berita &amp; Galeri Grup →
                  </button>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-[#F9B405]">
              Hubungi Kami
            </h4>
            <p className="mt-4 text-sm text-[#EADBC0]">{BRAND.address}</p>
            <a
              href={BRAND.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#F9B405] hover:underline"
            >
              <MapPin className="h-3.5 w-3.5" /> Buka Google Maps Kantor →
            </a>
            <p className="mt-2 text-sm font-bold text-[#F9B405]">WA: {BRAND.phoneDisplay}</p>
            <div className="mt-4 flex items-center gap-3">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram UJAS TOUR"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#F9B405] transition hover:bg-[#F9B405] hover:text-[#1C1409]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={BRAND.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube UJAS TOUR"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#F9B405] transition hover:bg-[#F9B405] hover:text-[#1C1409]"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
        <div className="bg-[#9C6F00] px-4 py-3 text-center text-xs font-semibold text-white">
          © 2026 {BRAND.name} ({BRAND.legalName}). Semua Bisa Bahagia — {BRAND.ppiu} · {BRAND.pihk}.
        </div>
      </footer>
    </div>
  );
}
