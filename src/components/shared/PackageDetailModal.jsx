import { X, CheckCircle2, AlertCircle, Plane, Building2, FileText, MessageCircle, Download, Maximize2 } from 'lucide-react';
import { buildWhatsAppUrl } from '../../data/ujastourData';

export function PackageDetailModal({ pkg, onClose, onSelectForForm, onOpenBrochure }) {
  if (!pkg) return null;

  const waMessage = `Assalamualaikum UJAS TOUR, saya tertarik dengan paket *${pkg.title}* (${pkg.startingPriceLabel}). Mohon info jadwal keberangkatan & ketersediaan seat.`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Detail ${pkg.title}`}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-[#F9B405]/40 bg-[#1F1608] text-[#FFF8E8] shadow-2xl sm:max-h-[90vh] sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Banner */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-[#C58F07]/30 bg-[#171005] px-4 py-4 text-white sm:gap-4 sm:px-6 sm:py-5">
          <div>
            <div className="mb-1.5 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#F9B405] px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-[#1C1409]">
                {pkg.category}
              </span>
              <span className="rounded-full border border-[#F9B405]/50 px-3 py-0.5 text-xs font-semibold text-[#F9B405]">
                {pkg.badge}
              </span>
              <span className="text-xs text-[#DFCFAF]">{pkg.quotaBadge}</span>
            </div>
            <h3 className="text-xl font-extrabold sm:text-2xl">{pkg.title}</h3>
            <p className="mt-1 text-sm text-[#DFCFAF]">{pkg.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal detail paket"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F9B405]/30 bg-[#2D200C] text-white transition hover:bg-[#F9B405] hover:text-[#1C1409]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-6 p-6">
          {/* Quick Specs */}
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#C58F07]/25 bg-[#2A1E0B] p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F9B405]">
                <Plane className="h-4 w-4" /> Maskapai & Rute
              </div>
              <div className="mt-1.5 text-sm font-bold text-white">{pkg.airline}</div>
              <div className="text-xs text-[#DFCFAF]">{pkg.route} · {pkg.duration}</div>
            </div>
            <div className="rounded-2xl border border-[#C58F07]/25 bg-[#2A1E0B] p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F9B405]">
                <Building2 className="h-4 w-4" /> Hotel Madinah
              </div>
              <div className="mt-1.5 text-sm font-semibold text-white">{pkg.hotels.madinah}</div>
            </div>
            <div className="rounded-2xl border border-[#C58F07]/25 bg-[#2A1E0B] p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F9B405]">
                <Building2 className="h-4 w-4" /> Hotel Makkah / Rute
              </div>
              <div className="mt-1.5 text-sm font-semibold text-white">{pkg.hotels.makkah}</div>
            </div>
          </div>

          {/* Room Pricing Breakdown */}
          <div>
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="text-base font-bold text-white">
                Pilihan Tipe Kamar & Biaya
              </h4>
              <span className="text-xs font-semibold text-[#F9B405]">
                {pkg.dpLabel} {pkg.idrApproxLabel ? `· ${pkg.idrApproxLabel}` : ''}
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {pkg.rooms.map((room) => (
                <div
                  key={room.type}
                  className="rounded-2xl border border-[#F9B405]/35 bg-[#33240D] p-4 text-center"
                >
                  <div className="text-xs font-bold uppercase tracking-wider text-[#F9B405]">
                    Kamar {room.type}
                  </div>
                  <div className="mt-1 text-xl font-extrabold text-white">
                    {room.priceLabel}
                  </div>
                  <div className="mt-0.5 text-xs text-[#DFCFAF]">{room.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Uploaded Brochure / Pamphlet Section */}
          {pkg.brochureImage && (
            <div className="rounded-2xl border border-[#F9B405]/45 bg-[#2A1E0B] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#F9B405]">
                    Brosur / Pamflet Resmi Paket
                  </div>
                  <p className="text-xs text-[#DFCFAF]">
                    Klik gambar untuk memperbesar atau unduh untuk dibagikan ke keluarga.
                  </p>
                </div>
                <div className="flex gap-2">
                  {onOpenBrochure && (
                    <button
                      type="button"
                      onClick={() => onOpenBrochure(pkg)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F9B405] px-3.5 py-1.5 text-xs font-bold text-[#1C1409] hover:bg-[#DC9723]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" /> Perbesar
                    </button>
                  )}
                  <a
                    href={pkg.brochureImage}
                    download={`brosur-${pkg.slug || pkg.id}.jpg`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#F9B405]/50 px-3.5 py-1.5 text-xs font-bold text-[#F9B405] hover:bg-[#F9B405] hover:text-[#1C1409]"
                  >
                    <Download className="h-3.5 w-3.5" /> Unduh
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenBrochure && onOpenBrochure(pkg)}
                className="mt-3 block w-full overflow-hidden rounded-xl border border-[#C58F07]/30 bg-[#171005]"
              >
                <img
                  src={pkg.brochureImage}
                  alt={`Brosur ${pkg.title}`}
                  className="mx-auto max-h-80 w-auto object-contain"
                />
              </button>
            </div>
          )}

          {/* Schedules */}
          <div className="rounded-2xl border border-[#C58F07]/25 bg-[#2A1E0B] p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[#F9B405]">
              Jadwal Keberangkatan
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {pkg.schedules.map((sch) => (
                <span
                  key={sch}
                  className="rounded-full bg-[#171005] px-3 py-1 text-xs font-semibold text-[#FFF8E8] ring-1 ring-[#C58F07]/35"
                >
                  {sch}
                </span>
              ))}
            </div>
          </div>

          {/* Included vs Excluded */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#C58F07]/25 bg-[#2A1E0B] p-4">
              <h5 className="mb-2.5 text-sm font-bold text-white">
                Sudah Termasuk (Included)
              </h5>
              <ul className="space-y-2">
                {pkg.included.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#DFCFAF]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F9B405]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#C58F07]/25 bg-[#2A1E0B] p-4">
              <h5 className="mb-2.5 text-sm font-bold text-white">
                Belum Termasuk (Excluded)
              </h5>
              <ul className="space-y-2">
                {pkg.excluded.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#DFCFAF]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#DC9723]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 border-t border-[#C58F07]/25 pt-3">
                <h6 className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F9B405]">
                  <FileText className="h-3.5 w-3.5" /> Dokumen Persyaratan
                </h6>
                <p className="text-xs leading-relaxed text-[#DFCFAF]">
                  {pkg.documents.join(' · ')}
                </p>
              </div>
            </div>
          </div>

          {/* Terms */}
          {pkg.terms?.length > 0 && (
            <div className="rounded-2xl bg-[#33240D] p-4 text-xs text-[#DFCFAF]">
              <span className="font-bold text-[#F9B405]">Catatan & Ketentuan: </span>
              {pkg.terms.join(' ')}
            </div>
          )}

          {/* Footer CTA */}
          <div className="flex flex-col gap-3 border-t border-[#C58F07]/25 pt-4 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => {
                if (onSelectForForm) onSelectForForm(pkg.title);
                onClose();
              }}
              className="rounded-full border border-[#F9B405]/50 px-6 py-3 text-sm font-bold text-[#F9B405] transition hover:bg-[#F9B405] hover:text-[#1C1409]"
            >
              Isi Formulir Pendaftaran
            </button>
            <a
              href={buildWhatsAppUrl(waMessage)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F9B405] px-6 py-3 text-sm font-bold text-[#1C1409] transition hover:bg-[#9C6F00] hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Konsultasi Paket via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
