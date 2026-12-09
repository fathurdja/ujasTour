import { useEffect, useState } from 'react';
import { X, Play, ExternalLink, Youtube, Instagram, Music2 } from 'lucide-react';
import { BRAND } from '../../data/ujastourData';
import { useUjasContent } from '../../context/UjasContentContext';
import { parseVideoUrl } from '../../utils/videoEmbed';

export function VideoLightboxModal({ isOpen, initialVideoId, onClose }) {
  const { videoTestimonials } = useUjasContent();
  const [selectedId, setSelectedId] = useState(
    initialVideoId || videoTestimonials[0]?.id
  );

  useEffect(() => {
    if (isOpen && initialVideoId) {
      setSelectedId(initialVideoId);
    } else if (isOpen && !selectedId && videoTestimonials[0]) {
      setSelectedId(videoTestimonials[0].id);
    }
  }, [isOpen, initialVideoId, selectedId, videoTestimonials]);

  if (!isOpen || videoTestimonials.length === 0) return null;

  const activeVideo =
    videoTestimonials.find((v) => v.id === selectedId) || videoTestimonials[0];
  const rawUrl = activeVideo.videoUrl || activeVideo.youtubeSearchUrl || '';
  const parsed = parseVideoUrl(rawUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Video Testimoni Jamaah UJAS TOUR"
    >
      <div
        className="w-full max-w-4xl overflow-hidden rounded-3xl border border-[#F9B405]/35 bg-[#1C1409] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#F9B405]">
              {parsed.platform === 'instagram' ? (
                <Instagram className="h-3.5 w-3.5" />
              ) : parsed.platform === 'tiktok' ? (
                <Music2 className="h-3.5 w-3.5" />
              ) : (
                <Youtube className="h-3.5 w-3.5" />
              )}
              {parsed.platform === 'instagram'
                ? `Instagram · ${BRAND.instagram}`
                : parsed.platform === 'tiktok'
                  ? 'TikTok Video · UJAS TOUR'
                  : `YouTube Playlist · ${BRAND.youtube}`}
            </span>
            <h3 className="mt-0.5 text-base font-bold sm:text-lg">{activeVideo.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup video"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-[#F9B405] hover:text-[#1C1409]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid lg:grid-cols-5">
          {/* Active Video Stage */}
          <div className="flex flex-col justify-between bg-gradient-to-br from-[#261B0D] via-[#1B150E] to-[#2F2112] p-4 sm:p-6 lg:col-span-3">
            {parsed.platform === 'youtube' && parsed.embedUrl ? (
              <div className="aspect-video w-full overflow-hidden rounded-2xl border border-[#F9B405]/30 bg-[#150F06]">
                <iframe
                  key={parsed.embedUrl}
                  src={parsed.embedUrl}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            ) : parsed.platform === 'instagram' && parsed.embedUrl ? (
              <div className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-[#F9B405]/30 bg-[#150F06]">
                <iframe
                  key={parsed.embedUrl}
                  src={parsed.embedUrl}
                  title={activeVideo.title}
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                  className="h-[420px] w-full border-0 bg-white"
                />
              </div>
            ) : parsed.platform === 'tiktok' && parsed.embedUrl ? (
              <div className="mx-auto w-full max-w-[340px] overflow-hidden rounded-2xl border border-[#F9B405]/30 bg-[#150F06]">
                <iframe
                  key={parsed.embedUrl}
                  src={parsed.embedUrl}
                  title={activeVideo.title}
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                  className="h-[480px] w-full border-0 bg-[#150F06]"
                />
              </div>
            ) : parsed.platform === 'video' && parsed.embedUrl ? (
              <video
                key={parsed.embedUrl}
                src={parsed.embedUrl}
                controls
                autoPlay
                playsInline
                className="aspect-video w-full rounded-2xl border border-[#F9B405]/30 bg-[#150F06]"
              />
            ) : (
              <div className="flex aspect-video flex-col items-center justify-center rounded-2xl border border-[#F9B405]/30 bg-black/60 p-6 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F9B405] text-[#1C1409] shadow-lg">
                  <Play className="ml-1 h-7 w-7 fill-current" />
                </div>
                <div className="text-xs font-semibold uppercase tracking-widest text-[#F9B405]">
                  {parsed.platform === 'tiktok' ? 'TikTok · ' : ''}
                  Asal Jamaah: {activeVideo.region} · Durasi {activeVideo.duration}
                </div>
                <p className="mt-2 max-w-md text-base font-bold text-white">
                  {activeVideo.title}
                </p>
                <a
                  href={rawUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#F9B405] px-5 py-2.5 text-xs font-bold text-[#1C1409] transition hover:bg-[#9C6F00] hover:text-white"
                >
                  {parsed.platform === 'tiktok' ? 'Buka Video di TikTok' : 'Tonton Video Lengkap'}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-white/65">
              <span>
                {activeVideo.region} · {activeVideo.duration || 'Testimoni Jamaah'}
              </span>
              {rawUrl && (
                <a
                  href={rawUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[#F9B405] hover:underline"
                >
                  Buka Tautan Asli <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>

          {/* Playlist Selector */}
          <div className="max-h-72 overflow-y-auto border-t border-white/10 p-4 lg:col-span-2 lg:max-h-[480px] lg:border-l lg:border-t-0">
            <div className="mb-3 text-xs font-bold uppercase tracking-wider text-white/60">
              Pilih Testimoni ({videoTestimonials.length})
            </div>
            <div className="space-y-2">
              {videoTestimonials.map((vid) => {
                const isActive = vid.id === activeVideo.id;
                const vInfo = parseVideoUrl(vid.videoUrl || vid.youtubeSearchUrl || '');
                return (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => setSelectedId(vid.id)}
                    className={`flex w-full items-start gap-3 rounded-xl p-3 text-left transition ${
                      isActive
                        ? 'bg-[#F9B405] text-[#1C1409]'
                        : 'bg-white/5 text-white hover:bg-white/10'
                    }`}
                  >
                    <Play
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        isActive ? 'text-[#1C1409]' : 'text-[#F9B405]'
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold leading-snug">{vid.title}</div>
                      <div
                        className={`mt-1 text-[11px] ${
                          isActive ? 'text-[#1C1409]/75' : 'text-white/60'
                        }`}
                      >
                        {vid.region} · {vid.duration || 'Video'}
                        {vInfo.platform === 'instagram' && ' · IG'}
                        {vInfo.platform === 'youtube' && ' · YT'}
                        {vInfo.platform === 'tiktok' && ' · TikTok'}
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
