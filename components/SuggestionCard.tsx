"use client";

interface SuggestionCardProps {
  proTip: string;
  guidance: string;
}

export default function SuggestionCard({ proTip, guidance }: SuggestionCardProps) {
  return (
    <div className="space-y-4">
      {/* Pro Tip Card */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 flex items-start gap-4">
        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
          <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 113.536 0V21h-2v-3.07z" />
          </svg>
        </div>
        <div>
          <span className="text-xs font-label-bold text-primary tracking-widest uppercase block mb-0.5">
            PRO TIP
          </span>
          <p className="font-body-md text-sm text-on-surface opacity-90 leading-relaxed">
            {proTip}
          </p>
        </div>
      </div>

      {/* AI Guidance Card */}
      <div className="glass-card p-5 rounded-xl border-accent-purple/20 bg-accent-purple/[0.02]">
        <div className="flex items-start gap-3.5">
          <div className="w-9 h-9 rounded-full bg-accent-purple/20 flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-accent-purple" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 113.536 0V21h-2v-3.07z" />
            </svg>
          </div>
          <div className="space-y-2 flex-1">
            <span className="text-[10px] font-label-bold text-accent-purple tracking-widest uppercase block">
              AI GUIDANCE & TIMING
            </span>
            <div className="p-3 bg-surface-container-high/60 rounded-lg border-l-4 border-accent-purple">
              <p className="text-xs italic text-on-surface-variant leading-relaxed">
                "{guidance}"
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
