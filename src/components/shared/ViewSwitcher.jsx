import { Layers, Sparkles, Sun, LayoutGrid } from 'lucide-react';

export const VIEW_OPTIONS = [
  {
    id: 'obsidian',
    label: 'Tampilan 1',
    name: 'Royal Obsidian & Gold',
    desc: 'Sesuai Design Brief',
    icon: Sparkles,
  },
  {
    id: 'ivory',
    label: 'Tampilan 2',
    name: 'Warm Sanctuary Ivory',
    desc: 'Terang & Ramah Senior',
    icon: Sun,
  },
  {
    id: 'bento',
    label: 'Tampilan 3',
    name: 'Haramain Bento Portal',
    desc: 'Modern + Estimator Biaya',
    icon: LayoutGrid,
  },
];

export function ViewSwitcher({ activeView, onChange }) {
  return (
    <div className="sticky top-0 z-50 border-b border-[#DAB96A]/25 bg-[#0B0B0D]/95 px-3 py-2 text-white backdrop-blur-md">
      <div className="mx-auto flex max-w-[1300px] flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#DAB96A]">
          <Layers className="h-4 w-4" />
          <span className="hidden sm:inline">Preview 3 Konsep Desain UJAS TOUR:</span>
          <span className="sm:hidden">Pilih Tampilan:</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Pilih tampilan website">
          {VIEW_OPTIONS.map((view) => {
            const Icon = view.icon;
            const active = activeView === view.id;
            return (
              <button
                key={view.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChange(view.id)}
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  active
                    ? 'bg-[#DAB96A] text-[#080808] shadow-sm'
                    : 'bg-white/10 text-white/85 hover:bg-white/20 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{view.label}:</span>
                <span className="hidden md:inline font-semibold">{view.name}</span>
                <span className="md:hidden font-semibold">{view.id.toUpperCase()}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
