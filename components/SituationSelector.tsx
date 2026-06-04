"use client";

import { SITUATIONS, Situation } from "@/lib/data/templates";

interface SituationSelectorProps {
  selectedId: string;
  onSelect: (id: string) => void;
}

export default function SituationSelector({ selectedId, onSelect }: SituationSelectorProps) {
  return (
    <section className="glass-card p-6 rounded-xl space-y-4">
      <div className="flex items-center gap-2">
        <h2 className="font-headline-sm text-xs font-bold uppercase tracking-wider text-on-surface">WHAT'S THE SITUATION?</h2>
      </div>
      <div className="flex flex-wrap gap-3">
        {SITUATIONS.map((situation: Situation) => {
          const isSelected = situation.id === selectedId;
          return (
            <button
              key={situation.id}
              onClick={() => onSelect(situation.id)}
              className={`px-4 py-2.5 rounded-lg border transition-all duration-200 flex items-center gap-2 text-sm cursor-pointer ${
                isSelected
                  ? "bg-primary/20 border-primary text-on-surface font-medium emerald-glow"
                  : "border-outline-variant/30 hover:bg-primary/10 hover:border-primary/40 text-on-surface-variant hover:text-on-surface"
              }`}
            >
              <span className="text-base">{situation.emoji}</span>
              <span>{situation.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
export type { Situation };
