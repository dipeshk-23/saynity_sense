"use client";

export type ToneType = "polite" | "balanced" | "firm";

interface ToneSelectorProps {
  selectedTone: ToneType;
  onSelect: (tone: ToneType) => void;
  isPremium?: boolean;
}

export default function ToneSelector({ selectedTone, onSelect, isPremium = false }: ToneSelectorProps) {
  const tones: { id: ToneType; label: string; emoji: string }[] = [
    { id: "polite", label: "Polite", emoji: "🌿" },
    { id: "balanced", label: "Balanced", emoji: "⚖️" },
    { id: "firm", label: "Firm", emoji: "⚡" },
  ];

  return (
    <section className="glass-card p-6 rounded-xl space-y-4">
      <div className="flex items-center gap-2">
        <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
        <h2 className="font-headline-sm text-xs font-bold uppercase tracking-wider text-on-surface">PICK YOUR TONE</h2>
      </div>
      <div className="flex gap-2">
        {tones.map((tone) => {
          const isSelected = tone.id === selectedTone;
          const isLocked = false;
          return (
            <button
              key={tone.id}
              onClick={() => onSelect(tone.id)}
              className={`flex-1 py-2.5 rounded-lg border text-sm transition-all duration-200 flex items-center justify-center gap-1.5 ${
                isSelected
                  ? "bg-primary text-on-primary border-primary shadow-lg emerald-glow font-medium cursor-pointer"
                  : "border-outline-variant/30 hover:bg-primary/10 hover:border-primary/40 text-on-surface-variant hover:text-on-surface cursor-pointer"
              }`}
            >
              <span>{tone.label}</span>
              <span className="text-xs opacity-80">{tone.emoji}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
