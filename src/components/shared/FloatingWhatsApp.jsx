import { useState } from 'react';
import { MessageCircle, X, ArrowUpRight } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../../data/ujastourData';

const QUICK_TOPICS = [
  {
    label: 'Tanya Jadwal & Seat Umrah Bahagia',
    msg: 'Assalamualaikum UJAS TOUR, mohon info jadwal keberangkatan & sisa seat Paket Umrah Bahagia / Plus Thaif.',
  },
  {
    label: 'Konsultasi Haji Khusus (Antri / Langsung)',
    msg: 'Assalamualaikum UJAS TOUR, saya ingin berkonsultasi mengenai Haji Khusus Antri ($15.500) dan Langsung Berangkat ($19.500).',
  },
  {
    label: 'Cek Rekening Resmi & Persyaratan',
    msg: 'Assalamualaikum UJAS TOUR, mohon konfirmasi rekening resmi PT Al-Bayan Permata Ujas dan syarat dokumen pendaftaran.',
  },
];

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-5 sm:right-5 sm:gap-3">
      {open && (
        <div className="w-[calc(100vw-2rem)] max-w-80 overflow-hidden rounded-3xl border border-[#F9B405]/40 bg-[#080808] text-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-[#F9B405]/25 bg-gradient-to-r from-[#080808] to-[#2B1F11] px-4 py-3.5 sm:px-5 sm:py-4">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#F9B405]">
                CS Resmi {BRAND.name}
              </div>
              <div className="text-sm font-bold text-white">
                WhatsApp {BRAND.whatsappDisplay}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup menu WhatsApp"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#F9B405] hover:text-[#080808]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="space-y-2 p-3.5 sm:p-4">
            <p className="text-xs text-white/75">
              Pilih topik konsultasi agar langsung terhubung ke tim layanan Makassar:
            </p>
            {QUICK_TOPICS.map((topic) => (
              <a
                key={topic.label}
                href={buildWhatsAppUrl(topic.msg)}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-white transition hover:border-[#F9B405] hover:bg-[#F9B405] hover:text-[#080808]"
              >
                <span>{topic.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </a>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Buka konsultasi WhatsApp UJAS TOUR"
        className="group flex h-12 items-center gap-2 rounded-full border-2 border-[#F9B405] bg-[#080808] px-3.5 text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-[#F9B405] hover:text-[#080808] sm:h-[60px] sm:gap-2.5 sm:px-5"
      >
        <MessageCircle className="h-5 w-5 text-[#F9B405] transition group-hover:text-[#080808] sm:h-6 sm:w-6" />
        <span className="text-xs font-bold sm:text-sm">
          <span className="sm:hidden">WA CS</span>
          <span className="hidden sm:inline">Chat WA {BRAND.whatsappDisplay}</span>
        </span>
      </button>
    </div>
  );
}
