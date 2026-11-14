"use client";

import { MARKETS } from "@/lib/markets";

// Clean Light Startup Idea Console with African market selectors, quick prompts, and luminous action triggers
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
      <div className="bg-white rounded-2xl p-3 sm:px-5 flex flex-wrap items-center justify-between gap-3 shadow-sm border border-slate-200">
        <div className="flex items-center gap-2 text-xs font-outfit font-bold text-slate-700 uppercase tracking-wider">
          <svg className="w-4 h-4 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
                className={`text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                  isSelected
                    ? "bg-emerald-50 text-emerald-800 border-emerald-400 font-bold shadow-xs"
                    : "bg-slate-50 text-slate-600 hover:text-slate-900 border-slate-200 hover:bg-slate-100"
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
        {/* Clean Console Input Card */}
        <div className="rounded-3xl p-[1px] bg-gradient-to-b from-slate-200 to-slate-100 focus-within:from-emerald-500 focus-within:to-indigo-500 transition-all duration-300 shadow-sm">
          <div className="bg-white rounded-3xl p-5 sm:p-7 flex flex-col gap-3">
            {/* Header label & market badge */}
            <div className="flex items-center justify-between">
              <label
                htmlFor="idea-input"
                className="font-outfit text-xs font-bold text-slate-700 uppercase tracking-widest flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping" />
                <span>Pitch Your Idea • {currentMarketConfig.name} Market Lens</span>
              </label>

              <span className="text-[11px] font-mono font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200">
                Currency: <strong className="text-emerald-700 font-bold">{currentMarketConfig.currency}</strong>
              </span>
            </div>

            {/* Large text input */}
            <textarea
              id="idea-input"
              rows={4}
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="e.g. An AI bookkeeping assistant that helps market women in Balogun market record daily inventory via WhatsApp voice notes in Yoruba and Pidgin..."
              className="w-full bg-slate-50 text-slate-900 placeholder-slate-400 text-base sm:text-lg resize-none focus:outline-none leading-relaxed font-sans p-3.5 rounded-2xl border border-slate-200 focus:border-emerald-500 transition"
            />

            {/* Bottom metadata toolbar */}
            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 font-mono">
                <span
                  className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                    isTooShort
                      ? "bg-rose-50 text-rose-700 border border-rose-200"
                      : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  }`}
                >
                  {charCount} chars {isTooShort ? "(min 10)" : "✓ Ready"}
                </span>
                <span className="text-slate-500 text-[11px]">
                  {isTooShort
                    ? "Explain the problem, solution, and local customer"
                    : "Sufficient detail for deep Gemini analysis"}
                </span>
              </div>

              {/* Action trigger button */}
              <button
                type="submit"
                disabled={isTooShort || isLoading}
                className={`px-6 py-3 rounded-2xl font-outfit font-black text-xs sm:text-sm tracking-wide transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                  isTooShort || isLoading
                    ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white shadow-sm hover:scale-[1.02] active:scale-95"
                }`}
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    <span>Running Brutal AI X-Ray...</span>
                  </>
                ) : isFreeExhausted ? (
                  <>
                    <span>Unlock Pro to Run Another X-Ray</span>
                    <span className="text-amber-200">🔒</span>
                  </>
                ) : (
                  <>
                    <span>Tear My Idea Apart (Idea X-Ray)</span>
                    <svg className="w-4 h-4 text-emerald-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Quick-Prompt Pills */}
        <div className="flex flex-col gap-2">
          <span className="text-[11px] font-outfit font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-amber-500" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <span>Or test these {currentMarketConfig.name} startup benchmarks:</span>
          </span>

          <div className="flex flex-wrap gap-2">
            {examplePrompts.map((promptText, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setIdea(promptText)}
                className="text-left text-xs bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 border border-slate-200 hover:border-slate-300 rounded-xl px-3.5 py-2 transition shadow-xs cursor-pointer flex items-center gap-2 group"
              >
                <span className="text-emerald-600 font-bold group-hover:scale-125 transition-transform">⚡</span>
                <span className="line-clamp-1">{promptText}</span>
              </button>
            ))}
          </div>
        </div>
      </form>
    </section>
  );
}
