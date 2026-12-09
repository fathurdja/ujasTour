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
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-[#F9B405]/30 bg-white text-[#141414] shadow-2xl sm:max-h-[90vh] sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Banner */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-[#E8E2D5] bg-[#080808] px-4 py-4 text-white sm:gap-4 sm:px-6 sm:py-5">
          <div>
            <div className="mb-1.5 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#F9B405] px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-[#080808]">
                {pkg.category}
              </span>
              <span className="rounded-full border border-[#F9B405]/50 px-3 py-0.5 text-xs font-semibold text-[#F9B405]">
                {pkg.badge}
              </span>
              <span className="text-xs text-white/70">{pkg.quotaBadge}</span>
            </div>
            <h3 className="text-xl font-extrabold sm:text-2xl">{pkg.title}</h3>
            <p className="mt-1 text-sm text-white/75">{pkg.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal detail paket"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-[#F9B405] hover:text-[#080808]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-6 p-6">
          {/* Quick Specs */}
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#E8E2D5] bg-[#FAFAFA] p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9C6F00]">
                <Plane className="h-4 w-4" /> Maskapai & Rute
              </div>
              <div className="mt-1.5 text-sm font-bold text-[#141414]">{pkg.airline}</div>
              <div className="text-xs text-[#54595F]">{pkg.route} · {pkg.duration}</div>
            </div>
            <div className="rounded-2xl border border-[#E8E2D5] bg-[#FAFAFA] p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9C6F00]">
                <Building2 className="h-4 w-4" /> Hotel Madinah
              </div>
              <div className="mt-1.5 text-sm font-semibold text-[#141414]">{pkg.hotels.madinah}</div>
            </div>
            <div className="rounded-2xl border border-[#E8E2D5] bg-[#FAFAFA] p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9C6F00]">
                <Building2 className="h-4 w-4" /> Hotel Makkah / Rute
              </div>
              <div className="mt-1.5 text-sm font-semibold text-[#141414]">{pkg.hotels.makkah}</div>
            </div>
          </div>

          {/* Room Pricing Breakdown */}
          <div>
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="text-base font-bold text-[#141414]">
                Pilihan Tipe Kamar & Biaya
              </h4>
              <span className="text-xs font-semibold text-[#9C6F00]">
                {pkg.dpLabel} {pkg.idrApproxLabel ? `· ${pkg.idrApproxLabel}` : ''}
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {pkg.rooms.map((room) => (
                <div
                  key={room.type}
                  className="rounded-2xl border border-[#F9B405]/40 bg-[#FBF7EC] p-4 text-center"
                >
                  <div className="text-xs font-bold uppercase tracking-wider text-[#9C6F00]">
                    Kamar {room.type}
                  </div>
                  <div className="mt-1 text-xl font-extrabold text-[#080808]">
                    {room.priceLabel}
                  </div>
                  <div className="mt-0.5 text-xs text-[#54595F]">{room.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Uploaded Brochure / Pamphlet Section */}
          {pkg.brochureImage && (
            <div className="rounded-2xl border border-[#F9B405]/50 bg-[#FBF7EC] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#9C6F00]">
                    Brosur / Pamflet Resmi Paket
                  </div>
                  <p className="text-xs text-[#54595F]">
                    Klik gambar untuk memperbesar atau unduh untuk dibagikan ke keluarga.
                  </p>
                </div>
                <div className="flex gap-2">
                  {onOpenBrochure && (
                    <button
                      type="button"
                      onClick={() => onOpenBrochure(pkg)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#080808] px-3.5 py-1.5 text-xs font-bold text-[#F9B405] hover:bg-[#9C6F00] hover:text-white"
                    >
                      <Maximize2 className="h-3.5 w-3.5" /> Perbesar
                    </button>
                  )}
                  <a
                    href={pkg.brochureImage}
                    download={`brosur-${pkg.slug || pkg.id}.jpg`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#9C6F00] px-3.5 py-1.5 text-xs font-bold text-[#9C6F00] hover:bg-[#9C6F00] hover:text-white"
                  >
                    <Download className="h-3.5 w-3.5" /> Unduh
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenBrochure && onOpenBrochure(pkg)}
                className="mt-3 block w-full overflow-hidden rounded-xl border border-[#E8E2D5] bg-white"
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
          <div className="rounded-2xl border border-[#E8E2D5] bg-[#FAFAFA] p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[#9C6F00]">
              Jadwal Keberangkatan
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {pkg.schedules.map((sch) => (
                <span
                  key={sch}
                  className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#141414] ring-1 ring-[#E8E2D5]"
                >
                  {sch}
                </span>
              ))}
            </div>
          </div>

          {/* Included vs Excluded */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#E8E2D5] p-4">
              <h5 className="mb-2.5 text-sm font-bold text-[#141414]">
                Sudah Termasuk (Included)
              </h5>
              <ul className="space-y-2">
                {pkg.included.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#54595F]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9C6F00]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E8E2D5] p-4">
              <h5 className="mb-2.5 text-sm font-bold text-[#141414]">
                Belum Termasuk (Excluded)
              </h5>
              <ul className="space-y-2">
                {pkg.excluded.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#54595F]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#F9B405]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 border-t border-[#E8E2D5] pt-3">
                <h6 className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9C6F00]">
                  <FileText className="h-3.5 w-3.5" /> Dokumen Persyaratan
                </h6>
                <p className="text-xs leading-relaxed text-[#54595F]">
                  {pkg.documents.join(' · ')}
                </p>
              </div>
            </div>
          </div>

          {/* Terms */}
          {pkg.terms?.length > 0 && (
            <div className="rounded-2xl bg-[#FBF7EC] p-4 text-xs text-[#54595F]">
              <span className="font-bold text-[#141414]">Catatan & Ketentuan: </span>
              {pkg.terms.join(' ')}
            </div>
          )}

          {/* Footer CTA */}
          <div className="flex flex-col gap-3 border-t border-[#E8E2D5] pt-4 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => {
                if (onSelectForForm) onSelectForForm(pkg.title);
                onClose();
              }}
              className="rounded-full border border-[#080808] px-6 py-3 text-sm font-bold text-[#080808] transition hover:bg-[#080808] hover:text-white"
            >
              Isi Formulir Pendaftaran
            </button>
            <a
              href={buildWhatsAppUrl(waMessage)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F9B405] px-6 py-3 text-sm font-bold text-[#080808] transition hover:bg-[#9C6F00] hover:text-white"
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
