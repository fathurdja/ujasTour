import { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Search,
  Newspaper,
  BookOpen,
  Camera,
  Play,
  Users,
  X,
  ExternalLink,
  MessageCircle,
  Plane,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../../data/ujastourData';
import { useUjasContent } from '../../context/UjasContentContext';
import { BrandLogo, HaramainArtwork } from '../shared/BrandMark';
import { parseVideoUrl } from '../../utils/videoEmbed';

const TABS = [
  { id: 'all', label: 'Semua Konten', icon: Newspaper },
  { id: 'news', label: 'Berita', icon: Newspaper },
  { id: 'articles', label: 'Artikel Edukasi', icon: BookOpen },
  { id: 'groups', label: 'Dokumentasi Grup (Foto & Video)', icon: Camera },
];

export function NewsPortalView({ onBackToSite }) {
  const { news, articles, groupDocs, metrics } = useUjasContent();
  const [activeTab, setActiveTab] = useState('all');
  const [query, setQuery] = useState('');
  const [readingItem, setReadingItem] = useState(null);
  const [activeGroupModal, setActiveGroupModal] = useState(null);

  const q = query.trim().toLowerCase();

  const filteredNews = news.filter(
    (n) =>
      !q ||
      n.title.toLowerCase().includes(q) ||
      n.location.toLowerCase().includes(q) ||
      n.category.toLowerCase().includes(q)
  );

  const filteredArticles = articles.filter(
    (a) =>
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q) ||
      a.author.toLowerCase().includes(q)
  );

  const filteredGroups = groupDocs.filter(
    (g) =>
      !q ||
      g.groupCode.toLowerCase().includes(q) ||
      g.programName.toLowerCase().includes(q) ||
      g.description.toLowerCase().includes(q)
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAF7F0] text-[#1C1409]">
      {/* Portal Navbar */}
      <header className="sticky top-[44px] z-30 border-b border-[#C58F07]/25 bg-[#1C1409]/95 text-white backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1300px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#F9B405]/30 bg-[#261B0D] px-3.5 py-2 text-xs font-bold text-white transition hover:border-[#F9B405] hover:text-[#F9B405]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Kembali ke Website</span>
              <span className="sm:hidden">Web</span>
            </button>
            <BrandLogo compact />
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F9B405] px-4 py-2 text-xs font-extrabold text-[#1C1409] transition hover:bg-[#9C6F00] hover:text-white"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Konsultasi WA</span>
            </a>
          </div>
        </div>
      </header>

      {/* Portal Hero Banner */}
      <section className="border-b border-[#C58F07]/25 bg-gradient-to-br from-[#2B1D05] via-[#6D4D00] to-[#9C6F00] px-4 py-10 text-white sm:px-6 lg:py-14">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#F9B405]/50 bg-[#1C1409]/55 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#F9B405]">
                Portal Resmi Informasi &amp; Dokumentasi
              </span>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-[42px]">
                Portal Berita, Artikel &amp; Galeri Keberangkatan{' '}
                <span className="text-[#F9B405]">UJAS TOUR</span>
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#FFF3D6]/90 sm:text-base">
                Ikuti kabar pelepasan jamaah, panduan manasik ibadah, serta dokumentasi foto dan
                video per grup keberangkatan menuju Tanah Suci.
              </p>
            </div>

            {/* Live Dynamic Counters */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-5 lg:grid-cols-2">
              <div className="rounded-2xl border border-[#F9B405]/35 bg-[#1C1409]/80 p-4">
                <div className="text-2xl font-extrabold text-[#F9B405]">
                  {metrics.totalJamaah.toLocaleString('id-ID')}+
                </div>
                <div className="text-xs text-[#DFCFAF]">Jamaah Diberangkatkan</div>
              </div>
              <div className="rounded-2xl border border-[#F9B405]/35 bg-[#1C1409]/80 p-4">
                <div className="text-2xl font-extrabold text-[#F9B405]">
                  {metrics.totalGroups}+
                </div>
                <div className="text-xs text-[#DFCFAF]">Grup Keberangkatan</div>
              </div>
              <div className="rounded-2xl border border-[#F9B405]/35 bg-[#1C1409]/80 p-4">
                <div className="text-2xl font-extrabold text-white">{news.length}</div>
                <div className="text-xs text-[#DFCFAF]">Berita Terbit</div>
              </div>
              <div className="rounded-2xl border border-[#F9B405]/35 bg-[#1C1409]/80 p-4">
                <div className="text-2xl font-extrabold text-white">
                  {articles.length + groupDocs.length}
                </div>
                <div className="text-xs text-[#DFCFAF]">Artikel &amp; Album Grup</div>
              </div>
            </div>
          </div>

          {/* Search & Category Tabs */}
          <div className="mt-8 flex flex-col gap-4 border-t border-white/15 pt-6 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition ${
                      active
                        ? 'bg-[#F9B405] text-[#1C1409]'
                        : 'bg-[#1C1409]/65 text-white/90 hover:bg-[#1C1409]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#F9B405]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari berita, artikel, atau grup..."
                className="w-full rounded-full border border-[#F9B405]/35 bg-[#1C1409]/80 py-2 pl-10 pr-4 text-xs text-white placeholder:text-white/55 focus:border-[#F9B405] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-[1200px] space-y-14 px-4 py-10 sm:px-6">
        {/* SECTION: DOKUMENTASI PER GRUP KEBERANGKATAN */}
        {(activeTab === 'all' || activeTab === 'groups') && (
          <section>
            <div className="mb-6">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#9C6F00]">
                Galeri Foto &amp; Video
              </div>
              <h2 className="mt-1 text-2xl font-extrabold text-[#1C1409] sm:text-3xl">
                Dokumentasi Per Grup Keberangkatan ({filteredGroups.length})
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredGroups.map((grp) => (
                <article
                  key={grp.id}
                  className="flex flex-col overflow-hidden rounded-3xl border border-[#E6DCC8] bg-white shadow-sm transition hover:-translate-y-1 hover:border-[#9C6F00] hover:shadow-lg"
                >
                  {grp.photos && grp.photos.length > 0 ? (
                    <img
                      src={grp.photos[0].url}
                      alt={grp.groupCode}
                      className="h-48 w-full object-cover"
                    />
                  ) : (
                    <HaramainArtwork variant="kaaba" className="h-48 w-full" />
                  )}

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[#FAF7F0] px-3 py-1 text-xs font-extrabold text-[#9C6F00]">
                        {grp.groupCode}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#5C4E3C]">
                        <Users className="h-3.5 w-3.5 text-[#9C6F00]" />
                        {grp.jamaahCount} Jamaah
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-extrabold text-[#1C1409]">
                      {grp.programName}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[#5C4E3C]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-[#9C6F00]" />
                        {grp.departureDate}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Plane className="h-3.5 w-3.5 text-[#9C6F00]" />
                        {grp.route}
                      </span>
                    </div>

                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#5C4E3C]">
                      {grp.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-[#EFE7D8] pt-4 text-xs">
                      <span className="font-semibold text-[#5C4E3C]">
                        {grp.photos?.length || 0} Foto · {grp.videos?.length || 0} Video
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveGroupModal(grp)}
                        className="rounded-full bg-[#1C1409] px-4 py-2 font-extrabold text-[#F9B405] transition hover:bg-[#9C6F00] hover:text-white"
                      >
                        Buka Galeri
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* SECTION: BERITA TERBARU */}
        {(activeTab === 'all' || activeTab === 'news') && (
          <section>
            <div className="mb-6">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#9C6F00]">
                Kabar &amp; Pengumuman
              </div>
              <h2 className="mt-1 text-2xl font-extrabold text-[#1C1409] sm:text-3xl">
                Berita Terkini UJAS TOUR ({filteredNews.length})
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredNews.map((item, idx) => (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#E6DCC8] bg-white shadow-sm transition hover:border-[#9C6F00] hover:shadow-md"
                >
                  {item.coverImage ? (
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className="h-44 w-full object-cover"
                    />
                  ) : (
                    <HaramainArtwork
                      variant={idx % 3 === 0 ? 'kaaba' : idx % 3 === 1 ? 'nabawi' : 'thaif'}
                      className="h-44 w-full"
                    />
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#9C6F00]">
                      <span className="rounded-full bg-[#FAF7F0] px-2.5 py-0.5">
                        {item.category}
                      </span>
                      <span className="text-[#5C4E3C]">· {item.date}</span>
                    </div>
                    <h3 className="mt-2.5 text-lg font-extrabold leading-snug text-[#1C1409]">
                      {item.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm text-[#5C4E3C]">{item.excerpt}</p>
                    <div className="mt-4 flex items-center justify-between border-t border-[#EFE7D8] pt-3">
                      <span className="inline-flex items-center gap-1 text-xs text-[#5C4E3C]">
                        <MapPin className="h-3.5 w-3.5 text-[#9C6F00]" />
                        {item.location}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setReadingItem({
                            kind: 'Berita',
                            title: item.title,
                            meta: `${item.date} · ${item.location} · ${item.category}`,
                            coverImage: item.coverImage,
                            body: item.content || item.excerpt,
                          })
                        }
                        className="text-xs font-extrabold text-[#9C6F00] hover:underline"
                      >
                        Baca Selengkapnya →
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* SECTION: ARTIKEL EDUKASI & MANASIK */}
        {(activeTab === 'all' || activeTab === 'articles') && (
          <section>
            <div className="mb-6">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#9C6F00]">
                Edukasi &amp; Panduan Ibadah
              </div>
              <h2 className="mt-1 text-2xl font-extrabold text-[#1C1409] sm:text-3xl">
                Artikel &amp; Wawasan Jamaah ({filteredArticles.length})
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((art) => (
                <article
                  key={art.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#E6DCC8] bg-white p-6 shadow-sm transition hover:border-[#9C6F00]"
                >
                  {art.coverImage && (
                    <img
                      src={art.coverImage}
                      alt={art.title}
                      className="mb-4 h-40 w-full rounded-xl object-cover"
                    />
                  )}
                  <div className="flex items-center justify-between text-xs font-bold text-[#9C6F00]">
                    <span>{art.category}</span>
                    <span className="text-[#5C4E3C]">{art.readTime}</span>
                  </div>
                  <h3 className="mt-2.5 text-lg font-extrabold leading-snug text-[#1C1409]">
                    {art.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5C4E3C]">
                    {art.summary}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-[#EFE7D8] pt-3 text-xs">
                    <span className="font-semibold text-[#5C4E3C]">{art.author}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setReadingItem({
                          kind: 'Artikel',
                          title: art.title,
                          meta: `${art.date} · ${art.author} · ${art.readTime}`,
                          coverImage: art.coverImage,
                          body: art.content || art.summary,
                        })
                      }
                      className="font-extrabold text-[#9C6F00] hover:underline"
                    >
                      Baca Artikel →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Reading Modal for News & Articles */}
      {readingItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setReadingItem(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#F9B405]/35 bg-[#1F1608] p-6 text-[#FFF8E8] shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-[#F9B405] px-3 py-1 text-xs font-extrabold text-[#1C1409]">
                  {readingItem.kind}
                </span>
                <div className="mt-2 text-xs font-semibold text-[#DFCFAF]">
                  {readingItem.meta}
                </div>
                <h3 className="mt-2 text-2xl font-extrabold text-white">
                  {readingItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setReadingItem(null)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2D200C] text-white hover:bg-[#F9B405] hover:text-[#1C1409]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {readingItem.coverImage && (
              <img
                src={readingItem.coverImage}
                alt={readingItem.title}
                className="mt-5 max-h-72 w-full rounded-2xl object-cover"
              />
            )}
            <div className="mt-5 whitespace-pre-line text-base leading-relaxed text-[#EADBC0]">
              {readingItem.body}
            </div>
            <div className="mt-6 flex flex-wrap justify-between gap-3 border-t border-[#C58F07]/25 pt-4">
              <span className="text-xs text-[#DFCFAF]">
                Diterbitkan oleh {BRAND.name} ({BRAND.legalName})
              </span>
              <a
                href={buildWhatsAppUrl(
                  `Assalamualaikum UJAS TOUR, saya membaca "${readingItem.title}" di Portal Berita dan ingin bertanya info jadwal keberangkatan.`
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#F9B405] px-5 py-2 text-xs font-extrabold text-[#1C1409]"
              >
                <MessageCircle className="h-4 w-4" />
                Tanya Admin via WA
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Group Documentation Gallery Modal */}
      {activeGroupModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveGroupModal(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-[#1C1409] p-6 text-white shadow-2xl ring-1 ring-[#F9B405]/40 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <span className="rounded-full bg-[#F9B405] px-3 py-0.5 text-xs font-extrabold text-[#1C1409]">
                  {activeGroupModal.groupCode}
                </span>
                <h3 className="mt-2 text-2xl font-extrabold">
                  {activeGroupModal.programName}
                </h3>
                <p className="mt-1 text-xs text-white/70">
                  {activeGroupModal.departureDate} · {activeGroupModal.jamaahCount} Jamaah ·{' '}
                  {activeGroupModal.route}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveGroupModal(null)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#F9B405] hover:text-[#1C1409]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-white/80">
              {activeGroupModal.description}
            </p>

            {/* Photos */}
            <div className="mt-6">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#F9B405]">
                Galeri Foto ({activeGroupModal.photos?.length || 0})
              </h4>
              {activeGroupModal.photos && activeGroupModal.photos.length > 0 ? (
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {activeGroupModal.photos.map((ph, i) => (
                    <img
                      key={ph.id || i}
                      src={ph.url}
                      alt={ph.caption || activeGroupModal.groupCode}
                      className="h-48 w-full rounded-2xl object-cover ring-1 ring-white/15"
                    />
                  ))}
                </div>
              ) : (
                <div className="mt-3 rounded-2xl border border-dashed border-white/20 bg-white/5 p-5 text-center text-xs text-white/60">
                  Dokumentasi foto untuk grup keberangkatan ini akan segera ditambahkan oleh tim redaksi UJAS TOUR.
                </div>
              )}
            </div>

            {/* Videos */}
            <div className="mt-6">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#F9B405]">
                Dokumentasi Video ({activeGroupModal.videos?.length || 0})
              </h4>
              {activeGroupModal.videos && activeGroupModal.videos.length > 0 ? (
                <div className="mt-3 space-y-3">
                  {activeGroupModal.videos.map((vid) => {
                    const vParsed = parseVideoUrl(vid.url);
                    return (
                      <div
                        key={vid.id}
                        className="rounded-2xl border border-white/10 bg-[#261B0D] p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 text-sm font-bold">
                            <Play className="h-4 w-4 text-[#F9B405]" />
                            {vid.title}
                          </div>
                          {!vid.isLocalFile && (
                            <a
                              href={vid.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-bold text-[#F9B405] hover:underline"
                            >
                              Buka Tautan <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                        {(vid.isLocalFile || vParsed.platform === 'video') && (
                          <video
                            src={vid.url}
                            controls
                            playsInline
                            className="mt-3 max-h-64 w-full rounded-xl bg-[#150F06]"
                          />
                        )}
                        {!vid.isLocalFile && vParsed.platform === 'youtube' && vParsed.embedUrl && (
                          <div className="mt-3 aspect-video overflow-hidden rounded-xl bg-[#150F06]">
                            <iframe
                              src={vParsed.embedUrl.replace('autoplay=1', 'autoplay=0')}
                              title={vid.title}
                              allowFullScreen
                              className="h-full w-full border-0"
                            />
                          </div>
                        )}
                        {!vid.isLocalFile && vParsed.platform === 'instagram' && vParsed.embedUrl && (
                          <div className="mx-auto mt-3 max-w-sm overflow-hidden rounded-xl bg-[#150F06]">
                            <iframe
                              src={vParsed.embedUrl}
                              title={vid.title}
                              allowFullScreen
                              className="h-96 w-full border-0"
                            />
                          </div>
                        )}
                        {!vid.isLocalFile && vParsed.platform === 'tiktok' && vParsed.embedUrl && (
                          <div className="mx-auto mt-3 max-w-[320px] overflow-hidden rounded-xl bg-[#150F06]">
                            <iframe
                              src={vParsed.embedUrl}
                              title={vid.title}
                              allowFullScreen
                              className="h-[460px] w-full border-0"
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-3 rounded-2xl border border-dashed border-white/20 bg-white/5 p-4 text-center text-xs text-white/60">
                  Belum ada video untuk grup ini.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
