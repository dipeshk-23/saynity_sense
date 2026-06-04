"use client";

import { useState } from "react";

interface ReplyCardProps {
  tone: "polite" | "balanced" | "firm";
  channel: "slack" | "email" | "teams";
  isSelected: boolean;
  subject?: string;
  body: string;
  onSelect?: () => void;
  isLocked?: boolean;
}

export default function ReplyCard({
  tone,
  channel,
  isSelected,
  subject,
  body,
  onSelect,
  isLocked = false,
}: ReplyCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation(); // prevent triggering parent onSelect
    const textToCopy = subject ? `Subject: ${subject}\n\n${body}` : body;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Tone color schemes
  const toneConfig = {
    polite: {
      dotBg: isSelected ? "bg-primary shadow-[0_0_8px_#10b981]" : "bg-primary/60",
      textColor: isSelected ? "text-primary font-bold" : "text-on-surface-variant",
      selectedBg: "bg-primary/[0.06] ring-2 ring-primary/40 border-primary/50",
      headerText: "🌿 Polite",
    },
    balanced: {
      dotBg: isSelected ? "bg-primary shadow-[0_0_8px_#10b981]" : "bg-primary/60",
      textColor: isSelected ? "text-primary font-bold" : "text-on-surface-variant",
      selectedBg: "bg-primary/[0.06] ring-2 ring-primary/40 border-primary/50",
      headerText: "⚖️ Balanced",
    },
    firm: {
      dotBg: isSelected ? "bg-error shadow-[0_0_8px_#ef4444]" : "bg-error/60",
      textColor: isSelected ? "text-error font-bold" : "text-on-surface-variant",
      selectedBg: "bg-error/[0.06] ring-2 ring-error/40 border-error/50",
      headerText: "⚡ Firm",
    },
  };

  const config = toneConfig[tone];

  return (
    <div
      onClick={isLocked ? undefined : onSelect}
      className={`group p-6 rounded-xl relative transition-all duration-300 transform-gpu cursor-pointer overflow-hidden ${
        isSelected
          ? `${config.selectedBg} shadow-2xl scale-[1.01] -translate-y-0.5 border`
          : "glass-card hover:bg-surface-variant/10 border-outline-variant/10 hover:scale-[1.002]"
      }`}
    >
      {/* Left vertical accent line */}
      <div className={`absolute left-0 top-0 bottom-0 rounded-l-xl transition-all duration-300 ${
        isSelected
          ? tone === "firm"
            ? "w-[10px] bg-error shadow-[0_0_12px_rgba(239,68,68,0.5)]"
            : "w-[10px] bg-primary shadow-[0_0_12px_rgba(16,185,129,0.5)]"
          : tone === "firm"
            ? "w-[4px] bg-error/30 group-hover:bg-error/60"
            : "w-[4px] bg-primary/30 group-hover:bg-primary/60"
      }`} />

      {/* Always Clear Header */}
      <div className="flex justify-between items-start mb-4 pl-2">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${config.dotBg}`}></span>
            <span className={`text-xs font-label-bold tracking-widest uppercase ${config.textColor}`}>
              {config.headerText}
            </span>
          </div>
          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-primary/10 text-primary uppercase tracking-wide">
            # {channel}
          </span>
        </div>

        {/* Copy button - hidden/disabled when locked */}
        {!isLocked && (
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 text-on-surface-variant hover:text-primary transition-colors cursor-pointer text-xs"
          >
            {copied ? (
              <>
                <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="font-label-bold text-primary">Copied!</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4 text-on-surface-variant group-hover:text-primary transition-colors" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
                </svg>
                <span className="font-label-bold">Copy</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Locked Content Area */}
      <div className="relative pl-2">
        {isLocked && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#060a07]/50 backdrop-blur-[3px] z-20 rounded-lg transition-all duration-300">
            <div className="relative group/lock flex flex-col items-center gap-1 cursor-pointer">
              {/* Lock Icon */}
              <div className="w-10 h-10 rounded-full bg-surface-container-high/90 border border-outline-variant/30 flex items-center justify-center shadow-lg hover:border-primary/50 transition-colors">
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              
              {/* Tooltip Popup */}
              <div className="absolute bottom-full mb-2 opacity-0 group-hover/lock:opacity-100 transition-opacity duration-200 pointer-events-none z-30">
                <div className="bg-surface-container-highest border border-outline-variant/50 text-[11px] font-bold text-primary px-3 py-1.5 rounded-lg shadow-xl whitespace-nowrap tracking-wide uppercase">
                  🔒 Unlock with Premium Access
                </div>
              </div>
            </div>
          </div>
        )}

        <div className={`space-y-4 ${isLocked ? "blur-sm pointer-events-none select-none" : ""}`}>
          {subject && (
            <div className={`p-3 bg-surface-deep/40 rounded-lg border transition-all duration-200 ${
              isSelected 
                ? tone === "firm" ? "border-error/30" : "border-primary/30"
                : "border-outline-variant/10"
            }`}>
              <span className="text-[10px] font-label-bold text-on-surface-variant uppercase tracking-wider block mb-1">
                Subject
              </span>
              <p className="font-body-md text-sm text-on-surface font-semibold">
                {subject}
              </p>
            </div>
          )}
          
          {/* Main Text Area (Direct flow, no inner box) */}
          <div className="relative pt-2">
            {isSelected && (
              <span className={`absolute -top-3.5 right-0 px-2 py-0.5 rounded-full text-[9px] font-bold shadow-lg uppercase tracking-wider animate-[pulse_2s_infinite] ${
                tone === "firm" ? "bg-error text-on-error" : "bg-primary text-on-primary"
              }`}>
                ✨ SELECTED
              </span>
            )}
            <p className={`font-body-md leading-relaxed whitespace-pre-line transition-all duration-200 ${
              isSelected 
                ? "text-base text-on-surface font-medium" 
                : "text-xs text-on-surface-variant/80"
            }`}>
              {body}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
