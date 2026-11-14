"use client";

// High-impact Clean Light Problem Viability Meter (0-10) with crisp HUD arcs and verdict badges
export default function ProblemScoreGauge({ score = 0 }) {
  const numericScore = typeof score === "number" ? score : parseFloat(score) || 0;

  // Determine tier and styling
  let tierInfo = {
    label: "CRITICAL GAPS / HIGH RISK",
    badgeClass: "bg-rose-50 text-rose-700 border-rose-300 shadow-xs",
    meterClass: "from-rose-500 to-amber-500",
    glowColor: "rgba(225, 29, 72, 0.15)",
    textGradient: "from-rose-600 via-rose-500 to-amber-600",
    description: "Fundamental business or technical blockers detected. Address these urgently before pitching.",
  };

  if (numericScore >= 8) {
    tierInfo = {
      label: "INVESTABLE • HACKATHON WINNER POTENTIAL",
      badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-300 shadow-xs",
      meterClass: "from-emerald-500 via-teal-500 to-cyan-600",
      glowColor: "rgba(5, 150, 105, 0.15)",
      textGradient: "from-emerald-700 via-teal-600 to-cyan-700",
      description: "Exceptional local market fit, clear urgency, and defendable value proposition.",
    };
  } else if (numericScore >= 5) {
    tierInfo = {
      label: "SURVIVABLE • NEEDS LOCAL MARKET PIVOT",
      badgeClass: "bg-amber-50 text-amber-800 border-amber-300 shadow-xs",
      meterClass: "from-amber-500 to-emerald-500",
      glowColor: "rgba(217, 119, 6, 0.15)",
      textGradient: "from-amber-700 via-amber-600 to-emerald-700",
      description: "Valid pain point identified, but unit economics or customer adoption friction remain high.",
    };
  }

  const percentage = Math.min(100, Math.max(0, (numericScore / 10) * 100));

  return (
    <div className="relative bg-white rounded-3xl p-6 sm:p-8 flex flex-col items-center text-center shadow-sm overflow-hidden border border-slate-200">
      {/* Background radial soft flare */}
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 rounded-full blur-[70px] pointer-events-none opacity-60"
        style={{ backgroundColor: tierInfo.glowColor }}
      />

      <span className="font-outfit text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2">
        <svg className="w-3.5 h-3.5 text-cyan-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
        <span>Problem Urgency & Viability Index</span>
      </span>

      {/* Big Score Number */}
      <div className="flex items-baseline justify-center gap-2 font-mono my-2 relative">
        <span
          className={`font-outfit text-7xl sm:text-8xl font-black tracking-tight bg-gradient-to-b ${tierInfo.textGradient} bg-clip-text text-transparent`}
        >
          {numericScore}
        </span>
        <span className="font-outfit text-3xl font-extrabold text-slate-400">/10</span>
      </div>

      {/* Verbal Verdict Pill */}
      <div
        className={`px-4 py-1.5 rounded-full border text-xs sm:text-sm font-outfit font-black tracking-wider uppercase mb-5 ${tierInfo.badgeClass}`}
      >
        {tierInfo.label}
      </div>

      {/* Animated Visual Meter Bar */}
      <div className="w-full max-w-md bg-slate-100 rounded-full h-3 p-0.5 overflow-hidden border border-slate-200 relative mb-4">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${tierInfo.meterClass} transition-all duration-1000 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* Score Context Explanation */}
      <p className="text-xs sm:text-sm text-slate-600 max-w-lg leading-relaxed font-sans">
        {tierInfo.description}
      </p>
    </div>
  );
}
