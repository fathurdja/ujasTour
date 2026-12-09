import { useMemo, useState } from 'react';
import {
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Search,
} from 'lucide-react';
import {
  ACCREDITATIONS,
  BRANCHES,
  BRAND,
  SITE_PHOTOS,
  buildWhatsAppUrl,
} from '../../data/ujastourData';
import { BrandLogo } from './BrandMark';

const ZONE_OPTIONS = ['Semua', 'Sulawesi Selatan', 'Sulawesi Lainnya & Timur'];

function toWaHref(phone, region, name) {
  const digits = String(phone || '').replace(/\D/g, '');
  const intl = digits.startsWith('0') ? `62${digits.slice(1)}` : digits;
  const msg = `Assalamualaikum ${name} (Perwakilan UJAS TOUR ${region}), saya ingin konsultasi pendaftaran Umrah / Haji Khusus.`;
  return `https://wa.me/${intl}?text=${encodeURIComponent(msg)}`;
}

function BranchRegionBlock({ branch }) {
  return (
    <div className="break-inside-avoid">
      <div className="mb-2.5 inline-flex items-center gap-2 bg-[#9C6F00] px-3.5 py-1 text-sm font-extrabold uppercase tracking-wide text-white shadow-xs sm:text-base">
        <span>{branch.region}</span>
        {branch.isHQ && (
          <span className="rounded bg-white/20 px-1.5 py-0.5 text-[10px] font-bold tracking-wider">
            PUSAT
          </span>
        )}
      </div>

      <ul className="space-y-1">
        {branch.members.map((member, idx) => (
          <li
            key={`${branch.id}-${member.phone}-${idx}`}
            className="group flex flex-wrap items-center justify-between gap-2 rounded-lg px-1.5 py-0.5 text-[13px] leading-snug text-[#1C1409] transition hover:bg-[#FAF7F0] sm:text-sm"
          >
            <a
              href={`tel:${member.phone}`}
              className="font-medium text-[#1C1409] hover:text-[#9C6F00]"
            >
              <span className="font-semibold tabular-nums">{member.phone}</span>{' '}
              <span>({member.name})</span>
            </a>

            <span className="inline-flex items-center gap-1 opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
              <a
                href={`tel:${member.phone}`}
                title={`Telepon ${member.name}`}
                aria-label={`Telepon ${member.name}`}
                className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#FAF7F0] text-[#9C6F00] hover:bg-[#9C6F00] hover:text-white"
              >
                <Phone className="h-3 w-3" />
              </a>
              <a
                href={toWaHref(member.phone, branch.region, member.name)}
                target="_blank"
                rel="noreferrer"
                title={`WhatsApp ${member.name}`}
                aria-label={`WhatsApp ${member.name}`}
                className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white"
              >
                <MessageCircle className="h-3 w-3" />
              </a>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function BranchesNetworkSlide({ id = 'cabang', variant = 'espresso' }) {
  const [selectedZone, setSelectedZone] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const isDark = variant === 'espresso';
  const kanBadgeLogo = ACCREDITATIONS[0]?.logo;

  const totalMembers = useMemo(
    () => BRANCHES.reduce((acc, b) => acc + b.members.length, 0),
    [],
  );

  const filteredBranches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BRANCHES.filter((b) => {
      if (selectedZone !== 'Semua' && b.zone !== selectedZone) return false;
      if (!q) return true;
      const hitRegion =
        b.region.toLowerCase().includes(q) || b.province.toLowerCase().includes(q);
      const hitMember = b.members.some(
        (m) =>
          m.name.toLowerCase().includes(q) || String(m.phone || '').includes(q),
      );
      return hitRegion || hitMember;
    });
  }, [selectedZone, searchQuery]);

  // Keep exact template left/right column order when viewing unfiltered, or balance columns when filtered
  const { leftBranches, rightBranches } = useMemo(() => {
    if (selectedZone === 'Semua' && !searchQuery.trim()) {
      return {
        leftBranches: filteredBranches.filter((b) => b.column === 'left'),
        rightBranches: filteredBranches.filter((b) => b.column === 'right'),
      };
    }
    const left = [];
    const right = [];
    filteredBranches.forEach((b, i) => {
      if (i % 2 === 0) left.push(b);
      else right.push(b);
    });
    return { leftBranches: left, rightBranches: right };
  }, [filteredBranches, selectedZone, searchQuery]);

  return (
    <section
      id={id}
      className={`scroll-mt-24 py-14 sm:py-20 px-4 sm:px-6 ${
        isDark ? 'bg-[#1C1409] text-white' : 'bg-[#FAF7F0] text-[#1C1409]'
      }`}
    >
      <div className="mx-auto max-w-[1140px]">
        {/* Section Eyebrow */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F9B405]/35 bg-[#F9B405]/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F9B405]">
              <MapPin className="h-3.5 w-3.5" />
              Cabang, Perwakilan &amp; Kantor Pusat
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl">
              Daftar Cabang &amp; Perwakilan Resmi{' '}
              <span className="text-[#F9B405]">UJAS TOUR</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-bold">
            <span className="rounded-xl border border-[#F9B405]/30 bg-[#261B0D] px-3.5 py-1.5 text-[#F9B405]">
              {BRANCHES.length} Kota &amp; Kabupaten
            </span>
            <span className="rounded-xl border border-white/15 bg-[#261B0D] px-3.5 py-1.5 text-[#FAF5EB]">
              {totalMembers} Perwakilan Aktif
            </span>
          </div>
        </div>

        {/* Main Template Card matching official design */}
        <div className="overflow-hidden rounded-[28px] border border-[#C58F07]/45 bg-white text-[#1C1409] shadow-2xl sm:rounded-[34px]">
          {/* Template Photo Header Strip */}
          <div className="relative min-h-[155px] overflow-hidden bg-white sm:min-h-[210px]">
            <img
              src={SITE_PHOTOS.manasikSeminar}
              alt="Keluarga Besar dan Perwakilan Resmi UJAS TOUR"
              className="absolute inset-0 h-full w-full object-cover object-center opacity-40"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white via-white/75 to-white/20" />

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 px-5 pt-5 pb-12 sm:px-10 sm:pt-7 sm:pb-16">
              <div>
                <BrandLogo darkText />
                <div className="mt-1 pl-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#5C4E3C] sm:text-[11px]">
                  Melayani Umrah dan Haji Khusus
                </div>
              </div>

              {kanBadgeLogo && (
                <div className="rounded-2xl border border-[#E8DEC9] bg-white/95 px-3 py-1.5 shadow-sm backdrop-blur-xs">
                  <img
                    src={kanBadgeLogo}
                    alt="Akreditasi A Kemenag & Komite Akreditasi Nasional KAN"
                    className="h-9 w-auto object-contain sm:h-12"
                  />
                </div>
              )}
            </div>
          </div>

          {/* White Overlapping Sheet */}
          <div className="relative z-20 -mt-7 rounded-t-[28px] bg-white px-5 pb-8 pt-6 shadow-[0_-10px_30px_rgba(28,20,9,0.08)] sm:-mt-9 sm:rounded-t-[36px] sm:px-10 sm:pb-12 sm:pt-8 lg:px-14">
            {/* Search & Filter Toolbar */}
            <div className="mb-8 flex flex-col gap-3 border-b border-[#EFE7D8] pb-5 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap gap-2">
                {ZONE_OPTIONS.map((zone) => {
                  const active = selectedZone === zone;
                  const count =
                    zone === 'Semua'
                      ? BRANCHES.length
                      : BRANCHES.filter((b) => b.zone === zone).length;
                  return (
                    <button
                      key={zone}
                      type="button"
                      onClick={() => setSelectedZone(zone)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                        active
                          ? 'border-[#9C6F00] bg-[#9C6F00] text-white'
                          : 'border-[#E5DEC9] bg-[#FAF7F0] text-[#5C4E3C] hover:border-[#C58F07] hover:text-[#1C1409]'
                      }`}
                    >
                      {zone} ({count})
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full md:w-80">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9C6F00]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari kota, nama perwakilan, atau nomor..."
                  className="w-full rounded-full border border-[#E5DEC9] bg-[#FAF7F0] py-2 pl-10 pr-4 text-xs text-[#1C1409] placeholder:text-[#8E7F6D] focus:border-[#9C6F00] focus:outline-none"
                />
              </div>
            </div>

            {/* Signature 2-Column Directory matching official template */}
            {filteredBranches.length === 0 ? (
              <div className="rounded-2xl border border-[#EFE7D8] bg-[#FAF7F0] p-8 text-center text-sm text-[#5C4E3C]">
                Tidak ada perwakilan atau cabang yang cocok dengan pencarian{' '}
                <span className="font-bold text-[#1C1409]">“{searchQuery}”</span>.
              </div>
            ) : (
              <div className="grid gap-8 md:grid-cols-2 lg:gap-16">
                <div className="space-y-7">
                  {leftBranches.map((branch) => (
                    <BranchRegionBlock key={branch.id} branch={branch} />
                  ))}
                </div>
                <div className="space-y-7">
                  {rightBranches.map((branch) => (
                    <BranchRegionBlock key={branch.id} branch={branch} />
                  ))}
                </div>
              </div>
            )}

            {/* Integrated Kantor Pusat Makassar & Google Maps Section */}
            <div className="mt-10 grid gap-5 rounded-3xl border border-[#E5DEC9] bg-[#FAF7F0] p-5 sm:p-6 lg:grid-cols-12">
              <div className="flex flex-col justify-between gap-4 lg:col-span-5">
                <div>
                  <span className="inline-block bg-[#1C1409] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#F9B405]">
                    Kantor Pusat Makassar
                  </span>
                  <h3 className="mt-2.5 text-lg font-extrabold text-[#1C1409] sm:text-xl">
                    {BRAND.legalName}
                  </h3>
                  <p className="mt-2 flex items-start gap-2 text-xs leading-relaxed text-[#5C4E3C] sm:text-sm">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9C6F00]" />
                    <span>{BRAND.address}</span>
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={BRAND.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 min-w-[165px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F9B405] to-[#DC9723] px-4 py-2.5 text-xs font-extrabold text-[#1C1409] shadow-xs transition hover:brightness-105"
                  >
                    <Navigation className="h-4 w-4" />
                    Buka Google Maps Kantor
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      'Assalamualaikum UJAS TOUR, saya ingin menanyakan alamat Kantor Pusat Makassar / kontak cabang terdekat.',
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5DEC9] bg-white px-4 py-2.5 text-xs font-bold text-[#1C1409] transition hover:border-[#9C6F00] hover:text-[#9C6F00]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#9C6F00]" />
                    {BRAND.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#E5DEC9] bg-white lg:col-span-7">
                <iframe
                  title="Peta Lokasi Kantor Pusat UJAS TOUR Makassar"
                  src={BRAND.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[220px] w-full border-0 sm:h-[250px]"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
