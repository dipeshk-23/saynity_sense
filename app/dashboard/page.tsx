"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import SituationSelector from "@/components/SituationSelector";
import ToneSelector, { ToneType } from "@/components/ToneSelector";
import CommunicationSelector, { ChannelType } from "@/components/CommunicationSelector";
import ReplyCard from "@/components/ReplyCard";
import SuggestionCard from "@/components/SuggestionCard";
import AnalyticsCard from "@/components/AnalyticsCard";
import { generateReply, ReplyResult } from "@/lib/generator";
import { logGenerationEvent, getAnalyticsStats, DashboardStats } from "@/lib/analytics";
import { SITUATIONS } from "@/lib/data/templates";

export default function Dashboard() {
  // Config state
  const [situation, setSituation] = useState("deadline-extension");
  const [tone, setTone] = useState<ToneType>("balanced");
  const [channel, setChannel] = useState<ChannelType>("slack");
  const [context, setContext] = useState("");
  const [isContextCollapsed, setIsContextCollapsed] = useState(false);
  const [variantIndex, setVariantIndex] = useState(0);

  // Result state
  const [isGenerated, setIsGenerated] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [currentResult, setCurrentResult] = useState<ReplyResult | null>(null);

  // Tone comparison results
  const [politeResult, setPoliteResult] = useState<ReplyResult | null>(null);
  const [balancedResult, setBalancedResult] = useState<ReplyResult | null>(null);
  const [firmResult, setFirmResult] = useState<ReplyResult | null>(null);

  // Stats state
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentReplies, setRecentReplies] = useState<any[]>([]);
  const [isPremium, setIsPremium] = useState(false);

  // Fetch stats on mount
  useEffect(() => {
    fetchStatsAndHistory();
    checkPremiumStatus();
  }, []);

  const checkPremiumStatus = async () => {
    const { hasSupabaseCreds, supabase } = await import("@/lib/supabase");
    if (hasSupabaseCreds) {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const { data: profile } = await supabase
            .from("profiles")
            .select("is_premium")
            .eq("id", user.id)
            .single();

          if (profile && profile.is_premium) {
            setIsPremium(true);
          } else {
            setIsPremium(false);
          }
        }
      } catch (err) {
        console.error("Failed to fetch premium profile status:", err);
      }
    } else {
      // Mock mode fallback for local development testing
      if (typeof window !== "undefined") {
        const mockPremium = localStorage.getItem("saynity_mock_premium");
        setIsPremium(mockPremium === "true");
      }
    }
  };

  const fetchStatsAndHistory = async () => {
    const statsData = await getAnalyticsStats();
    setStats(statsData);

    if (typeof window !== "undefined") {
      const history = JSON.parse(localStorage.getItem("saynity_history") || "[]");
      setRecentReplies(history.slice(0, 4));
    }
  };

  const handleGenerate = async () => {
    setGenerating(true);
    // Add brief UX transition delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Generate selected tone
    const mainRes = await generateReply({
      situation,
      tone,
      channel,
      context: context || undefined,
      variantIndex,
    });

    // Generate polite, balanced, and firm tones for side-by-side comparison
    const polRes = await generateReply({ situation, tone: "polite", channel, context: context || undefined, variantIndex });
    const balRes = await generateReply({ situation, tone: "balanced", channel, context: context || undefined, variantIndex });
    const firRes = await generateReply({ situation, tone: "firm", channel, context: context || undefined, variantIndex });

    setCurrentResult(mainRes);
    setPoliteResult(polRes);
    setBalancedResult(balRes);
    setFirmResult(firRes);

    setIsGenerated(true);
    setGenerating(false);

    // Log event in database (or localStorage fallback)
    await logGenerationEvent({
      situation,
      tone,
      channel,
      context: context || null,
      response: mainRes,
      isAiGenerated: process.env.NEXT_PUBLIC_USE_AI === "true",
    });

    // Refresh dashboard stats
    fetchStatsAndHistory();
  };

  // Quick edits action handlers
  const handleQuickEdit = async (action: "shorter" | "softer" | "direct" | "regenerate") => {
    setGenerating(true);
    let newVariant = variantIndex;

    if (action === "regenerate") {
      newVariant = (variantIndex + 1) % 2;
      setVariantIndex(newVariant);
    }

    const modifier = (text: string) => {
      if (action === "shorter") {
        return text.split(". ").slice(0, 2).join(". ") + (text.includes("?") ? "" : ".");
      }
      if (action === "softer") {
        return text + " Thanks so much for your understanding! 🙏";
      }
      if (action === "direct") {
        return text.replace(/(hope you're having a good week|hope you are doing well|Hope your week is going well)/gi, "").trim();
      }
      return text;
    };

    // Delay
    await new Promise((resolve) => setTimeout(resolve, 400));

    const params = { situation, tone, channel, context: context || undefined, variantIndex: newVariant };
    const mainRes = await generateReply(params);
    const polRes = await generateReply({ ...params, tone: "polite" });
    const balRes = await generateReply({ ...params, tone: "balanced" });
    const firRes = await generateReply({ ...params, tone: "firm" });

    // Apply modifiers
    if (action !== "regenerate") {
      mainRes.responseText = modifier(mainRes.responseText);
      polRes.responseText = modifier(polRes.responseText);
      balRes.responseText = modifier(balRes.responseText);
      firRes.responseText = modifier(firRes.responseText);
    }

    setCurrentResult(mainRes);
    setPoliteResult(polRes);
    setBalancedResult(balRes);
    setFirmResult(firRes);
    setGenerating(false);
  };

  return (
    <div className="bg-[#060a07] text-[#dfe4dc] min-h-screen font-body-md">
      <Header />

      <main className="max-w-[850px] mx-auto py-12 px-6 space-y-8">
        {/* Analytics Summary */}
        {stats && (
          <div className="space-y-4">
            <h3 className="text-xs font-label-bold tracking-widest uppercase text-on-surface-variant/60 px-2">
              Dashboard Metrics
            </h3>
            <AnalyticsCard stats={stats} />
          </div>
        )}

        {/* 1. Situation Selection */}
        <SituationSelector selectedId={situation} onSelect={setSituation} />

        {/* 2. Tone and Channel Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ToneSelector selectedTone={tone} onSelect={setTone} isPremium={isPremium} />
          <CommunicationSelector selectedChannel={channel} onSelect={setChannel} />
        </div>

        {/* 3. Context */}
        <section className="glass-card p-6 rounded-xl space-y-4">
          <div
            onClick={() => isPremium && setIsContextCollapsed(!isContextCollapsed)}
            className={`flex justify-between items-center group ${isPremium ? "cursor-pointer" : ""}`}
          >
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
              </svg>
              <h2 className="font-headline-sm text-xs font-bold uppercase tracking-wider text-on-surface">ADD CONTEXT (OPTIONAL)</h2>
            </div>
            {isPremium && (
              <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">
                {isContextCollapsed ? "expand_more" : "expand_less"}
              </span>
            )}
          </div>

          {!isContextCollapsed && (
            <div className="relative rounded-lg overflow-hidden">
              {!isPremium && (
                <div className="absolute inset-0 flex items-center justify-center bg-[#060a07]/50 backdrop-blur-[3px] z-20 rounded-lg transition-all duration-300">
                  <div className="relative group/context flex flex-col items-center gap-1 cursor-pointer">
                    {/* Lock Icon */}
                    <div className="w-10 h-10 rounded-full bg-surface-container-high/90 border border-outline-variant/30 flex items-center justify-center shadow-lg hover:border-primary/50 transition-colors">
                      <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    
                    {/* Tooltip Popup */}
                    <div className="absolute bottom-full mb-2 opacity-0 group-hover/context:opacity-100 transition-opacity duration-200 pointer-events-none z-30">
                      <div className="bg-surface-container-highest border border-outline-variant/50 text-[11px] font-bold text-primary px-3 py-1.5 rounded-lg shadow-xl whitespace-nowrap tracking-wide uppercase">
                        🔒 Unlock with Premium Access
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <textarea
                value={context}
                onChange={(e) => setContext(e.target.value)}
                disabled={!isPremium}
                className={`w-full bg-surface-deep/50 border border-outline-variant/30 rounded-lg p-4 focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all text-sm h-24 resize-none placeholder:text-on-surface-variant/40 ${
                  !isPremium ? "blur-sm pointer-events-none select-none" : ""
                }`}
                placeholder="Add context... e.g. HR has not replied for 5 days, or mention specific deadlines."
              ></textarea>
            </div>
          )}
        </section>

        {/* CTA Button */}
        <div className="flex justify-center">
          <button
            onClick={handleGenerate}
            disabled={generating}
            className="w-fit px-8 py-3.5 bg-primary rounded-xl font-headline-sm text-sm text-on-primary font-bold shadow-lg hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2 emerald-glow cursor-pointer disabled:opacity-50"
          >
            <span className="text-base">✨</span>
            <span>{generating ? "Crafting templates..." : "Generate Reply"}</span>
          </button>
        </div>

        {/* Result Area */}
        {isGenerated && currentResult && politeResult && balancedResult && firmResult && (
          <div className="space-y-6 animate-fade-in">
            {/* Pro Tip Box */}
            <SuggestionCard proTip={currentResult.proTip} guidance={currentResult.guidance} />

            {/* Results: Tone Comparison */}
            <div className="space-y-4 pt-4">
              <h3 className="text-xs font-label-bold tracking-widest uppercase text-on-surface-variant/60 px-2">
                Tone Comparison
              </h3>

              {/* Polite */}
              <ReplyCard
                tone="polite"
                channel={channel}
                isSelected={tone === "polite"}
                subject={politeResult.emailSubject}
                body={politeResult.responseText}
                onSelect={() => setTone("polite")}
                isLocked={!isPremium && tone !== "polite"}
              />

              {/* Balanced */}
              <ReplyCard
                tone="balanced"
                channel={channel}
                isSelected={tone === "balanced"}
                subject={balancedResult.emailSubject}
                body={balancedResult.responseText}
                onSelect={() => setTone("balanced")}
                isLocked={!isPremium && tone !== "balanced"}
              />

              {/* Firm */}
              <ReplyCard
                tone="firm"
                channel={channel}
                isSelected={tone === "firm"}
                subject={firmResult.emailSubject}
                body={firmResult.responseText}
                onSelect={() => setTone("firm")}
                isLocked={!isPremium && tone !== "firm"}
              />
            </div>

            {/* Quick Edits Panel */}
            <div className="glass-card p-4 rounded-xl flex flex-wrap justify-center gap-3 bg-surface-container/20">
              <button
                onClick={() => handleQuickEdit("shorter")}
                className="px-4 py-2 rounded-lg bg-surface-container-highest/30 border border-outline-variant/20 hover:border-primary/40 hover:bg-primary/5 transition-all text-xs font-semibold flex items-center gap-2 cursor-pointer"
              >
                <span>✨</span> Make shorter
              </button>
              <button
                onClick={() => handleQuickEdit("softer")}
                className="px-4 py-2 rounded-lg bg-surface-container-highest/30 border border-outline-variant/20 hover:border-primary/40 hover:bg-primary/5 transition-all text-xs font-semibold flex items-center gap-2 cursor-pointer"
              >
                <span>🧸</span> Make softer
              </button>
              <button
                onClick={() => handleQuickEdit("direct")}
                className="px-4 py-2 rounded-lg bg-surface-container-highest/30 border border-outline-variant/20 hover:border-primary/40 hover:bg-primary/5 transition-all text-xs font-semibold flex items-center gap-2 cursor-pointer"
              >
                <span>🎯</span> Make more direct
              </button>
              <div className="w-px h-6 bg-outline-variant/20 self-center mx-1"></div>
              <button
                onClick={() => handleQuickEdit("regenerate")}
                className="px-4 py-2 rounded-lg bg-primary/10 border border-primary/20 hover:bg-primary/20 transition-all text-xs font-semibold flex items-center gap-2 text-primary cursor-pointer"
              >
                <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 7.89M21 3v5h-5" />
                </svg>
                Cycle Variant
              </button>
            </div>
          </div>
        )}

        {/* Recent Replies List */}
        {recentReplies.length > 0 && (
          <div className="space-y-4 pt-6">
            <h3 className="text-xs font-label-bold tracking-widest uppercase text-on-surface-variant/60 px-2">
              Recent Replies
            </h3>
            <div className="space-y-3">
              {recentReplies.map((reply) => (
                <div
                  key={reply.id}
                  className="glass-card p-4 rounded-xl flex justify-between items-center bg-surface-container/10 border-outline-variant/10 text-sm"
                >
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-primary/10 text-primary uppercase">
                      {reply.tone}
                    </span>
                    <span className="text-xs font-medium text-on-surface">
                      {SITUATIONS.find((s) => s.id === reply.situation)?.label || reply.situation}
                    </span>
                  </div>
                  <span className="text-[10px] text-on-surface-variant">
                    {new Date(reply.created_at).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
