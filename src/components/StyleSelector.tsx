interface StyleOption {
  value: string;
  title: string;
  vibe: string;
}

const designStyles: StyleOption[] = [
  { value: 'modern', title: 'Modern Luxe', vibe: 'Clean lines, statement lighting' },
  { value: 'scandinavian', title: 'Scandinavian', vibe: 'Airy neutrals, natural woods' },
  { value: 'industrial', title: 'Industrial', vibe: 'Exposed structure, matte metals' },
  { value: 'mid-century', title: 'Mid-Century', vibe: 'Playful silhouettes, warm teak' },
  { value: 'bohemian', title: 'Bohemian', vibe: 'Layered textiles, organic forms' },
  { value: 'coastal', title: 'Coastal', vibe: 'Sun-washed tones, relaxed comfort' },
  { value: 'farmhouse', title: 'Modern Farmhouse', vibe: 'Soft palettes, handcrafted feel' },
  { value: 'minimalist', title: 'Minimalist', vibe: 'Monochrome balance, quiet luxury' },
  { value: 'vintage', title: 'Vintage Revival', vibe: 'Collected pieces, rich patina' },
  { value: 'contemporary', title: 'Contemporary', vibe: 'Curated art, sculpted accents' },
];

interface StyleSelectorProps {
  selectedStyle: string;
  onStyleSelect: (style: string) => void;
}

export default function StyleSelector({ selectedStyle, onStyleSelect }: StyleSelectorProps) {
  return (
    <div className="space-y-3">
      <div>
        <p className="text-sm font-semibold text-slate-900">Design language</p>
        <p className="text-sm text-slate-500">Tap to explore curated styles</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {designStyles.map(({ value, title, vibe }) => {
          const isActive = selectedStyle === value;
          return (
            <button
              key={value}
              type="button"
              aria-pressed={isActive}
              onClick={() => onStyleSelect(value)}
              className={`rounded-2xl border p-4 text-left shadow-sm transition-all ${
                isActive
                  ? 'border-blue-500 bg-blue-50 shadow-blue-100'
                  : 'border-slate-200 bg-white hover:border-slate-400'
              }`}
            >
              <span className="block text-sm font-semibold text-slate-900">{title}</span>
              <span className="mt-1 block text-xs text-slate-500">{vibe}</span>
            </button>
          );
        })}
      </div>
      <p className="text-xs text-slate-500">
        Not seeing your vibe? Describe it in the “How should it look?” field below.
      </p>
    </div>
  );
}
