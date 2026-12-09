import React, { useMemo, useState } from 'react';
import {
  Building,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Search,
  Users,
} from 'lucide-react';
import { BRANCHES, BRAND, buildWhatsAppUrl } from '../../data/ujastourData';

const ZONE_OPTIONS = [
  'Semua',
  'Sulawesi Selatan',
  'Sulawesi Lainnya',
  'Indonesia Timur',
];

export default function BranchesNetworkSlide({
  id = 'cabang',
  variant = 'white',
}) {
  const [selectedZone, setSelectedZone] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBranchId, setSelectedBranchId] = useState('makassar');

  const isDark = variant === 'espresso';
  const isBento = variant === 'bento';

  const totalMembers = useMemo(
    () => BRANCHES.reduce((acc, b) => acc + b.members.length, 0),
    [],
  );

  const filteredBranches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BRANCHES.filter((b) => {
      const zoneMatch = selectedZone === 'Semua' || b.zone === selectedZone;
      if (!zoneMatch) return false;
      if (!q) return true;
      const hitRegion =
        b.region.toLowerCase().includes(q) || b.province.toLowerCase().includes(q);
      const hitMember = b.members.some(
        (m) =>
          m.name.toLowerCase().includes(q) || m.role.toLowerCase().includes(q),
      );
      return hitRegion || hitMember;
    });
  }, [selectedZone, searchQuery]);

  const activeBranch = useMemo(() => {
    if (filteredBranches.length === 0) return null;
    return (
      filteredBranches.find((b) => b.id === selectedBranchId) || filteredBranches[0]
    );
  }, [filteredBranches, selectedBranchId]);

  const wrapperClass = isDark
    ? 'bg-[#1C1409] text-[#FAF5EB]'
    : isBento
      ? 'bg-white text-[#1C1409] rounded-3xl border border-[#E5DEC9] shadow-sm p-5 sm:p-8 lg:p-10'
      : 'bg-[#FAF7F0] text-[#1C1409] border-y border-[#E5DEC9]';

  const cardSurface = isDark
    ? 'bg-[#261B0D] border-white/12 text-[#FAF5EB]'
    : 'bg-white border-[#E5DEC9] text-[#1C1409] shadow-sm';

  const innerSurface = isDark
    ? 'bg-[#191108] border-white/10 text-[#FAF5EB]'
    : 'bg-[#FAF7F0] border-[#E7DEC8] text-[#1C1409]';

  const mutedText = isDark ? 'text-[#FAF5EB]/70' : 'text-[#6B5D4D]';

  const innerContent = (
    <>
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 sm:mb-10">
        <div>
          <span
            className={`inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full ${
              isDark
                ? 'bg-[#F9B405]/15 text-[#F9B405] border border-[#F9B405]/30'
                : 'bg-[#F9B405]/15 text-[#9C6F00] border border-[#DC9723]/35'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            Kantor Pusat &amp; Jaringan Perwakilan
          </span>
          <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            Daftar Cabang, Perwakilan &amp;{' '}
            <span className={isDark ? 'text-[#F9B405]' : 'text-[#9C6F00]'}>
              Lokasi Kantor Makassar
            </span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
          <span
            className={`px-3 py-1.5 rounded-xl border ${
              isDark
                ? 'bg-[#261B0D] border-white/12 text-[#F9B405]'
                : 'bg-white border-[#E5DEC9] text-[#9C6F00]'
            }`}
          >
            {BRANCHES.length} Wilayah Cabang &amp; Perwakilan
          </span>
          <span
            className={`px-3 py-1.5 rounded-xl border ${
              isDark
                ? 'bg-[#261B0D] border-white/12 text-[#FAF5EB]/85'
                : 'bg-white border-[#E5DEC9] text-[#1C1409]'
            }`}
          >
            {totalMembers} Personil Resmi Terdaftar
          </span>
        </div>
      </div>

      {/* Main Split Grid: Left = Kantor Pusat + Google Maps Embed, Right = Daftar Cabang Interaktif */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Kantor Pusat & Peta Lokasi */}
        <div className={`lg:col-span-5 rounded-3xl border overflow-hidden flex flex-col ${cardSurface}`}>
          <div className="p-6 pb-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p
                  className={`text-[10px] font-extrabold uppercase tracking-[0.2em] ${
                    isDark ? 'text-[#F9B405]' : 'text-[#9C6F00]'
                  }`}
                >
                  Kantor Pusat · Head Office
                </p>
                <h3 className="mt-1 text-xl font-extrabold">{BRAND.legalName}</h3>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-[#9C6F00] text-white text-[10px] font-bold uppercase">
                Makassar
              </span>
            </div>

            <p className={`mt-3 text-xs sm:text-sm leading-relaxed flex items-start gap-2 ${mutedText}`}>
              <MapPin className={`w-4 h-4 shrink-0 mt-0.5 ${isDark ? 'text-[#F9B405]' : 'text-[#9C6F00]'}`} />
              <span>{BRAND.address}</span>
            </p>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={BRAND.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[165px] inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F9B405] to-[#DC9723] text-[#1C1409] px-4 py-2.5 text-xs sm:text-sm font-extrabold hover:brightness-105 transition-all shadow-sm"
              >
                <Navigation className="w-4 h-4" />
                Buka Google Maps
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Assalamualaikum UJAS TOUR, saya ingin menanyakan arah ke Kantor Pusat Makassar / kontak cabang daerah.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors ${
                  isDark
                    ? 'border-white/15 bg-white/5 hover:bg-white/10 text-white'
                    : 'border-[#E5DEC9] bg-[#FAF7F0] hover:bg-[#F3EDE0] text-[#1C1409]'
                }`}
              >
                <MessageCircle className="w-4 h-4 text-[#9C6F00]" />
                {BRAND.whatsappDisplay}
              </a>
            </div>
          </div>

          <div className="relative flex-1 min-h-[260px] sm:min-h-[300px] border-t border-current/10">
            <iframe
              title="Peta Lokasi Kantor Pusat UJAS TOUR Makassar"
              src={BRAND.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[260px] sm:min-h-[300px] border-0"
              allowFullScreen
            />
          </div>
        </div>

        {/* Right: Directory Daftar Cabang & Perwakilan */}
        <div className={`lg:col-span-7 rounded-3xl border p-5 sm:p-7 flex flex-col ${cardSurface}`}>
          {/* Filter + Search */}
          <div className="flex flex-col gap-3 mb-5">
            <div className="relative">
              <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${mutedText}`} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari kota/kabupaten atau nama perwakilan (misal: Makassar, Gowa, Gorontalo)..."
                className={`w-full rounded-xl border pl-10 pr-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#F9B405] ${
                  isDark
                    ? 'bg-[#191108] border-white/15 text-white placeholder:text-white/40'
                    : 'bg-[#FAF7F0] border-[#E5DEC9] text-[#1C1409] placeholder:text-[#8E7F6D]'
                }`}
              />
            </div>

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
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all border ${
                      active
                        ? 'bg-[#9C6F00] text-white border-[#9C6F00]'
                        : isDark
                          ? 'bg-[#191108] border-white/12 text-[#FAF5EB]/75 hover:border-[#F9B405]/50'
                          : 'bg-[#FAF7F0] border-[#E5DEC9] text-[#6B5D4D] hover:border-[#C58F07]'
                    }`}
                  >
                    {zone} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Region Chips Selector */}
          {filteredBranches.length === 0 ? (
            <div className={`rounded-2xl border p-8 text-center text-sm ${innerSurface}`}>
              Tidak ada cabang atau nama perwakilan yang cocok dengan pencarian{' '}
              <span className="font-bold">“{searchQuery}”</span>.
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-5 max-h-52 overflow-y-auto pr-1">
                {filteredBranches.map((branch) => {
                  const isSelected = activeBranch?.id === branch.id;
                  return (
                    <button
                      key={branch.id}
                      type="button"
                      onClick={() => setSelectedBranchId(branch.id)}
                      className={`text-left rounded-xl border p-2.5 sm:p-3 transition-all ${
                        isSelected
                          ? 'bg-[#9C6F00] text-white border-[#9C6F00] shadow-md'
                          : isDark
                            ? 'bg-[#191108] border-white/10 text-[#FAF5EB] hover:border-[#F9B405]/50'
                            : 'bg-[#FAF7F0] border-[#E5DEC9] text-[#1C1409] hover:border-[#C58F07]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs sm:text-sm font-extrabold truncate">
                          {branch.region}
                        </span>
                        {branch.isHQ && (
                          <span
                            className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded ${
                              isSelected
                                ? 'bg-white/20 text-white'
                                : 'bg-[#F9B405] text-[#1C1409]'
                            }`}
                          >
                            PUSAT
                          </span>
                        )}
                      </div>
                      <p
                        className={`text-[10px] mt-0.5 truncate ${
                          isSelected ? 'text-white/80' : mutedText
                        }`}
                      >
                        {branch.province} · {branch.members.length} org
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Active Branch Detail Roster */}
              {activeBranch && (
                <div className={`rounded-2xl border p-4 sm:p-5 flex-1 ${innerSurface}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-current/10">
                    <div>
                      <p
                        className={`text-[10px] font-extrabold uppercase tracking-[0.18em] ${
                          isDark ? 'text-[#F9B405]' : 'text-[#9C6F00]'
                        }`}
                      >
                        {activeBranch.province} · {activeBranch.zone}
                      </p>
                      <h3 className="text-lg sm:text-xl font-extrabold flex items-center gap-2 mt-0.5">
                        <Building className="w-4 h-4 text-[#C58F07]" />
                        Cabang &amp; Perwakilan {activeBranch.region}
                      </h3>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg ${
                        isDark ? 'bg-[#261B0D] text-[#F9B405]' : 'bg-white text-[#9C6F00] border border-[#E5DEC9]'
                      }`}
                    >
                      <Users className="w-3.5 h-3.5" />
                      {activeBranch.members.length} Personil
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-72 overflow-y-auto pr-1">
                    {activeBranch.members.map((member, idx) => {
                      const isLeader =
                        member.role.includes('Kepala') ||
                        member.role.includes('Pembimbing');
                      return (
                        <div
                          key={`${member.name}-${idx}`}
                          className={`rounded-xl border p-3 flex items-start justify-between gap-2 ${
                            isDark
                              ? 'bg-[#261B0D] border-white/10'
                              : 'bg-white border-[#E5DEC9]'
                          }`}
                        >
                          <div className="min-w-0">
                            <span
                              className={`inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md mb-1 ${
                                isLeader
                                  ? 'bg-[#F9B405]/20 text-[#9C6F00]'
                                  : isDark
                                    ? 'bg-white/5 text-[#FAF5EB]/65'
                                    : 'bg-[#FAF7F0] text-[#6B5D4D]'
                              } ${isDark && isLeader ? '!text-[#F9B405]' : ''}`}
                            >
                              {member.role}
                            </span>
                            <p className="text-xs sm:text-sm font-bold leading-snug">
                              {member.name}
                            </p>
                          </div>

                          {member.phone && (
                            <a
                              href={`tel:${member.phone}`}
                              className={`shrink-0 inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold transition-colors ${
                                isDark
                                  ? 'bg-[#191108] text-[#F9B405] hover:bg-[#F9B405] hover:text-[#1C1409]'
                                  : 'bg-[#FAF7F0] text-[#9C6F00] border border-[#E5DEC9] hover:bg-[#9C6F00] hover:text-white'
                              }`}
                              title={`Hubungi ${member.name}`}
                            >
                              <Phone className="w-3 h-3" />
                              <span className="hidden sm:inline">{member.phone}</span>
                            </a>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );

  if (isBento) {
    return (
      <section id={id} className={`scroll-mt-32 ${wrapperClass}`}>
        {innerContent}
      </section>
    );
  }

  return (
    <section id={id} className={`scroll-mt-32 py-16 sm:py-24 px-5 sm:px-8 ${wrapperClass}`}>
      <div className="max-w-7xl mx-auto">{innerContent}</div>
    </section>
  );
}
