import React, { useState } from 'react';
import {
  Award,
  Building2,
  CheckCircle2,
  Compass,
  Crown,
  GitBranch,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { BRANCHES, LEADERSHIP, SITE_PHOTOS } from '../../data/ujastourData';

export default function ProfileStructureSlide({
  id = 'struktur-visi',
  variant = 'white',
  branchesAnchor = '#cabang',
}) {
  const [activePillarTab, setActivePillarTab] = useState('motto');
  const isDark = variant === 'espresso';
  const isBento = variant === 'bento';

  const sectionBg = isDark
    ? 'bg-[#22180C] text-[#FAF5EB] border-y border-white/10'
    : isBento
      ? 'bg-white text-[#1C1409] rounded-3xl border border-[#E5DEC9] shadow-sm p-5 sm:p-8 lg:p-10'
      : 'bg-white text-[#1C1409] border-y border-[#ECE6D8]';

  const cardSurface = isDark
    ? 'bg-[#2C1F10] border-white/12 text-[#FAF5EB]'
    : 'bg-[#FAF7F0] border-[#E7DEC8] text-[#1C1409]';

  const mutedText = isDark ? 'text-[#FAF5EB]/70' : 'text-[#6B5D4D]';
  const subCardSurface = isDark
    ? 'bg-[#191108] border-white/10 text-[#FAF5EB]'
    : 'bg-white border-[#E7DEC8] text-[#1C1409]';

  const mottoIcons = [Sparkles, Compass, ShieldCheck];
  const valueIcons = [ShieldCheck, HeartHandshake, Award];

  const innerContent = (
    <>
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-9 sm:mb-11">
        <div>
          <span
            className={`inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full ${
              isDark
                ? 'bg-[#F9B405]/15 text-[#F9B405] border border-[#F9B405]/30'
                : 'bg-[#F9B405]/15 text-[#9C6F00] border border-[#DC9723]/35'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            Profil Perusahaan &amp; Tata Kelola
          </span>
          <h2 className="mt-3 text-2xl sm:text-4xl lg:text-[40px] font-extrabold tracking-tight leading-[1.12]">
            Visi, Misi, Nilai Perusahaan &amp;{' '}
            <span className={isDark ? 'text-[#F9B405]' : 'text-[#9C6F00]'}>
              Struktur Organisasi
            </span>
          </h2>
        </div>
        <p className={`text-sm sm:text-base max-w-xl leading-relaxed ${mutedText}`}>
          Komitmen tata kelola resmi PT Al-Bayan Permata Ujas dalam menghadirkan layanan Umrah
          dan Haji Khusus yang amanah, nyaman, dan penuh penghayatan ibadah.
        </p>
      </div>

      {/* Part 1: Visi, Misi + Motto Layanan & Corporate Value */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 mb-10 sm:mb-12">
        {/* Visi & 3 Misi */}
        <div
          className={`lg:col-span-7 rounded-3xl border p-6 sm:p-8 flex flex-col justify-between gap-6 ${cardSurface}`}
        >
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#F9B405] to-[#9C6F00] flex items-center justify-center text-[#1C1409] shrink-0">
                <Compass className="w-4 h-4" />
              </div>
              <div>
                <p
                  className={`text-[10px] font-extrabold uppercase tracking-[0.22em] ${
                    isDark ? 'text-[#F9B405]' : 'text-[#9C6F00]'
                  }`}
                >
                  Visi UJAS TOUR
                </p>
                <p className={`text-xs font-medium ${mutedText}`}>Arah Utama Penyelenggaraan Ibadah</p>
              </div>
            </div>
            <blockquote
              className={`text-lg sm:text-xl font-bold leading-snug tracking-tight pl-4 border-l-4 border-[#F9B405] ${
                isDark ? 'text-white' : 'text-[#1C1409]'
              }`}
            >
              “{LEADERSHIP.visi}”
            </blockquote>
          </div>

          <div>
            <p
              className={`text-[11px] font-extrabold uppercase tracking-[0.2em] mb-3 ${
                isDark ? 'text-[#F9B405]' : 'text-[#9C6F00]'
              }`}
            >
              3 Misi Perusahaan
            </p>
            <div className="space-y-2.5">
              {LEADERSHIP.misi.map((misiText, idx) => (
                <div
                  key={idx}
                  className={`rounded-2xl border p-3.5 sm:p-4 flex items-start gap-3 ${subCardSurface}`}
                >
                  <span className="w-7 h-7 rounded-lg bg-[#9C6F00] text-white text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-[#FAF5EB]/85' : 'text-[#3F3427]'}`}>
                    {misiText}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Motto Layanan & Corporate Value Switcher + Preview */}
        <div className={`lg:col-span-5 rounded-3xl border p-6 sm:p-8 flex flex-col justify-between gap-5 ${cardSurface}`}>
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div
                className={`inline-flex p-1 rounded-xl border ${
                  isDark ? 'bg-[#171007] border-white/10' : 'bg-white border-[#E5DEC9]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActivePillarTab('motto')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    activePillarTab === 'motto'
                      ? 'bg-[#9C6F00] text-white'
                      : isDark
                        ? 'text-[#FAF5EB]/70 hover:text-white'
                        : 'text-[#6B5D4D] hover:text-[#1C1409]'
                  }`}
                >
                  Motto Layanan (NYATA)
                </button>
                <button
                  type="button"
                  onClick={() => setActivePillarTab('values')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    activePillarTab === 'values'
                      ? 'bg-[#9C6F00] text-white'
                      : isDark
                        ? 'text-[#FAF5EB]/70 hover:text-white'
                        : 'text-[#6B5D4D] hover:text-[#1C1409]'
                  }`}
                >
                  Corporate Value
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {(activePillarTab === 'motto'
                ? LEADERSHIP.serviceMotto
                : LEADERSHIP.corporateValues
              ).map((item, idx) => {
                const IconComp =
                  activePillarTab === 'motto'
                    ? mottoIcons[idx % mottoIcons.length]
                    : valueIcons[idx % valueIcons.length];
                return (
                  <div
                    key={item.label}
                    className={`rounded-2xl border p-4 transition-all ${subCardSurface}`}
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <span className="w-7 h-7 rounded-lg bg-[#F9B405]/20 text-[#9C6F00] flex items-center justify-center shrink-0">
                        <IconComp className={`w-4 h-4 ${isDark ? 'text-[#F9B405]' : 'text-[#9C6F00]'}`} />
                      </span>
                      <h3 className="text-sm sm:text-base font-extrabold">{item.label}</h3>
                    </div>
                    <p className={`text-xs sm:text-[13px] leading-relaxed ${mutedText}`}>
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            className={`rounded-2xl border overflow-hidden flex items-center gap-3 p-3 ${
              isDark ? 'bg-[#191108] border-white/10' : 'bg-white border-[#E5DEC9]'
            }`}
          >
            <img
              src={SITE_PHOTOS.manasikPodium}
              alt="Direktur Utama UJAS TOUR memimpin bimbingan jamaah"
              className="w-16 h-16 rounded-xl object-cover shrink-0"
              loading="lazy"
            />
            <div className="min-w-0">
              <p className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-[#F9B405]' : 'text-[#9C6F00]'}`}>
                Integritas Kepemimpinan
              </p>
              <p className="text-xs font-bold truncate">{LEADERSHIP.director}</p>
              <p className={`text-[11px] truncate ${mutedText}`}>
                Integrity · Friendly · Professional
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Part 2: Bagan Struktur Organisasi Resmi */}
      <div className={`rounded-3xl border p-5 sm:p-8 lg:p-10 ${cardSurface}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7 pb-5 border-b border-current/10">
          <div>
            <span
              className={`inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] ${
                isDark ? 'text-[#F9B405]' : 'text-[#9C6F00]'
              }`}
            >
              <GitBranch className="w-3.5 h-3.5" />
              Struktur Organisasi Resmi
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold mt-1">
              PT. Al-Bayan Permata Ujas
            </h3>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full self-start sm:self-auto ${
              isDark
                ? 'bg-[#191108] border border-white/10 text-[#FAF5EB]/80'
                : 'bg-white border border-[#E5DEC9] text-[#6B5D4D]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-[#9C6F00]" />
            Manajemen Pusat &amp; {BRANCHES.length} Daerah Perwakilan
          </span>
        </div>

        {/* Organizational Tree Hierarchy */}
        <div className="flex flex-col items-center">
          {/* Tier 1: Komisaris */}
          <div className="w-full max-w-sm rounded-2xl border-2 border-[#C58F07] bg-gradient-to-br from-[#9C6F00] to-[#785400] text-white px-5 py-4 text-center shadow-lg">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#F9B405] flex items-center justify-center gap-1.5">
              <Crown className="w-3.5 h-3.5" />
              {LEADERSHIP.commissionerRole}
            </p>
            <p className="mt-1 text-base sm:text-lg font-extrabold">{LEADERSHIP.commissioner}</p>
          </div>

          {/* Connector Line */}
          <div className="w-0.5 h-6 bg-[#C58F07]/70" />

          {/* Tier 2: Direktur */}
          <div
            className={`w-full max-w-md rounded-2xl border-2 px-5 py-4 text-center shadow-md ${
              isDark
                ? 'bg-[#191108] border-[#F9B405] text-white'
                : 'bg-white border-[#9C6F00] text-[#1C1409]'
            }`}
          >
            <p
              className={`text-[10px] font-extrabold uppercase tracking-[0.22em] ${
                isDark ? 'text-[#F9B405]' : 'text-[#9C6F00]'
              }`}
            >
              {LEADERSHIP.directorRole}
            </p>
            <p className="mt-1 text-base sm:text-xl font-extrabold">{LEADERSHIP.director}</p>
          </div>

          {/* Connector Branch into 5 Divisions */}
          <div className="w-0.5 h-6 bg-[#C58F07]/70" />
          <div className="hidden lg:block w-[82%] h-0.5 bg-[#C58F07]/50" />

          {/* Tier 3: 5 Divisions Grid */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 mt-3 lg:mt-0">
            {LEADERSHIP.team.map((member, idx) => (
              <div key={member.role} className="flex flex-col items-center">
                <div className="hidden lg:block w-0.5 h-5 bg-[#C58F07]/50" />
                <div
                  className={`w-full h-full rounded-2xl border p-4 text-center flex flex-col justify-between transition-all ${
                    isDark
                      ? 'bg-[#191108] border-white/12 hover:border-[#F9B405]/50'
                      : 'bg-white border-[#E5DEC9] hover:border-[#C58F07]'
                  }`}
                >
                  <div>
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-[11px] font-extrabold mb-2 ${
                        isDark ? 'bg-[#F9B405]/15 text-[#F9B405]' : 'bg-[#FAF7F0] text-[#9C6F00] border border-[#E5DEC9]'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <p
                      className={`text-[10px] font-extrabold uppercase tracking-[0.14em] leading-snug ${
                        isDark ? 'text-[#F9B405]' : 'text-[#9C6F00]'
                      }`}
                    >
                      {member.role}
                    </p>
                  </div>
                  {Array.isArray(member.names) && member.names.length > 0 ? (
                    <div className="mt-2.5 space-y-1 text-sm font-bold leading-snug">
                      {member.names.map((personName) => (
                        <p key={personName}>{personName}</p>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-2.5 text-sm font-bold leading-snug">{member.name}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Connector to Tier 4: Cabang & Perwakilan */}
          <div className="w-0.5 h-6 bg-[#C58F07]/50 mt-2" />
          <a
            href={branchesAnchor}
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById(branchesAnchor.replace('#', ''))
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className={`group inline-flex flex-wrap items-center justify-center gap-2.5 rounded-2xl border px-5 py-3.5 text-center transition-all ${
              isDark
                ? 'bg-[#191108] border-[#F9B405]/35 hover:bg-[#F9B405] hover:text-[#1C1409]'
                : 'bg-[#FAF7F0] border-[#C58F07] text-[#1C1409] hover:bg-[#9C6F00] hover:text-white'
            }`}
          >
            <Users className="w-4 h-4 shrink-0 text-[#C58F07] group-hover:text-current" />
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider">
              Cabang &amp; Perwakilan ({BRANCHES.length} Daerah di Indonesia)
            </span>
            <span className="text-[11px] font-semibold opacity-75">→ Lihat Daftar Perwakilan</span>
          </a>
        </div>
      </div>
    </>
  );

  if (isBento) {
    return (
      <section id={id} className={`scroll-mt-32 ${sectionBg}`}>
        {innerContent}
      </section>
    );
  }

  return (
    <section id={id} className={`scroll-mt-32 py-16 sm:py-24 px-5 sm:px-8 ${sectionBg}`}>
      <div className="max-w-7xl mx-auto">{innerContent}</div>
    </section>
  );
}
