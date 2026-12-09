import { useState } from 'react';
import { X, Play, ExternalLink } from 'lucide-react';
import { BRAND, VIDEO_TESTIMONIALS } from '../../data/ujastourData';

export function VideoLightboxModal({ isOpen, initialVideoId, onClose }) {
  const [selectedId, setSelectedId] = useState(
    initialVideoId || VIDEO_TESTIMONIALS[0].id
  );

  if (!isOpen) return null;

  const activeVideo =
    VIDEO_TESTIMONIALS.find((v) => v.id === selectedId) || VIDEO_TESTIMONIALS[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Video Testimoni Jamaah UJAS TOUR"
    >
      <div
        className="w-full max-w-4xl overflow-hidden rounded-3xl border border-[#DAB96A]/35 bg-[#080808] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#DAB96A]">
              YouTube Playlist · {BRAND.youtube}
            </span>
            <h3 className="text-lg font-bold">{activeVideo.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup video"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-[#DAB96A] hover:text-[#080808]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid lg:grid-cols-5">
          {/* Active Video Stage */}
          <div className="flex flex-col justify-between bg-gradient-to-br from-[#141414] via-[#1B150E] to-[#2F2112] p-6 lg:col-span-3">
            <div className="flex aspect-video flex-col items-center justify-center rounded-2xl border border-[#DAB96A]/30 bg-black/60 p-6 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#DAB96A] text-[#080808] shadow-lg">
                <Play className="ml-1 h-7 w-7 fill-current" />
              </div>
              <div className="text-xs font-semibold uppercase tracking-widest text-[#DAB96A]">
                Asal Jamaah: {activeVideo.region} · Durasi {activeVideo.duration}
              </div>
              <p className="mt-2 max-w-md text-base font-bold text-white">
                {activeVideo.title}
              </p>
              <a
                href={activeVideo.youtubeSearchUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#DAB96A] px-5 py-2.5 text-xs font-bold text-[#080808] transition hover:bg-[#986534] hover:text-white"
              >
                Tonton di YouTube Resmi ({BRAND.youtube})
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <p className="mt-4 text-xs text-white/65">
              Seluruh testimoni berasal dari dokumentasi asli jamaah UJAS TOUR (Grup 158, Rombongan Gorontalo, Poso, Kolaka, dan Makassar).
            </p>
          </div>

          {/* Playlist Selector */}
          <div className="max-h-80 overflow-y-auto border-t border-white/10 p-4 lg:col-span-2 lg:max-h-[420px] lg:border-l lg:border-t-0">
            <div className="mb-3 text-xs font-bold uppercase tracking-wider text-white/60">
              Pilih Testimoni Lainnya ({VIDEO_TESTIMONIALS.length})
            </div>
            <div className="space-y-2">
              {VIDEO_TESTIMONIALS.map((vid) => {
                const isActive = vid.id === activeVideo.id;
                return (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => setSelectedId(vid.id)}
                    className={`flex w-full items-start gap-3 rounded-xl p-3 text-left transition ${
                      isActive
                        ? 'bg-[#DAB96A] text-[#080808]'
                        : 'bg-white/5 text-white hover:bg-white/10'
                    }`}
                  >
                    <Play
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        isActive ? 'text-[#080808]' : 'text-[#DAB96A]'
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold leading-snug">{vid.title}</div>
                      <div
                        className={`mt-1 text-[11px] ${
                          isActive ? 'text-[#080808]/75' : 'text-white/60'
                        }`}
                      >
                        {vid.region} · {vid.duration}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
