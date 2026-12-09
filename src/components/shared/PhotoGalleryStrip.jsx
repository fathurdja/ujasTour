import { useState } from 'react';
import { X, Camera, Maximize2 } from 'lucide-react';
import { GALLERY_MOMENTS } from '../../data/ujastourData';

const CATS = ['Semua', 'Tanah Suci', 'Keberangkatan Bandara', 'Manasik'];

export function PhotoGalleryStrip({ surface = 'white', onOpenPortal }) {
  const [cat, setCat] = useState('Semua');
  const [zoomPhoto, setZoomPhoto] = useState(null);

  const items = GALLERY_MOMENTS.filter(
    (item) => cat === 'Semua' || item.category === cat
  );

  const isLight = surface === 'white' || surface === 'cream';
  const bgClass =
    surface === 'cream'
      ? 'bg-[#FAF7F0] text-[#261B0D]'
      : surface === 'white'
        ? 'bg-white text-[#261B0D]'
        : 'bg-[#1C1409] text-[#FFF8E8]';

  return (
    <section className={`py-14 lg:py-[75px] ${bgClass}`}>
      <div className="mx-auto max-w-[1140px] px-4">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#9C6F00]">
              Galeri Dokumentasi Asli
            </div>
            <h2
              className={`mt-1.5 text-[30px] font-extrabold leading-[1.15] lg:text-[42px] ${
                isLight ? 'text-[#1C1409]' : 'text-white'
              }`}
            >
              Momen Ibadah &amp; Keberangkatan Jamaah
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CATS.map((c) => {
              const active = cat === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                    active
                      ? 'bg-[#F9B405] text-[#1C1409]'
                      : isLight
                      ? 'border border-[#E2D6BE] bg-[#FAF6EC] text-[#5C4E3C] hover:border-[#9C6F00]'
                      : 'border border-[#C58F07]/35 bg-[#261B0D] text-[#DFCFAF] hover:border-[#F9B405]'
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Mosaic Grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => {
            const featured = idx === 0 && cat === 'Semua';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setZoomPhoto(item)}
                className={`group relative overflow-hidden rounded-3xl text-left shadow-md transition hover:-translate-y-1 ${
                  featured ? 'sm:col-span-2 sm:row-span-2' : ''
                } ${
                  isLight
                    ? 'border border-[#E8DEC9] bg-[#FAF6EC]'
                    : 'border border-[#C58F07]/30 bg-[#261B0D]'
                }`}
              >
                <div className={featured ? 'h-72 sm:h-full sm:min-h-[380px]' : 'h-52'}>
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1409]/95 via-[#1C1409]/25 to-transparent" />
                <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#1C1409]/70 text-[#F9B405] opacity-0 transition group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#F9B405] px-2.5 py-0.5 text-[10px] font-extrabold text-[#1C1409]">
                    <Camera className="h-3 w-3" /> {item.category}
                  </span>
                  <h3 className={`mt-1.5 font-extrabold leading-snug ${featured ? 'text-lg sm:text-xl' : 'text-sm'}`}>
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#DFCFAF]">{item.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>

        {onOpenPortal && (
          <div className="mt-7 text-center">
            <button
              type="button"
              onClick={onOpenPortal}
              className="rounded-full bg-[#1C1409] px-6 py-3 text-xs font-extrabold text-[#F9B405] transition hover:bg-[#9C6F00] hover:text-white"
            >
              Lihat Album Lengkap Per Grup di Portal Berita →
            </button>
          </div>
        )}
      </div>

      {/* Photo Lightbox */}
      {zoomPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setZoomPhoto(null)}
        >
          <div
            className="max-w-3xl overflow-hidden rounded-3xl border border-[#F9B405]/40 bg-[#1C1409] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#F9B405]">
                  {zoomPhoto.category}
                </span>
                <h4 className="text-base font-extrabold">{zoomPhoto.title}</h4>
              </div>
              <button
                type="button"
                onClick={() => setZoomPhoto(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#F9B405] hover:text-[#1C1409]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src={zoomPhoto.src}
              alt={zoomPhoto.title}
              className="max-h-[72vh] w-full bg-[#150F06] object-contain"
            />
            <div className="px-5 py-3 text-xs text-[#DFCFAF]">{zoomPhoto.subtitle}</div>
          </div>
        </div>
      )}
    </section>
  );
}
