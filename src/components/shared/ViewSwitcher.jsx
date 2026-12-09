import { Layers, Sparkles, Sun, LayoutGrid, Newspaper } from 'lucide-react';

export const VIEW_OPTIONS = [
  {
    id: 'obsidian',
    label: 'Tampilan 1',
    shortLabel: '1. Obsidian',
    name: 'Royal Obsidian & Gold',
    desc: 'Sesuai Design Brief',
    icon: Sparkles,
  },
  {
    id: 'ivory',
    label: 'Tampilan 2',
    shortLabel: '2. Gold & White',
    name: 'Imperial Gold & White',
    desc: 'Alternasi Emas & Putih',
    icon: Sun,
  },
  {
    id: 'bento',
    label: 'Tampilan 3',
    shortLabel: '3. Bento',
    name: 'Haramain Bento Portal',
    desc: 'Modern + Estimator Biaya',
    icon: LayoutGrid,
  },
  {
    id: 'portal',
    label: 'Portal Berita',
    shortLabel: 'Berita & Grup',
    name: 'Portal Berita & Galeri',
    desc: 'Berita, Artikel & Dokumentasi',
    icon: Newspaper,
  },
];

export function ViewSwitcher({ activeView, onChange }) {
  return (
    <div className="sticky top-0 z-50 h-[44px] border-b border-[#F9B405]/25 bg-[#1C1409]/95 px-2.5 text-white backdrop-blur-md sm:px-4">
      <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between gap-2">
        <div className="hidden shrink-0 items-center gap-2 text-xs font-semibold text-[#F9B405] sm:flex">
          <Layers className="h-4 w-4" />
          <span className="hidden xl:inline">Mode Preview UJAS TOUR:</span>
        </div>

        <div
          className="flex flex-1 items-center justify-start gap-1.5 overflow-x-auto sm:flex-initial sm:justify-end"
          role="tablist"
          aria-label="Pilih tampilan website"
        >
          {VIEW_OPTIONS.map((view) => {
            const Icon = view.icon;
            const active = activeView === view.id;
            const isUtility = view.id === 'portal';
            return (
              <button
                key={view.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChange(view.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold transition sm:px-3.5 sm:py-1.5 sm:text-xs ${
                  active
                    ? 'bg-[#F9B405] text-[#1C1409] shadow-sm'
                    : isUtility
                    ? 'border border-[#F9B405]/40 bg-[#F9B405]/10 text-[#F9B405] hover:bg-[#F9B405] hover:text-[#1C1409]'
                    : 'bg-white/10 text-white/85 hover:bg-white/20 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="xl:hidden">{view.shortLabel}</span>
                <span className="hidden xl:inline">{view.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
