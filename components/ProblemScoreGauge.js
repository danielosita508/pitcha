"use client";

import { IconGauge } from "./Icons";

// Clean Editorial Business Strength Score card (0-10)
export default function ProblemScoreGauge({ score = 0 }) {
  const numericScore = typeof score === "number" ? score : parseFloat(score) || 0;

  let tierInfo = {
    label: "Needs a Clearer Problem",
    badgeClass: "bg-rose-50 text-rose-800 border-rose-200",
    barClass: "bg-rose-600",
    scoreColor: "text-rose-700",
    description:
      "Customers may not feel a strong enough need yet. Narrow down who you serve and what problem you fix first.",
  };

  if (numericScore >= 8) {
    tierInfo = {
      label: "Strong Business Opportunity",
      badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
      barClass: "bg-emerald-600",
      scoreColor: "text-emerald-700",
      description:
        "Clear customer demand, strong local market fit, and solid room to grow.",
    };
  } else if (numericScore >= 5) {
    tierInfo = {
      label: "Good Idea · Room to Improve",
      badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
      barClass: "bg-amber-500",
      scoreColor: "text-amber-700",
      description:
        "There is a real need here, though reaching customers or making steady profit needs a clearer plan.",
    };
  }

  const percentage = Math.min(100, Math.max(0, (numericScore / 10) * 100));

  return (
    <div className="editorial-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
      <div className="flex flex-col gap-2 max-w-xl">
        <span className="section-eyebrow flex items-center gap-1.5">
          <IconGauge className="w-3.5 h-3.5 text-slate-500" />
          <span>Business Strength Score</span>
        </span>

        <div className="flex flex-wrap items-center gap-3 mt-1">
          <span
            className={`px-3 py-1 rounded-md border text-xs font-outfit font-bold uppercase tracking-wider ${tierInfo.badgeClass}`}
          >
            {tierInfo.label}
          </span>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed mt-1">
          {tierInfo.description}
        </p>

        {/* Clean Progress Bar */}
        <div className="w-full max-w-md bg-slate-100 rounded-full h-2.5 overflow-hidden border border-slate-200 mt-2">
          <div
            className={`h-full rounded-full ${tierInfo.barClass} transition-all duration-700 ease-out`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Big Tabular Score Block */}
      <div className="flex items-baseline gap-1.5 sm:px-6 sm:py-4 sm:bg-slate-50 sm:border sm:border-slate-200 sm:rounded-xl shrink-0">
        <span className={`font-outfit text-5xl sm:text-6xl font-extrabold tracking-tight tabular-nums ${tierInfo.scoreColor}`}>
          {numericScore}
        </span>
        <span className="font-mono text-xl font-bold text-slate-400">/10</span>
      </div>
    </div>
  );
}
