"use client";

import { MARKETS } from "@/lib/markets";

// Cinematic Startup Idea Console with African market selectors, quick prompts, and luminous action triggers
export default function IdeaInput({
  idea,
  setIdea,
  onSubmit,
  isLoading,
  isPro,
  xrayCount,
  onUpgradeClick,
  selectedMarket = "nigeria",
  onSelectMarket,
}) {
  const charCount = (idea || "").trim().length;
  const isTooShort = charCount < 10;
  const isFreeExhausted = !isPro && xrayCount >= 1;

  const currentMarketConfig = MARKETS[selectedMarket] || MARKETS.nigeria;
  const examplePrompts = currentMarketConfig.examples;

  function handleSubmit(e) {
    e.preventDefault();
    if (isTooShort || isLoading) return;
    if (isFreeExhausted) {
      onUpgradeClick();
      return;
    }
    onSubmit();
  }

  return (
    <section className="w-full flex flex-col gap-4">
      {/* Target Ecosystem Selector Bar */}
      <div className="glass-panel rounded-2xl p-3 sm:px-5 flex flex-wrap items-center justify-between gap-3 shadow-lg">
        <div className="flex items-center gap-2 text-xs font-outfit font-bold text-slate-300 uppercase tracking-wider">
          <svg className="w-4 h-4 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="6" />
            <circle cx="12" cy="12" r="2" />
          </svg>
          <span>African Tech Ecosystem:</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {Object.values(MARKETS).map((m) => {
            const isSelected = selectedMarket === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onSelectMarket && onSelectMarket(m.id)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all duration-200 flex items-center gap-1.5 ${
                  isSelected
                    ? "bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 text-emerald-300 border-emerald-500/50 shadow-glow-emerald"
                    : "bg-slate-900/60 text-slate-400 hover:text-white border-white/[0.06] hover:bg-slate-800/80"
                }`}
              >
                <span>{m.flag}</span>
                <span>{m.name}</span>
                <span className="text-[10px] opacity-75 font-mono">({m.currency.split(" ")[0]})</span>
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Cinematic Main Console Input Card */}
        <div className="relative group rounded-3xl p-[1px] bg-gradient-to-b from-white/15 via-white/[0.05] to-transparent focus-within:from-emerald-500 focus-within:via-cyan-500 focus-within:to-indigo-500 transition-all duration-500 shadow-2xl">
          <div className="bg-[#0b101d]/90 backdrop-blur-2xl rounded-3xl p-5 sm:p-7 flex flex-col gap-3">
            {/* Header label & market badge */}
            <div className="flex items-center justify-between">
              <label
                htmlFor="idea-input"
                className="font-outfit text-xs font-bold text-slate-300 uppercase tracking-widest flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                <span>Pitch Your Idea • {currentMarketConfig.name} Market Lens</span>
              </label>

              <span className="text-[11px] font-mono font-medium text-slate-400 bg-slate-900/90 px-2.5 py-1 rounded-lg border border-white/5">
                Currency: <strong className="text-emerald-400">{currentMarketConfig.currency}</strong>
              </span>
            </div>

            {/* Large text input */}
            <textarea
              id="idea-input"
              rows={4}
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="e.g. An AI bookkeeping assistant that helps market women in Balogun market record daily inventory via WhatsApp voice notes in Yoruba and Pidgin..."
              className="w-full bg-transparent text-white placeholder-slate-500 text-base sm:text-lg resize-none focus:outline-none leading-relaxed font-sans"
            />

            {/* Bottom metadata toolbar */}
            <div className="pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3 text-xs">
              {/* Live Character counter & state */}
              <div className="flex items-center gap-2.5">
                <span
                  className={`font-mono text-xs font-bold px-2.5 py-0.5 rounded-lg border transition-colors ${
                    isTooShort
                      ? "bg-rose-500/10 text-rose-400 border-rose-500/30"
                      : "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                  }`}
                >
                  {charCount} characters
                </span>
                <span className="text-slate-400 text-xs">
                  {isTooShort ? "Minimum 10 characters required" : "Ready for cross-examination"}
                </span>
              </div>

              {/* Usage Tier Pill */}
              <div className="flex items-center gap-2 text-xs">
                {isPro ? (
                  <span className="text-emerald-400 font-semibold flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Unlimited Pro Evaluations
                  </span>
                ) : (
                  <span className="text-slate-400 bg-slate-900/80 px-2.5 py-0.5 rounded-full border border-slate-800">
                    Free Tier: <strong className="text-white">{Math.max(0, 1 - xrayCount)}</strong> remaining
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Example Pitch Cards */}
        <div className="flex flex-col gap-2">
          <span className="text-xs text-slate-400 font-outfit uppercase tracking-wider font-semibold flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
            </svg>
            Quick inspiration prompts:
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {examplePrompts.map((prompt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setIdea(prompt)}
                className="text-left text-xs bg-slate-900/60 hover:bg-slate-800/90 text-slate-300 hover:text-white p-3 rounded-2xl border border-white/[0.06] hover:border-emerald-500/40 transition-all duration-200 group active:scale-98 shadow-sm flex items-start gap-2"
              >
                <span className="text-emerald-400 font-bold group-hover:scale-110 transition-transform">→</span>
                <span className="line-clamp-2 leading-relaxed">{prompt}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Action Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>AI Venture Persona:</span>
            <span className="text-slate-200 font-medium">Brutally honest African tech investor & analyst</span>
          </div>

          <button
            type="submit"
            disabled={isTooShort || isLoading}
            className={`w-full sm:w-auto h-13 px-8 rounded-2xl font-outfit font-extrabold text-sm tracking-wide transition-all duration-300 flex items-center justify-center gap-2.5 shadow-xl ${
              isTooShort || isLoading
                ? "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/50"
                : isFreeExhausted
                ? "bg-gradient-to-r from-amber-500 to-rose-600 text-white shadow-glow-gold hover:scale-[1.02] active:scale-95"
                : "bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white shadow-glow-emerald hover:scale-[1.02] active:scale-95"
            }`}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                <span>Analyzing Pitch with Gemini AI...</span>
              </>
            ) : isFreeExhausted ? (
              <>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <span>Free X-Ray Used • Upgrade to Pro</span>
              </>
            ) : (
              <>
                <span>Run Idea X-Ray</span>
                <svg className="w-4 h-4 text-emerald-200 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
}
