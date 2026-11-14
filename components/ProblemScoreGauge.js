"use client";

// High-impact Cinematic Problem Viability Meter (0-10) with glowing HUD arcs and verdict badges
export default function ProblemScoreGauge({ score = 0 }) {
  const numericScore = typeof score === "number" ? score : parseFloat(score) || 0;

  // Determine tier and styling
  let tierInfo = {
    label: "CRITICAL GAPS / HIGH RISK",
    badgeClass: "bg-rose-500/20 text-rose-300 border-rose-500/40 shadow-glow-coral",
    meterClass: "from-rose-500 to-amber-500",
    glowColor: "rgba(244, 63, 94, 0.4)",
    textGradient: "from-rose-400 via-rose-300 to-amber-200",
    description: "Fundamental business or technical blockers detected. Address these urgently before pitching.",
  };

  if (numericScore >= 8) {
    tierInfo = {
      label: "INVESTABLE • HACKATHON WINNER POTENTIAL",
      badgeClass: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-glow-emerald",
      meterClass: "from-emerald-500 via-teal-400 to-cyan-400",
      glowColor: "rgba(16, 185, 129, 0.4)",
      textGradient: "from-emerald-300 via-teal-200 to-cyan-200",
      description: "Exceptional local market fit, clear urgency, and defendable value proposition.",
    };
  } else if (numericScore >= 5) {
    tierInfo = {
      label: "SURVIVABLE • NEEDS LOCAL MARKET PIVOT",
      badgeClass: "bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-glow-gold",
      meterClass: "from-amber-500 to-emerald-400",
      glowColor: "rgba(245, 158, 11, 0.4)",
      textGradient: "from-amber-300 via-yellow-200 to-emerald-200",
      description: "Valid pain point identified, but unit economics or customer adoption friction remain high.",
    };
  }

  const percentage = Math.min(100, Math.max(0, (numericScore / 10) * 100));

  return (
    <div className="relative glass-panel rounded-3xl p-6 sm:p-8 flex flex-col items-center text-center shadow-2xl overflow-hidden border border-white/10">
      {/* Background radial spotlight flare */}
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 rounded-full blur-[80px] pointer-events-none opacity-40"
        style={{ backgroundColor: tierInfo.glowColor }}
      />

      <span className="font-outfit text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
        <svg className="w-3.5 h-3.5 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
        <span>Problem Urgency & Viability Index</span>
      </span>

      {/* Cinematic Big Score Number */}
      <div className="flex items-baseline justify-center gap-2 font-mono my-3 relative">
        <span
          className={`font-outfit text-7xl sm:text-8xl font-black tracking-tight bg-gradient-to-b ${tierInfo.textGradient} bg-clip-text text-transparent drop-shadow-lg`}
        >
          {numericScore}
        </span>
        <span className="font-mono text-2xl sm:text-3xl text-slate-500 font-bold">/10</span>
      </div>

      {/* Dynamic Verdict Badge */}
      <div
        className={`inline-flex items-center gap-2 text-xs font-outfit font-extrabold uppercase tracking-wider px-4 py-1.5 rounded-full border mb-4 ${tierInfo.badgeClass}`}
      >
        <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
        <span>{tierInfo.label}</span>
      </div>

      <p className="text-xs sm:text-sm text-slate-400 max-w-lg mb-6 leading-relaxed">
        {tierInfo.description}
      </p>

      {/* 10-Segmented Meter Bar with HUD styling */}
      <div className="w-full max-w-lg">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-2 font-semibold">
          <span className="text-rose-400">0 (FATAL)</span>
          <span className="text-amber-400">5 (AVERAGE)</span>
          <span className="text-emerald-400">10 (BULLETPROOF)</span>
        </div>

        <div className="w-full h-3.5 bg-slate-900/90 rounded-full overflow-hidden p-0.5 border border-white/10 shadow-inner relative">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${tierInfo.meterClass} transition-all duration-1000 ease-out shadow-sm`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  );
}
