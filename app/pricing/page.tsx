"use client";

import Header from "@/components/Header";
import Link from "next/link";

export default function PricingPage() {
  const tiers = [
    {
      name: "Free Sandbox",
      price: "$0",
      description: "Perfect for testing templates and getting started.",
      features: [
        "Access to all 8 standard workplace situations",
        "Polite, Balanced, and Firm tone adjustments",
        "Slack, Gmail, and Teams selector",
        "Dynamic Pro Tips & AI timing guidance",
        "Saves last 10 generations locally",
      ],
      cta: "Try Free Sandbox",
      href: "/dashboard",
      popular: false,
    },
    {
      name: "Pro Copilot",
      price: "$9",
      period: "/mo",
      description: "For professionals who want complete peace of mind.",
      features: [
        "Everything in Free sandbox",
        "Unlimited live Gemini AI generation tokens",
        "Custom situations and prompts context",
        "Unlimited generation logs cloud history",
        "Full dashboard analytics metrics panel",
        "Priority feature updates",
      ],
      cta: "Get Started",
      href: "/login",
      popular: true,
    },
    {
      name: "Enterprise Team",
      price: "Custom",
      description: "Collaborative features for teams and managers.",
      features: [
        "Everything in Pro Copilot",
        "Custom shared company guidelines templates",
        "Team shared favorites & snippets library",
        "Admin control panel and usage analytics",
        "Dedicated account support manager",
        "SLA guarantee & custom integration API",
      ],
      cta: "Contact Sales",
      href: "#",
      popular: false,
    },
  ];

  return (
    <div className="bg-[#060a07] text-[#dfe4dc] min-h-screen font-body-md">
      <Header />

      <main className="max-w-5xl mx-auto py-16 px-6 space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs font-label-bold text-primary tracking-widest uppercase block">
            PRICING OPTIONS
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-on-surface">
            Choose the right plan for your team
          </h1>
          <p className="text-sm text-on-surface-variant max-w-lg mx-auto">
            Saynity helps you eliminate communication anxiety and workplace friction. Choose a tier to unlock advanced features.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          {tiers.map((tier, idx) => (
            <div
              key={idx}
              className={`glass-card p-8 rounded-2xl flex flex-col justify-between relative ${
                tier.popular
                  ? "border-primary bg-primary/[0.02] ring-1 ring-primary/20 shadow-xl"
                  : "border-outline-variant/10 bg-surface-container/10"
              }`}
            >
              {tier.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-on-primary text-[10px] font-bold rounded-full uppercase tracking-wider shadow">
                  Most Popular
                </span>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-on-surface">{tier.name}</h3>
                  <p className="text-xs text-on-surface-variant mt-1.5 min-h-[32px]">
                    {tier.description}
                  </p>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-on-surface">{tier.price}</span>
                  {tier.period && (
                    <span className="text-sm text-on-surface-variant">{tier.period}</span>
                  )}
                </div>

                <div className="w-full h-px bg-outline-variant/20"></div>

                <ul className="space-y-3 text-xs text-on-surface-variant">
                  {tier.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-primary text-sm flex-shrink-0 mt-0.5">
                        check_circle
                      </span>
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <Link
                  href={tier.href}
                  className={`w-full py-3.5 rounded-xl font-bold text-xs transition-all text-center block ${
                    tier.popular
                      ? "bg-primary text-on-primary hover:brightness-110 active:scale-[0.98] emerald-glow"
                      : "glass-card text-on-surface hover:bg-surface-variant/20 active:scale-[0.98]"
                  }`}
                >
                  {tier.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
