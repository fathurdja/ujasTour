import { X, Download, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../data/ujastourData';

export function BrochureLightboxModal({ pkg, onClose }) {
  if (!pkg || !pkg.brochureImage) return null;

  const waMessage = `Assalamualaikum UJAS TOUR, saya melihat brosur/pamflet *${pkg.title}* (${pkg.startingPriceLabel}). Mohon info jadwal dan ketersediaan seat.`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Brosur ${pkg.title}`}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[#DAB96A]/40 bg-[#080808] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#DAB96A]">
              Brosur / Pamflet Resmi
            </div>
            <h3 className="text-base font-extrabold sm:text-lg">{pkg.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup brosur"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#DAB96A] hover:text-[#080808]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto bg-[#141414] p-4 text-center">
          <img
            src={pkg.brochureImage}
            alt={`Brosur ${pkg.title}`}
            className="mx-auto max-h-[68vh] w-auto rounded-2xl object-contain shadow-lg"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-4">
          <a
            href={pkg.brochureImage}
            download={`brosur-${pkg.slug || pkg.id}.jpg`}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-xs font-bold text-white transition hover:border-[#DAB96A] hover:text-[#DAB96A]"
          >
            <Download className="h-4 w-4" />
            Simpan Brosur
          </a>
          <a
            href={buildWhatsAppUrl(waMessage)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#DAB96A] px-5 py-2.5 text-xs font-extrabold text-[#080808] transition hover:bg-[#986534] hover:text-white"
          >
            <MessageCircle className="h-4 w-4" />
            Tanya Paket Ini via WA
          </a>
        </div>
      </div>
    </div>
  );
}
