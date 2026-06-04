"use client";

import { DashboardStats } from "@/lib/analytics";

interface AnalyticsCardProps {
  stats: DashboardStats;
  isAdmin?: boolean;
}

export default function AnalyticsCard({ stats, isAdmin = false }: AnalyticsCardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {/* Metric 1: Generations Count */}
      <div className="glass-card p-6 rounded-xl space-y-2">
        <span className="text-xs font-label-bold text-on-surface-variant/60 tracking-wider uppercase block">
          {isAdmin ? "Total Generations" : "Generations This Month"}
        </span>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-on-surface">
            {isAdmin ? stats.totalGenerations : stats.generationsThisMonth}
          </span>
          <span className="text-xs text-primary font-semibold flex items-center gap-0.5">
            <span className="material-symbols-outlined text-xs">trending_up</span>
            +12%
          </span>
        </div>
        <p className="text-xs text-on-surface-variant leading-relaxed">
          Active workplace writing assistance tracking.
        </p>
      </div>

      {/* Metric 2: Top Situation */}
      <div className="glass-card p-6 rounded-xl space-y-2">
        <span className="text-xs font-label-bold text-on-surface-variant/60 tracking-wider uppercase block">
          Most Used Situation
        </span>
        <div className="flex items-center gap-2">
          <span className="text-2xl">{stats.topSituation.emoji}</span>
          <span className="text-lg font-bold text-on-surface truncate">
            {stats.topSituation.name}
          </span>
        </div>
        <p className="text-xs text-on-surface-variant leading-relaxed">
          Selected situation was queried {stats.topSituation.count} times.
        </p>
      </div>

      {/* Metric 3: Top Tone */}
      <div className="glass-card p-6 rounded-xl space-y-2">
        <span className="text-xs font-label-bold text-on-surface-variant/60 tracking-wider uppercase block">
          Most Used Tone
        </span>
        <div className="flex items-center gap-2">
          <span className="text-2xl">{stats.topTone.emoji}</span>
          <span className="text-lg font-bold text-on-surface">
            {stats.topTone.name}
          </span>
        </div>
        <p className="text-xs text-on-surface-variant leading-relaxed">
          Reflects the preferred workplace communication vibe.
        </p>
      </div>

      {/* Metric 4: Platform Usage */}
      <div className="glass-card p-6 rounded-xl space-y-3">
        <span className="text-xs font-label-bold text-on-surface-variant/60 tracking-wider uppercase block">
          Platform Distribution
        </span>
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-on-surface-variant">
            <span>Slack ({stats.slackUsage}%)</span>
            <span>Gmail ({stats.emailUsage}%)</span>
          </div>
          {/* Distribution Bar */}
          <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden flex">
            <div
              style={{ width: `${stats.slackUsage}%` }}
              className="h-full bg-[#350d36]"
              title="Slack"
            ></div>
            <div
              style={{ width: `${stats.emailUsage}%` }}
              className="h-full bg-white"
              title="Gmail"
            ></div>
            <div
              style={{ width: `${stats.teamsUsage}%` }}
              className="h-full bg-[#4b53bc]"
              title="Teams"
            ></div>
          </div>
          <div className="flex justify-between text-[10px] text-on-surface-variant/50 pt-0.5">
            <span>Teams: {stats.teamsUsage}%</span>
          </div>
        </div>
      </div>

      {isAdmin && (
        <>
          {/* Extra Admin metrics */}
          <div className="glass-card p-6 rounded-xl space-y-2 md:col-span-2">
            <span className="text-xs font-label-bold text-on-surface-variant/60 tracking-wider uppercase block">
              Total Signed Up Users
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-on-surface">{stats.totalUsers}</span>
              <span className="text-xs text-primary font-semibold flex items-center gap-0.5">
                <span className="material-symbols-outlined text-xs">group</span>
                Waitlist + Accounts
              </span>
            </div>
          </div>
          <div className="glass-card p-6 rounded-xl space-y-2 md:col-span-2">
            <span className="text-xs font-label-bold text-on-surface-variant/60 tracking-wider uppercase block">
              Conversion Rate
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-on-surface">{stats.conversionRate}%</span>
              <span className="text-xs text-on-surface-variant font-semibold">
                Waitlist to Registered Ratio
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
