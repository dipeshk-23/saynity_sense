"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SituationSelector from "@/components/SituationSelector";
import ToneSelector, { ToneType } from "@/components/ToneSelector";
import CommunicationSelector, { ChannelType } from "@/components/CommunicationSelector";
import ReplyCard from "@/components/ReplyCard";
import SuggestionCard from "@/components/SuggestionCard";
import { generateReply, ReplyResult } from "@/lib/generator";
import { SITUATIONS } from "@/lib/data/templates";

export default function LandingPage() {
  const waitlistRef = useRef<HTMLDivElement>(null);

  // Live Demo State
  const [selectedSituation, setSelectedSituation] = useState("deadline-extension");
  const [selectedTone, setSelectedTone] = useState<ToneType>("balanced");
  const [selectedChannel, setSelectedChannel] = useState<ChannelType>("slack");
  const [context, setContext] = useState("");
  const [demoResult, setDemoResult] = useState<ReplyResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [isDemoGenerated, setIsDemoGenerated] = useState(false);

  // Waitlist State
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [waitlistStatus, setWaitlistStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [waitlistMsg, setWaitlistMsg] = useState("");
  const [selectedRole, setSelectedRole] = useState("");
  const [selectedScenarios, setSelectedScenarios] = useState<string[]>([]);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const waitlistScenarios = [
    // Tech & Dev
    { id: "scope-creep", label: "Scope creep on Friday", emoji: "⏰" },
    { id: "deployment-ping", label: "Late-night critical pings", emoji: "🚨" },
    { id: "delay-explain", label: "Explaining task delays", emoji: "🤷‍♂️" },
    { id: "prod-outage", label: "Reporting production outages", emoji: "💣" },
    // Managers
    { id: "tough-feedback", label: "Delivering critical feedback", emoji: "👔" },
    { id: "pushback-deadline", label: "Pushing back on timelines", emoji: "⏳" },
    // QA
    { id: "block-release", label: "Blocking a risky release", emoji: "🛑" },
    { id: "dev-pushback", label: "Defending bug reports to devs", emoji: "🐛" },
    // Analytics & Data
    { id: "drop-explain", label: "Explaining drop in metrics", emoji: "📈" },
    { id: "adhoc-request", label: "Declining ad-hoc data requests", emoji: "📊" },
    // General
    { id: "decline-call", label: "Declining out-of-hours calls", emoji: "📴" },
    { id: "skip-meeting", label: "Skipping unnecessary meetings", emoji: "🏃‍♂️" },
  ];

  const toggleScenario = (id: string) => {
    setSelectedScenarios((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const scrollToWaitlist = () => {
    waitlistRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleDemoGenerate = async () => {
    setLoading(true);
    // Add small delay to make it feel like AI is thinking
    await new Promise((resolve) => setTimeout(resolve, 600));
    const result = await generateReply({
      situation: selectedSituation,
      tone: selectedTone,
      channel: selectedChannel,
      context: context || undefined,
    });
    setDemoResult(result);
    setIsDemoGenerated(true);
    setLoading(false);
  };

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setWaitlistStatus("submitting");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: waitlistEmail,
          situation: selectedSituation,
          role: selectedRole,
          situations: selectedScenarios,
        }),
      });

      const data = await response.json();
      if (response.ok) {
        setWaitlistStatus("success");
        setWaitlistMsg("Added successfully!");
        setShowSuccessModal(true); // Show custom modal
        // Reset form
        setWaitlistEmail("");
        setSelectedRole("");
        setSelectedScenarios([]);
      } else {
        setWaitlistStatus("error");
        setWaitlistMsg(data.error || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setWaitlistStatus("error");
      setWaitlistMsg("Connection failed. We saved your response!");
      if (typeof window !== "undefined") {
        const list = JSON.parse(localStorage.getItem("saynity_waitlist") || "[]");
        list.push({
          email: waitlistEmail,
          situation: selectedSituation,
          role: selectedRole,
          situations: selectedScenarios,
          created_at: new Date().toISOString(),
        });
        localStorage.setItem("saynity_waitlist", JSON.stringify(list));
      }
      setTimeout(() => {
        setWaitlistStatus("success");
        setShowSuccessModal(true); // Show custom modal
        setWaitlistEmail("");
        setSelectedRole("");
        setSelectedScenarios([]);
      }, 500);
    }
  };

  return (
    <div className="bg-[#060a07] text-[#dfe4dc] min-h-screen font-body-md">
      <Header />

      <main className="pb-24">
        {/* Hero Section */}
        <Hero onScrollToWaitlist={scrollToWaitlist} />

        {/* Situation Grid Section */}
        <section className="max-w-5xl mx-auto px-6 mb-32">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-headline-md text-2xl font-bold text-on-surface mb-2">What's the situation?</h2>
              <p className="text-sm text-on-surface-variant">Click to see how Saynity handles everyday workplace friction.</p>
            </div>
            <Link href="/dashboard" className="text-primary text-sm font-label-bold flex items-center gap-1 hover:underline">
              View all scenarios
              <svg className="w-4 h-4 text-primary ml-1 inline-block" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {SITUATIONS.map((sit) => (
              <div
                key={sit.id}
                onClick={() => {
                  setSelectedSituation(sit.id);
                  // Scroll to demo view
                  document.getElementById("interactive-demo")?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`glass-card p-6 rounded-xl hover-glow transition-all cursor-pointer group ${
                  selectedSituation === sit.id ? "border-primary/40 bg-primary/[0.02]" : ""
                }`}
              >
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center mb-4 text-xl">
                  {sit.emoji}
                </div>
                <h3 className="font-headline-sm text-base font-bold mb-1 group-hover:text-primary transition-colors">
                  {sit.label}
                </h3>
                <p className="text-xs text-on-surface-variant line-clamp-2">
                  {sit.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Live Demo Section */}
        <section id="interactive-demo" className="max-w-3xl mx-auto px-6 mb-32 scroll-mt-20">
          <div className="text-center mb-10">
            <span className="text-xs font-label-bold text-primary tracking-widest uppercase block mb-2">LIVE DEMO</span>
            <h2 className="text-2xl md:text-3xl font-bold text-on-surface">Interactive Sandbox</h2>
            <p className="text-sm text-on-surface-variant mt-2">
              Select variables below and press Generate to preview Saynity's pre-built templates.
            </p>
          </div>

          <div className="space-y-6">
            {/* 1. Situation Chips */}
            <SituationSelector selectedId={selectedSituation} onSelect={setSelectedSituation} />

            {/* 2. Tone and Channel Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ToneSelector selectedTone={selectedTone} onSelect={setSelectedTone} />
              <CommunicationSelector selectedChannel={selectedChannel} onSelect={setSelectedChannel} />
            </div>

            {/* 3. Context Input */}
            <section className="glass-card p-6 rounded-xl space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <h2 className="font-headline-sm text-xs font-bold uppercase tracking-wider text-on-surface">ADD CONTEXT (OPTIONAL)</h2>
                </div>
              </div>
              <textarea
                value={context}
                onChange={(e) => setContext(e.target.value)}
                className="w-full bg-surface-deep/50 border border-outline-variant/30 rounded-lg p-4 focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all text-sm h-24 resize-none placeholder:text-on-surface-variant/40"
                placeholder="Add context... e.g. HR hasn't responded for 5 days, or mention specific deadlines."
              ></textarea>
            </section>

            {/* Generate Trigger */}
            <div className="flex justify-center">
              <button
                onClick={handleDemoGenerate}
                disabled={loading}
                className="w-fit px-8 py-3.5 bg-primary rounded-xl font-headline-sm text-sm text-on-primary font-bold shadow-lg hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 emerald-glow cursor-pointer disabled:opacity-50"
              >
                <span className="text-base">✨</span>
                <span>{loading ? "Aligning details..." : "Generate Reply"}</span>
              </button>
            </div>

            {/* Sandbox Results */}
            {isDemoGenerated && demoResult && (
              <div className="space-y-6 pt-4 animate-fade-in">
                <div className="space-y-4">
                  <h3 className="text-xs font-label-bold tracking-widest uppercase text-on-surface-variant/60 px-2">
                    Response Preview
                  </h3>
                  <ReplyCard
                    tone={demoResult.tone}
                    channel={demoResult.channel}
                    isSelected={true}
                    subject={demoResult.emailSubject}
                    body={demoResult.responseText}
                  />
                </div>

                <SuggestionCard proTip={demoResult.proTip} guidance={demoResult.guidance} />
              </div>
            )}
          </div>
        </section>

        {/* Bento Deep Dive (USPs) */}
        <section className="max-w-5xl mx-auto px-6 mb-32">
          <div className="text-center mb-16">
            <h2 className="font-display-lg text-3xl font-bold text-on-surface mb-4">Built for high-stakes chat</h2>
            <p className="text-sm text-on-surface-variant">Every feature designed to eliminate communication anxiety.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="md:col-span-2 glass-card rounded-2xl p-8 relative overflow-hidden group min-h-[250px]">
              <div className="relative z-10 max-w-md">
                <span className="text-xs font-label-bold text-accent-purple mb-4 block uppercase">USP #1</span>
                <h3 className="text-xl font-bold text-on-surface mb-4">Situation-Based AI</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Stop prompting from scratch. Pick a scenario like 'Salary not credited' and get instant, context-aware drafts instead of generic 'Write me a message' outputs.
                </p>
              </div>
              <div className="absolute right-0 bottom-0 w-1/2 h-full opacity-35 group-hover:opacity-50 transition-opacity hidden md:block">
                <img
                  alt="Data visualization"
                  className="w-full h-full object-cover rounded-tl-3xl border-l border-t border-outline-variant/30"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqKt8lOAcYioEceMJS8nShUB9H3KD8D5rcNMyOOuFtU4TY2tpwqCAeHiZRnxvgXiErw2ao8MKQWMl0qhWAshlU8FYwomGwHjA_bHOF98nIpIt8xHvYAjJhy4iENJQx5aFGVVaUSGb4xK36NLf_oLWnKA4_wVyeBIUJ_Ab7vwIS90oNX2S_7aCaJ83KHjQf6BSmztjpAG6EmC-7ybBOXZIc_J3_zIclo_GbbtdhZh2VSfCCXs3E6Y1dXfaKHcTKf0-YGJb03P7tfnQ"
                />
              </div>
            </div>

            {/* Card 2 */}
            <div className="glass-card rounded-2xl p-8 flex flex-col justify-between bg-surface-container/20">
              <div>
                <span className="text-xs font-label-bold text-secondary mb-4 block uppercase">USP #2</span>
                <h3 className="text-xl font-bold text-on-surface mb-2">Tone Control</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Match the recipient's vibe instantly. Switch between Polite, Balanced, or Firm with a single tap.
                </p>
              </div>
              <div className="flex gap-2 mt-6">
                <div className="px-3 py-1.5 rounded-lg bg-surface-variant text-on-surface text-[10px] font-bold border border-outline-variant/30">
                  Polite 🌿
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-primary/20 text-primary text-[10px] font-bold border border-primary/40">
                  Balanced ⚖️
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-surface-variant text-on-surface text-[10px] font-bold border border-outline-variant/30">
                  Firm ⚡
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="glass-card rounded-2xl p-8 bg-surface-deep border-accent-purple/20">
              <span className="text-xs font-label-bold text-accent-purple mb-4 block uppercase">USP #3</span>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-full bg-accent-purple/20 flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-accent-purple">lightbulb</span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-on-surface mb-1">AI Guidance</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Get tactical advice on *when* and *how* to reply. Saynity might suggest 'Reply now' or 'Wait another day' based on the context.
                  </p>
                </div>
              </div>
              <div className="p-3 bg-surface-container-high rounded-lg border-l-4 border-accent-purple">
                <p className="text-[11px] italic text-on-surface-variant leading-relaxed">
                  "Pro-tip: Better to wait for tomorrow morning for this request. Managers are 30% more receptive on Tuesdays."
                </p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="md:col-span-2 glass-card rounded-2xl p-8 flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1">
                <span className="text-xs font-label-bold text-primary mb-4 block uppercase">USP #4 & #5</span>
                <h3 className="text-xl font-bold text-on-surface mb-2">Slack + Email & Zero Input</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
                  Get multiple outputs for the same situation: a punchy version for Slack and a detailed one for Email. Plus, with Zero Input Mode, you don't even have to type. Just click the situation and go.
                </p>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
                  <span className="material-symbols-outlined text-sm text-primary">bolt</span>
                  <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Zero Input Mode Active</span>
                </div>
              </div>
              <div className="flex gap-4 items-center">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-14 h-14 rounded-2xl bg-surface-container flex items-center justify-center border border-outline-variant/20 shadow-xl">
                    <span className="text-xl font-bold text-on-surface opacity-60">#</span>
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-on-surface-variant">Slack</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-14 h-14 rounded-2xl bg-surface-container flex items-center justify-center border border-outline-variant/20 shadow-xl">
                    <span className="material-symbols-outlined text-xl text-on-surface opacity-60">mail</span>
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-on-surface-variant">Email</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Comparison Section */}
        <section className="max-w-4xl mx-auto px-6 mb-32">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest">💼 100% Corporate & IT Specialized</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-on-surface mb-2">Why not just use ChatGPT?</h2>
            <p className="text-sm text-on-surface-variant max-w-xl mx-auto">
              Generic AI chatbots write essays and poems, but they don't understand office politics or corporate boundaries. Saynity is built strictly for work.
            </p>
          </div>
          <div className="glass-card rounded-2xl overflow-hidden border-outline-variant/10">
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[650px]">
                <thead className="bg-surface-container/55">
                  <tr>
                    <th className="p-6 text-xs font-label-bold text-on-surface-variant uppercase tracking-wider w-1/4">Feature</th>
                    <th className="p-6 text-xs font-label-bold text-primary uppercase tracking-wider bg-primary/5 w-3/8">Saynity (Corporate Copilot)</th>
                    <th className="p-6 text-xs font-label-bold text-on-surface-variant uppercase tracking-wider w-3/8">ChatGPT & General AI</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/10">
                  <tr>
                    <td className="p-6 text-sm text-on-surface font-semibold">Designed For</td>
                    <td className="p-6 text-sm bg-primary/5">
                      <div className="flex items-start gap-3">
                        <span className="p-1 rounded-full bg-primary/10 text-primary">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        <div>
                          <strong className="block text-on-surface text-xs font-bold">Strictly Professional</strong>
                          <span className="text-[11px] text-on-surface-variant block mt-0.5">Built solely for office dynamics, HR rules, and IT workplaces.</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-6 text-sm text-on-surface-variant">
                      <div className="flex items-start gap-3">
                        <span className="p-1 rounded-full bg-white/5 text-on-surface-variant/40">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </span>
                        <div>
                          <strong className="block text-on-surface-variant text-xs">General Purpose</strong>
                          <span className="text-[11px] text-on-surface-variant block mt-0.5">Writes essays and recipes. Lacks critical corporate tact.</span>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-6 text-sm text-on-surface font-semibold">Speed & Ease</td>
                    <td className="p-6 text-sm bg-primary/5">
                      <div className="flex items-start gap-3">
                        <span className="p-1 rounded-full bg-primary/10 text-primary">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        <div>
                          <strong className="block text-on-surface text-xs font-bold">1-Click Presets</strong>
                          <span className="text-[11px] text-on-surface-variant block mt-0.5">Select a situation and get instant communication. Zero typing.</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-6 text-sm text-on-surface-variant">
                      <div className="flex items-start gap-3">
                        <span className="p-1 rounded-full bg-white/5 text-on-surface-variant/40">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </span>
                        <div>
                          <strong className="block text-on-surface-variant text-xs">Manual Prompting</strong>
                          <span className="text-[11px] text-on-surface-variant block mt-0.5">Requires writing long paragraphs of context and instructions.</span>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-6 text-sm text-on-surface font-semibold">Format Support</td>
                    <td className="p-6 text-sm bg-primary/5">
                      <div className="flex items-start gap-3">
                        <span className="p-1 rounded-full bg-primary/10 text-primary">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        <div>
                          <strong className="block text-on-surface text-xs font-bold">Slack + Email Dual Output</strong>
                          <span className="text-[11px] text-on-surface-variant block mt-0.5">Separate outputs customized for instant chat and long-form email.</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-6 text-sm text-on-surface-variant">
                      <div className="flex items-start gap-3">
                        <span className="p-1 rounded-full bg-white/5 text-on-surface-variant/40">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </span>
                        <div>
                          <strong className="block text-on-surface-variant text-xs">Wall of Text</strong>
                          <span className="text-[11px] text-on-surface-variant block mt-0.5">Generates giant blocks of text that you must crop yourself.</span>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-6 text-sm text-on-surface font-semibold">Tone Control</td>
                    <td className="p-6 text-sm bg-primary/5">
                      <div className="flex items-start gap-3">
                        <span className="p-1 rounded-full bg-primary/10 text-primary">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        <div>
                          <strong className="block text-on-surface text-xs font-bold">Instant Tone Swaps</strong>
                          <span className="text-[11px] text-on-surface-variant block mt-0.5">Switch instantly between Polite, Balanced, and Firm. SFW-approved.</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-6 text-sm text-on-surface-variant">
                      <div className="flex items-start gap-3">
                        <span className="p-1 rounded-full bg-white/5 text-on-surface-variant/40">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </span>
                        <div>
                          <strong className="block text-on-surface-variant text-xs">Trial & Error</strong>
                          <span className="text-[11px] text-on-surface-variant block mt-0.5">Requires asking multiple times: "Make it direct but not rude".</span>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-6 text-sm text-on-surface font-semibold">Strategic Guidance</td>
                    <td className="p-6 text-sm bg-primary/5">
                      <div className="flex items-start gap-3">
                        <span className="p-1 rounded-full bg-primary/10 text-primary">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        <div>
                          <strong className="block text-on-surface text-xs font-bold">Timing & Context Tips</strong>
                          <span className="text-[11px] text-on-surface-variant block mt-0.5">Strategic tips on *when* to press send for maximum response.</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-6 text-sm text-on-surface-variant">
                      <div className="flex items-start gap-3">
                        <span className="p-1 rounded-full bg-white/5 text-on-surface-variant/40">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </span>
                        <div>
                          <strong className="block text-on-surface-variant text-xs">Drafting Only</strong>
                          <span className="text-[11px] text-on-surface-variant block mt-0.5">Writes text but gives no advice on timing or office dynamics.</span>
                        </div>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Waitlist Section */}
        <section ref={waitlistRef} className="max-w-4xl mx-auto px-6 scroll-mt-20">
          <div className="relative glass-card rounded-3xl p-12 md:p-20 overflow-hidden border-primary/20 text-center">
            {/* Glow effects */}
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/10 blur-[120px] rounded-full"></div>
            <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-accent-purple/10 blur-[120px] rounded-full"></div>
            <div className="relative z-10">
              <h2 className="font-display-lg text-3xl md:text-4xl font-bold text-on-surface mb-6">Join the communication revolution</h2>
              <p className="text-sm text-on-surface-variant mb-12 max-w-2xl mx-auto">
                We're currently in closed beta. Join 2,000+ workplace professionals who are getting their time (and peace of mind) back.
              </p>
              <form onSubmit={handleWaitlistSubmit} className="max-w-xl mx-auto text-left space-y-6 bg-surface-container-lowest/40 p-6 md:p-8 rounded-2xl border border-outline-variant/10 backdrop-blur-xl">
                {/* Email field */}
                <div className="space-y-2">
                  <label className="text-xs font-label-bold uppercase tracking-wider text-on-surface-variant block">
                    Work Email Address
                  </label>
                  <input
                    type="email"
                    value={waitlistEmail}
                    onChange={(e) => setWaitlistEmail(e.target.value)}
                    className="w-full bg-surface-deep border border-outline-variant/30 rounded-xl px-5 py-4 text-on-surface focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all text-sm"
                    placeholder="work@company.com"
                    required
                  />
                </div>

                {/* Role field */}
                <div className="space-y-2">
                  <label className="text-xs font-label-bold uppercase tracking-wider text-on-surface-variant block">
                    Your Professional Role
                  </label>
                  <div className="relative">
                    <select
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      className="w-full bg-surface-deep border border-outline-variant/30 rounded-xl px-5 py-4 text-on-surface focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all text-sm appearance-none cursor-pointer"
                      required
                    >
                      <option value="" disabled>Select your role...</option>
                      <option value="developer">Developer 💻</option>
                      <option value="devops">DevOps Engineer 🚀</option>
                      <option value="manager">Engineering Manager 👔</option>
                      <option value="pm">Product Manager (PM) 🗺️</option>
                      <option value="hr">Human Resources (HR) 🤝</option>
                      <option value="qa">QA Engineer 🐛</option>
                      <option value="designer">UI/UX Designer 🎨</option>
                      <option value="other">Other / Freelancer ✨</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant text-xs">
                      ▼
                    </div>
                  </div>
                </div>

                {/* Situations faced field */}
                <div className="space-y-3">
                  <label className="text-xs font-label-bold uppercase tracking-wider text-on-surface-variant block">
                    What common situations do you face? (Select multiple)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {waitlistScenarios.map((sc) => {
                      const isSelected = selectedScenarios.includes(sc.id);
                      return (
                        <button
                          type="button"
                          key={sc.id}
                          onClick={() => toggleScenario(sc.id)}
                          className={`p-3 rounded-xl border text-xs text-left transition-all duration-200 cursor-pointer flex items-center gap-2.5 ${
                            isSelected
                              ? "bg-primary/10 border-primary text-on-surface font-semibold shadow-md shadow-primary/5"
                              : "border-outline-variant/20 hover:border-primary/30 hover:bg-white/5 text-on-surface-variant"
                          }`}
                        >
                          <span className="text-base">{sc.emoji}</span>
                          <span className="truncate">{sc.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={waitlistStatus === "submitting"}
                    className="w-full py-4 bg-primary text-on-primary font-bold rounded-xl hover:scale-[1.01] active:scale-95 transition-all shadow-lg shadow-primary/20 cursor-pointer disabled:opacity-50 text-sm"
                  >
                    {waitlistStatus === "submitting" ? "Submitting details..." : "Get Early Access"}
                  </button>
                </div>
              </form>

              {waitlistStatus === "error" && (
                <p className="mt-4 text-xs font-semibold text-error">
                  {waitlistMsg}
                </p>
              )}

              <p className="mt-6 text-xs text-on-surface-variant/60">No spam. Only major product updates.</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-lowest border-t border-outline-variant/10 mt-24">
        <div className="flex flex-col md:flex-row justify-between items-center py-12 px-6 max-w-5xl mx-auto gap-4">
          <div className="flex flex-col gap-2 items-center md:items-start">
            <span className="font-label-bold text-on-surface-variant flex items-center gap-2">
              <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z"/>
              </svg>
              Saynity
            </span>
            <p className="text-xs text-on-surface-variant/60">© 2026 Saynity — Your workplace communication copilot</p>
          </div>
          <div className="flex flex-wrap justify-center gap-8">
            <a className="text-xs text-on-surface-variant hover:text-primary transition-colors duration-200" href="#">Privacy Policy</a>
            <a className="text-xs text-on-surface-variant hover:text-primary transition-colors duration-200" href="#">Terms of Service</a>
            <a className="text-xs text-on-surface-variant hover:text-primary transition-colors duration-200" href="#">Security</a>
            <a className="text-xs text-on-surface-variant hover:text-primary transition-colors duration-200" href="#">Status</a>
            <a className="text-xs text-on-surface-variant hover:text-primary transition-colors duration-200" href="#">Contact Support</a>
          </div>
        </div>
      </footer>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setShowSuccessModal(false)}
            className="absolute inset-0 bg-background/85 backdrop-blur-md"
          ></div>
          <div className="glass-card rounded-2xl p-8 max-w-sm w-full text-center space-y-6 relative z-10 border-primary/20 shadow-2xl animate-scale-in">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto emerald-glow">
              <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-on-surface">We have taken your response!</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Thank you for sharing your feedback. We will review your input and get back to you soon.
              </p>
            </div>
            <button
              onClick={() => setShowSuccessModal(false)}
              className="w-full py-3 bg-primary text-on-primary font-bold rounded-xl hover:brightness-110 active:scale-95 transition-all cursor-pointer text-sm shadow-lg shadow-primary/10"
            >
              Back to site
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
