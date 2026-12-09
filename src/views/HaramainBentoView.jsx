import { useState } from 'react';
import {
  Calculator,
  Check,
  Copy,
  CheckCircle2,
  AlertCircle,
  Play,
  ShieldCheck,
  MessageCircle,
  ArrowUpRight,
  Plane,
  Building2,
  PackageCheck,
  FileText,
  Sparkles,
  MapPin,
  Instagram,
  Youtube,
  Newspaper,
} from 'lucide-react';
import {
  BRAND,
  BANK_ACCOUNTS,
  ACCREDITATIONS,
  QUOTE_TESTIMONIALS,
  LEADERSHIP,
  SITE_PHOTOS,
  buildWhatsAppUrl,
} from '../data/ujastourData';
import { useUjasContent } from '../context/UjasContentContext';
import { BrandLogo } from '../components/shared/BrandMark';
import { RegistrationForm } from '../components/shared/RegistrationForm';
import { PhotoGalleryStrip } from '../components/shared/PhotoGalleryStrip';
import ProfileStructureSlide from '../components/shared/ProfileStructureSlide';
import BranchesNetworkSlide from '../components/shared/BranchesNetworkSlide';
import sampulUjasImg from '../../assets/sampul-ujas-tour.png';

export function HaramainBentoView({
  onOpenPackage,
  onOpenBrochure,
  onOpenVideo,
  selectedFormPackage,
  onSelectFormPackage,
  onOpenPortal,
}) {
  const { packages, metrics, news, videoTestimonials } = useUjasContent();

  const [estPkgId, setEstPkgId] = useState(packages[0]?.id || 'umrah-thaif');
  const [estRoomType, setEstRoomType] = useState('Quad');
  const [jamaahCount, setJamaahCount] = useState(2);

  const [inspectPkgId, setInspectPkgId] = useState(
    packages[3]?.id || packages[0]?.id || 'haji-langsung'
  );
  const [inspectTab, setInspectTab] = useState('included');
  const [copiedBank, setCopiedBank] = useState('');

  const estPkg = packages.find((p) => p.id === estPkgId) || packages[0];
  const estRoom =
    estPkg.rooms.find((r) => r.type === estRoomType) || estPkg.rooms[0];

  const isThaifPromoEligible =
    estPkg.id === 'umrah-thaif' && jamaahCount >= 15;
  const chargeableCount = isThaifPromoEligible
    ? jamaahCount - Math.floor(jamaahCount / 15)
    : jamaahCount;

  const totalCost = estRoom.priceNum * chargeableCount;

  const formatMoney = (num, currency) => {
    if (currency === 'USD') {
      return `$${num.toLocaleString('en-US')}`;
    }
    return `Rp ${num.toLocaleString('id-ID')}`;
  };

  const totalDpText = (() => {
    if (estPkg.currency === 'USD' && estPkg.dpNumUsd) {
      return `$${(estPkg.dpNumUsd * chargeableCount).toLocaleString('en-US')}`;
    }
    if (estPkg.dpNumIdr) {
      return `Rp ${(estPkg.dpNumIdr * chargeableCount).toLocaleString('id-ID')}`;
    }
    return estPkg.dpLabel;
  })();

  const estimatorWaMessage = `Assalamualaikum UJAS TOUR, saya menghitung estimasi biaya di portal:%0A• Paket: ${estPkg.title}%0A• Tipe Kamar: ${estRoom.type} (${estRoom.priceLabel}/org)%0A• Jumlah Jamaah: ${jamaahCount} orang${isThaifPromoEligible ? ' (Promo 15 Free 1 aktif)' : ''}%0A• Estimasi Total: ${formatMoney(totalCost, estPkg.currency)}%0A• Estimasi DP: ${totalDpText}%0AMohon info ketersediaan seat.`;

  const inspectPkg =
    packages.find((p) => p.id === inspectPkgId) || packages[0];

  const pkgPhotoFallbacks = [
    SITE_PHOTOS.nabawiUmbrellas,
    SITE_PHOTOS.kaabaNight,
    SITE_PHOTOS.bandaraNov2026,
    SITE_PHOTOS.qubaGrup184,
    SITE_PHOTOS.bandaraGrup198,
  ];

  const handleCopyAccount = async (bankName, accNum) => {
    try {
      await navigator.clipboard.writeText(accNum);
      setCopiedBank(bankName);
      setTimeout(() => setCopiedBank(''), 2000);
    } catch {
      setCopiedBank(bankName);
      setTimeout(() => setCopiedBank(''), 2000);
    }
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F6F2E9] text-[#1C1409]">
      {/* Clean White Command Navbar */}
      <header className="sticky top-[44px] z-30 border-b border-[#E6DCC8] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-[64px] max-w-[1320px] items-center justify-between px-4 sm:h-[72px] sm:px-6">
          <BrandLogo darkText />
          <div className="hidden items-center gap-1.5 rounded-full border border-[#E6DCC8] bg-[#FAF7F0] p-1 lg:flex">
            {[
              ['Estimator', 'bento-hero'],
              ['Paket', 'bento-packages'],
              ['Fasilitas', 'bento-inspector'],
              ['Struktur & Visi', 'bento-struktur'],
              ['Cabang & Maps', 'bento-cabang'],
              ['Daftar', 'bento-register'],
            ].map(([label, target]) => (
              <button
                key={target}
                type="button"
                onClick={() => scrollTo(target)}
                className="rounded-full px-4 py-1.5 text-xs font-bold text-[#5C4E3C] transition hover:bg-[#1C1409] hover:text-[#F9B405]"
              >
                {label}
              </button>
            ))}
          </div>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#1C1409] px-4 py-2 text-xs font-extrabold text-[#F9B405] transition hover:bg-[#9C6F00] hover:text-white sm:px-5 sm:py-2.5"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{BRAND.whatsappDisplay}</span>
          </a>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto border-t border-[#EFE7D8] bg-[#FAF7F0] px-4 py-2 lg:hidden">
          {[
            ['Estimator', 'bento-hero'],
            ['5 Paket', 'bento-packages'],
            ['Fasilitas', 'bento-inspector'],
            ['Struktur', 'bento-struktur'],
            ['Cabang & Maps', 'bento-cabang'],
            ['Daftar', 'bento-register'],
          ].map(([label, target]) => (
            <button
              key={target}
              type="button"
              onClick={() => scrollTo(target)}
              className="shrink-0 rounded-full border border-[#E2D6BE] bg-white px-3.5 py-1 text-xs font-bold text-[#1C1409] transition hover:bg-[#1C1409] hover:text-[#F9B405]"
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      <main className="mx-auto max-w-[1320px] space-y-6 px-4 py-6 sm:px-6 lg:py-8">
        {/* BENTO ROW 1: Dark/Gold Hero + White Estimator */}
        <section id="bento-hero" className="grid gap-6 lg:grid-cols-12">
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[24px] bg-gradient-to-br from-[#1C1409] via-[#3A2800] to-[#7D5700] p-5 text-white shadow-xl sm:rounded-[28px] sm:p-8 lg:col-span-7 lg:p-10">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#F9B405]/18 blur-3xl" />

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F9B405] px-3.5 py-1 text-xs font-extrabold text-[#1C1409]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {BRAND.ppiuShort} · {BRAND.pihkShort}
                </span>
                <span className="rounded-full border border-[#F9B405]/35 bg-[#1C1409]/60 px-3.5 py-1 text-xs font-semibold text-[#FFF3D6]">
                  Makassar · Indonesia Timur
                </span>
              </div>

              <h1 className="mt-5 text-[26px] font-extrabold leading-[1.15] tracking-tight sm:mt-6 sm:text-[36px] lg:text-[44px]">
                Rencanakan Ibadah <span className="text-[#F9B405]">Umrah &amp; Haji Khusus</span>{' '}
                Secara Transparan.
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#FFF3D6]/90">
                Hitung estimasi biaya kamar Quad/Triple/Double, bandingkan fasilitas hotel dan
                maskapai, serta cek rekening resmi PT Al-Bayan Permata Ujas dalam satu portal.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#F9B405]/25 bg-[#1C1409]/75 p-4">
                <div className="text-2xl font-extrabold text-[#F9B405]">
                  {metrics.totalJamaah.toLocaleString('id-ID')}+
                </div>
                <div className="mt-0.5 text-xs text-[#DFCFAF]">Jamaah Terberangkatkan</div>
              </div>
              <div className="rounded-2xl border border-[#F9B405]/25 bg-[#1C1409]/75 p-4">
                <div className="text-2xl font-extrabold text-[#F9B405]">
                  {metrics.totalGroups}+
                </div>
                <div className="mt-0.5 text-xs text-[#DFCFAF]">Grup Keberangkatan</div>
              </div>
              <button
                type="button"
                onClick={() => onOpenVideo(videoTestimonials[0]?.id)}
                className="flex items-center justify-between rounded-2xl border border-[#F9B405]/50 bg-[#F9B405] p-4 text-left text-[#1C1409] transition hover:bg-white"
              >
                <div>
                  <div className="text-xs font-extrabold uppercase">Testimoni</div>
                  <div className="text-sm font-bold">{videoTestimonials.length} Video</div>
                </div>
                <Play className="h-6 w-6 fill-current" />
              </button>
            </div>
          </div>

          {/* Right White Cost Estimator Card */}
          <div className="flex flex-col justify-between rounded-[28px] border border-[#E6DCC8] bg-white p-6 shadow-sm sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#9C6F00]">
                  <Calculator className="h-4 w-4" /> Kalkulator Estimasi Biaya
                </span>
                <span className="rounded-full bg-[#FAF7F0] px-3 py-1 text-[11px] font-bold text-[#9C6F00]">
                  Real-time
                </span>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#5C4E3C]">
                    1. Pilih Program Paket
                  </label>
                  <select
                    value={estPkgId}
                    onChange={(e) => setEstPkgId(e.target.value)}
                    className="w-full rounded-xl border border-[#E2D6BE] bg-[#FAF7F0] px-3.5 py-2.5 text-sm font-bold text-[#1C1409] focus:border-[#9C6F00] focus:outline-none"
                  >
                    {packages.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title} ({p.startingPriceLabel})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#5C4E3C]">
                    2. Pilih Tipe Kamar
                  </label>
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                    {estPkg.rooms.map((room) => (
                      <button
                        key={room.type}
                        type="button"
                        onClick={() => setEstRoomType(room.type)}
                        className={`rounded-xl border px-1.5 py-2.5 text-center transition sm:px-3 ${
                          estRoomType === room.type
                            ? 'border-[#1C1409] bg-[#1C1409] text-[#F9B405]'
                            : 'border-[#E2D6BE] bg-[#FAF7F0] text-[#1C1409] hover:border-[#9C6F00]'
                        }`}
                      >
                        <div className="text-xs font-extrabold">{room.type}</div>
                        <div className="text-[10px] opacity-85 sm:text-[11px]">{room.priceLabel}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label className="text-xs font-bold text-[#5C4E3C]">
                      3. Jumlah Jamaah
                    </label>
                    {estPkg.id === 'umrah-thaif' && (
                      <span className="text-[11px] font-bold text-[#9C6F00]">
                        {isThaifPromoEligible
                          ? 'Promo 15 Free 1 Aktif!'
                          : '15 orang = Gratis 1 seat'}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-[#E2D6BE] bg-[#FAF7F0] p-1.5">
                    <button
                      type="button"
                      onClick={() => setJamaahCount((c) => Math.max(1, c - 1))}
                      className="flex h-9 w-11 items-center justify-center rounded-lg bg-white text-lg font-bold text-[#1C1409] shadow-sm hover:bg-[#F9B405]"
                    >
                      -
                    </button>
                    <div className="text-sm font-extrabold text-[#1C1409]">
                      {jamaahCount} Orang{' '}
                      {isThaifPromoEligible && (
                        <span className="text-xs font-bold text-[#9C6F00]">
                          (Bayar {chargeableCount})
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setJamaahCount((c) => Math.min(45, c + 1))}
                      className="flex h-9 w-11 items-center justify-center rounded-lg bg-white text-lg font-bold text-[#1C1409] shadow-sm hover:bg-[#F9B405]"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-[#FAF7F0] p-4 ring-1 ring-[#C58F07]/40">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-bold uppercase text-[#9C6F00]">
                  Estimasi Total Biaya
                </span>
                <span className="text-2xl font-extrabold text-[#1C1409]">
                  {formatMoney(totalCost, estPkg.currency)}
                </span>
              </div>
              <div className="mt-1 flex items-center justify-between text-xs text-[#5C4E3C]">
                <span>Estimasi DP Minimal</span>
                <span className="font-bold text-[#1C1409]">{totalDpText}</span>
              </div>
              {estPkg.currency === 'USD' && estPkg.usdRateRef && (
                <div className="mt-1 text-[11px] text-[#5C4E3C]">
                  ≈ Rp {(totalCost * estPkg.usdRateRef).toLocaleString('id-ID')} (kurs acuan Rp 15.000)
                </div>
              )}

              <a
                href={`https://wa.me/${BRAND.whatsappNumber}?text=${estimatorWaMessage}`}
                target="_blank"
                rel="noreferrer"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#F9B405] py-3 text-xs font-extrabold text-[#1C1409] transition hover:bg-[#9C6F00] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
                Kirim Hasil Estimasi ke WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* White Accreditation Bento Strip */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {ACCREDITATIONS.map((a) => (
            <div
              key={a.code}
              className="flex flex-col items-center justify-center rounded-2xl border border-[#E6DCC8] bg-white px-3 py-3 text-center shadow-xs"
            >
              {a.logo && (
                <img
                  src={a.logo}
                  alt={a.title}
                  className="mb-2 h-8 w-auto object-contain"
                />
              )}
              <div className="text-xs font-extrabold text-[#9C6F00]">{a.code}</div>
              <div className="mt-0.5 text-[10px] text-[#5C4E3C]">{a.title}</div>
            </div>
          ))}
        </div>

        {/* BENTO ROW 2: 5 Packages Bento Grid (White Cards + Featured Gold/Espresso Card) */}
        <section id="bento-packages" className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#9C6F00]">
                Katalog Lengkap
              </span>
              <h2 className="text-2xl font-extrabold text-[#1C1409] sm:text-3xl">
                5 Program Resmi UJAS TOUR
              </h2>
            </div>
            <span className="text-xs font-semibold text-[#5C4E3C]">
              Klik kartu untuk detail dokumen, hotel &amp; syarat
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg, idx) => {
              const dark = pkg.featured;
              const thumb = pkg.brochureImage || pkgPhotoFallbacks[idx % pkgPhotoFallbacks.length];
              return (
                <div
                  key={pkg.id}
                  className={`flex flex-col justify-between rounded-[24px] p-5 transition hover:-translate-y-1 sm:p-6 ${
                    dark
                      ? 'bg-gradient-to-b from-[#6B4A00] via-[#3A2800] to-[#1C1409] text-white shadow-xl ring-2 ring-[#F9B405]'
                      : 'border border-[#E6DCC8] bg-white text-[#1C1409] shadow-xs'
                  }`}
                >
                  <div>
                    <div className="relative mb-4 overflow-hidden rounded-2xl">
                      <img
                        src={thumb}
                        alt={pkg.title}
                        className="h-36 w-full object-cover"
                      />
                      <span
                        className={`absolute left-2.5 top-2.5 rounded-full px-3 py-1 text-[11px] font-extrabold ${
                          dark
                            ? 'bg-[#F9B405] text-[#1C1409]'
                            : 'bg-[#1C1409]/85 text-[#F9B405]'
                        }`}
                      >
                        {pkg.badge}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className={dark ? 'text-[#F9B405]' : 'text-[#9C6F00]'}>
                        {pkg.category}
                      </span>
                      <span className={dark ? 'text-[#DFCFAF]' : 'text-[#5C4E3C]'}>
                        {pkg.duration}
                      </span>
                    </div>

                    <h3 className="mt-1.5 text-xl font-extrabold">{pkg.title}</h3>
                    <p className={`mt-1.5 text-sm ${dark ? 'text-[#DFCFAF]' : 'text-[#5C4E3C]'}`}>
                      {pkg.subtitle}
                    </p>

                    <div
                      className={`mt-4 space-y-1.5 rounded-xl p-3 text-xs ${
                        dark ? 'bg-[#171005]/70 text-[#EADBC0]' : 'bg-[#FAF7F0] text-[#5C4E3C]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Plane className="h-3.5 w-3.5 text-[#F9B405]" />
                        <span>{pkg.airline} ({pkg.route})</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Building2 className="h-3.5 w-3.5 text-[#F9B405]" />
                        <span className="truncate">{pkg.hotels.makkah}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex items-end justify-between border-t border-current/10 pt-4">
                    <div>
                      <div
                        className={`text-[11px] font-bold uppercase ${
                          dark ? 'text-[#F9B405]' : 'text-[#9C6F00]'
                        }`}
                      >
                        Quad / Mulai
                      </div>
                      <div className="text-2xl font-extrabold">{pkg.startingPriceLabel}</div>
                    </div>
                    <div className="flex gap-2">
                      {pkg.brochureImage && onOpenBrochure && (
                        <button
                          type="button"
                          onClick={() => onOpenBrochure(pkg)}
                          className={`inline-flex items-center rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                            dark
                              ? 'border-[#F9B405]/45 text-[#F9B405] hover:bg-white/10'
                              : 'border-[#E2D6BE] text-[#1C1409] hover:bg-[#FAF7F0]'
                          }`}
                        >
                          Brosur
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onOpenPackage(pkg)}
                        className={`inline-flex items-center gap-1 rounded-xl px-4 py-2.5 text-xs font-extrabold transition ${
                          dark
                            ? 'bg-[#F9B405] text-[#1C1409] hover:bg-white'
                            : 'bg-[#1C1409] text-[#F9B405] hover:bg-[#9C6F00] hover:text-white'
                        }`}
                      >
                        Rincian <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* 6th Bento Card: Custom Group CTA */}
            <div className="flex flex-col justify-between rounded-[24px] border border-[#F9B405]/50 bg-gradient-to-br from-[#8A6100] to-[#4D3600] p-6 text-white shadow-lg">
              <div>
                <Sparkles className="h-8 w-8 text-[#F9B405]" />
                <h3 className="mt-4 text-xl font-extrabold text-white">
                  Konsultasi Rombongan &amp; Majelis Taklim
                </h3>
                <p className="mt-2 text-sm text-[#FFF3D6]/90">
                  Ingin berangkat bersama keluarga besar, kantor, atau BKMT daerah (Bone, Gowa,
                  Gorontalo, Poso, Kolaka)? Dapatkan penawaran grup &amp; promo khusus.
                </p>
              </div>
              <a
                href={buildWhatsAppUrl(
                  'Assalamualaikum UJAS TOUR, kami ingin konsultasi keberangkatan rombongan / keluarga.'
                )}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#1C1409] py-3 text-xs font-extrabold text-[#F9B405] transition hover:bg-white hover:text-[#1C1409]"
              >
                <MessageCircle className="h-4 w-4" />
                Hubungi Tim Rombongan
              </a>
            </div>
          </div>
        </section>

        {/* BENTO ROW 3: White Facility Inspector + Dark Copy Bank */}
        <section id="bento-inspector" className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-[28px] border border-[#E6DCC8] bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#9C6F00]">
                  Inspeksi Transparan
                </div>
                <h2 className="text-2xl font-extrabold text-[#1C1409]">
                  Cek Fasilitas, Syarat &amp; Jadwal Paket
                </h2>
              </div>
              <select
                aria-label="Pilih paket untuk dicek fasilitasnya"
                value={inspectPkgId}
                onChange={(e) => setInspectPkgId(e.target.value)}
                className="rounded-xl border border-[#E2D6BE] bg-[#FAF7F0] px-3 py-2 text-xs font-bold text-[#1C1409]"
              >
                {packages.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {[
                ['included', 'Termasuk (Included)', CheckCircle2],
                ['excluded', 'Belum Termasuk', AlertCircle],
                ['docs', 'Dokumen & Syarat', FileText],
                ['rooms', 'Kamar & Jadwal', PackageCheck],
              ].map(([key, label, Icon]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setInspectTab(key)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${
                    inspectTab === key
                      ? 'bg-[#1C1409] text-[#F9B405]'
                      : 'bg-[#FAF7F0] text-[#5C4E3C] hover:bg-[#EFE7D8]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </button>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-[#E8DEC9] bg-[#FAF7F0] p-5">
              {inspectTab === 'included' && (
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {inspectPkg.included.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[#1C1409]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9C6F00]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              {inspectTab === 'excluded' && (
                <ul className="space-y-2.5">
                  {inspectPkg.excluded.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[#5C4E3C]">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#9C6F00]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              {inspectTab === 'docs' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {inspectPkg.documents.map((doc) => (
                      <span
                        key={doc}
                        className="rounded-xl border border-[#E2D6BE] bg-white px-3.5 py-2 text-xs font-bold text-[#1C1409]"
                      >
                        {doc}
                      </span>
                    ))}
                  </div>
                  <div className="text-xs text-[#5C4E3C]">
                    <strong className="text-[#1C1409]">Ketentuan:</strong>{' '}
                    {inspectPkg.terms.join(' ')}
                  </div>
                </div>
              )}
              {inspectTab === 'rooms' && (
                <div className="space-y-4">
                  <div className="grid gap-3 sm:grid-cols-3">
                    {inspectPkg.rooms.map((r) => (
                      <div key={r.type} className="rounded-xl bg-white p-3 text-center shadow-xs">
                        <div className="text-xs font-bold text-[#9C6F00]">{r.type}</div>
                        <div className="mt-1 text-base font-extrabold text-[#1C1409]">
                          {r.priceLabel}
                        </div>
                        <div className="text-[11px] text-[#5C4E3C]">{r.desc}</div>
                      </div>
                    ))}
                  </div>
                  <div className="text-xs text-[#5C4E3C]">
                    <strong className="text-[#1C1409]">Jadwal:</strong>{' '}
                    {inspectPkg.schedules.join(' · ')}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div
            id="bento-banks"
            className="flex flex-col justify-between rounded-[28px] border border-[#F9B405]/35 bg-[#1C1409] p-6 text-white shadow-xl sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#F9B405]">
                Verifikasi Pembayaran Aman
              </div>
              <h2 className="mt-1 text-2xl font-extrabold">
                Rekening Resmi PT Al-Bayan Permata Ujas
              </h2>
              <p className="mt-2 text-xs text-[#DFCFAF]">
                Salin nomor rekening resmi di bawah ini dan pastikan konfirmasi ke WhatsApp{' '}
                {BRAND.whatsappDisplay} sebelum melakukan transfer.
              </p>

              <div className="mt-5 space-y-3">
                {BANK_ACCOUNTS.map((b) => {
                  const isCopied = copiedBank === b.bank;
                  return (
                    <div
                      key={b.bank}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#C58F07]/25 bg-[#261B0D] p-3.5 sm:flex-nowrap sm:p-4"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#F9B405]">{b.bank}</div>
                        <div className="mt-0.5 break-all text-base font-extrabold tracking-wide text-white sm:break-normal sm:text-lg">
                          {b.accountNumber}
                        </div>
                        <div className="text-[11px] text-[#DFCFAF]">{b.altNote}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyAccount(b.bank, b.accountNumber)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#F9B405] px-3.5 py-2 text-xs font-extrabold text-[#1C1409] transition hover:bg-white"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5" /> Tersalin
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" /> Salin
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 rounded-xl bg-[#9C6F00]/30 px-4 py-3 text-xs text-[#F9B405]">
              Direktur Utama: <strong className="text-white">{LEADERSHIP.director}</strong> ·
              Komisaris: <strong className="text-white">{LEADERSHIP.commissioner}</strong>
            </div>
          </div>
        </section>

        {/* BENTO GALLERY SLIDE (White Framed Mosaic) */}
        <div className="overflow-hidden rounded-[28px] border border-[#E6DCC8] bg-white shadow-xs">
          <PhotoGalleryStrip surface="white" onOpenPortal={onOpenPortal} />
        </div>

        {/* BENTO ROW 4: White Testimonials & News Magazine */}
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-[28px] border border-[#E6DCC8] bg-white p-6 shadow-xs sm:p-8 lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#9C6F00]">
                Testimoni Jamaah
              </span>
              <button
                type="button"
                onClick={() => onOpenVideo(videoTestimonials[0]?.id)}
                className="text-xs font-bold text-[#1C1409] underline hover:text-[#9C6F00]"
              >
                Putar Video ({videoTestimonials.length})
              </button>
            </div>
            <div className="mt-4 space-y-3">
              {QUOTE_TESTIMONIALS.map((q) => (
                <div key={q.id} className="rounded-2xl border border-[#EFE7D8] bg-[#FAF7F0] p-4">
                  <p className="text-sm font-semibold text-[#1C1409]">
                    &ldquo;{q.quote}&rdquo;
                  </p>
                  <div className="mt-2 text-xs font-bold text-[#9C6F00]">
                    {q.name} · <span className="text-[#5C4E3C]">{q.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-[#E6DCC8] bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#9C6F00]">
                <Newspaper className="h-4 w-4" /> Arsip Berita &amp; Keberangkatan Terbaru
              </div>
              {onOpenPortal && (
                <button
                  type="button"
                  onClick={onOpenPortal}
                  className="text-xs font-extrabold text-[#1C1409] underline hover:text-[#9C6F00]"
                >
                  Buka Portal Berita &amp; Dokumentasi →
                </button>
              )}
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {news.slice(0, 4).map((article) => (
                <div
                  key={article.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E8DEC9] bg-[#FAF7F0]"
                >
                  {article.coverImage && (
                    <img
                      src={article.coverImage}
                      alt={article.title}
                      className="h-32 w-full object-cover"
                    />
                  )}
                  <div className="p-4">
                    <div className="text-[11px] font-bold text-[#9C6F00]">
                      {article.date} · {article.location}
                    </div>
                    <h3 className="mt-1 text-sm font-extrabold leading-snug text-[#1C1409]">
                      {article.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#5C4E3C]">{article.excerpt}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BENTO STRUCTURE & VISI MISI SLIDE */}
        <ProfileStructureSlide
          id="bento-struktur"
          variant="bento"
          branchesAnchor="#bento-cabang"
        />

        {/* BENTO BRANCHES & MAPS SLIDE */}
        <BranchesNetworkSlide id="bento-cabang" variant="bento" />

        {/* BENTO ROW 5: Dark Registration Command Card */}
        <section
          id="bento-register"
          className="grid gap-8 rounded-[28px] border border-[#F9B405]/35 bg-gradient-to-br from-[#2B1F0D] via-[#1C1409] to-[#4A3300] p-6 text-white shadow-xl sm:p-10 lg:grid-cols-12"
        >
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="aspect-video overflow-hidden rounded-2xl border border-[#F9B405]/40 bg-[#9C6F00] shadow-lg">
                <img
                  src={sampulUjasImg}
                  alt="Sampul Resmi UJAS TOUR — Biro Perjalanan Umrah dan Haji Khusus"
                  className="h-full w-full object-cover"
                />
              </div>
              <h2 className="mt-6 text-3xl font-extrabold">
                Daftarkan Diri &amp; Keluarga Sekarang
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#DFCFAF]">
                Formulir pendaftaran terpadu UJAS TOUR — terhubung langsung ke layanan konsultasi
                Makassar.
              </p>
            </div>
            <div className="mt-6 space-y-2 text-xs text-[#DFCFAF]">
              <a
                href={BRAND.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2 hover:text-[#F9B405]"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F9B405]" />
                <span>{BRAND.address} (Buka Google Maps →)</span>
              </a>
              <div className="flex items-center gap-4 pt-2">
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#F9B405] hover:underline"
                >
                  <Instagram className="h-4 w-4" /> {BRAND.instagram}
                </a>
                <a
                  href={BRAND.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#F9B405] hover:underline"
                >
                  <Youtube className="h-4 w-4" /> {BRAND.youtube}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <RegistrationForm
              preselectedPackage={selectedFormPackage}
              variant="dark"
            />
          </div>
        </section>
      </main>
    </div>
  );
}
