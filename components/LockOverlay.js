"use client";

// Reusable blurred lock overlay for gating Pro features on Stellar Testnet
export default function LockOverlay({
  title = "Unlock Full Investor Access",
  subtitle = "Unlock all 3 brutal AI judges, unlimited Idea X-Rays, 10-slide deck export, and second-by-second demo scripts.",
  onUpgradeClick,
  badgeText = "Pro Feature",
}) {
  return (
        <div className="absolute inset-0 z-30 flex items-center justify-center p-4 backdrop-blur-md bg-[#030712]/85 rounded-2xl">
          <div className="max-w-md w-full bg-[#0b101d]/95 border border-indigo-500/40 rounded-3xl p-6 sm:p-8 text-center shadow-2xl relative overflow-hidden">
            {/* Subtle decorative glow */}
            <div className="absolute -top-12 -left-12 w-32 h-32 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl pointer-events-none" />

            {/* Lock icon */}
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-amber-500/20 border border-amber-500/40 flex items-center justify-center text-2xl shadow-glow-gold">
                <svg className="w-6 h-6 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>

              {/* Feature badge */}
                <span className="inline-block text-[11px] font-outfit font-extrabold uppercase tracking-wider text-amber-300 bg-amber-500/15 border border-amber-500/30 px-3.5 py-1 rounded-full mb-3">
                  {badgeText}
                </span>

                {/* Title & subtitle */}
                  <h4 className="font-outfit text-xl font-black text-white tracking-tight mb-2">
                    {title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-400 mb-6 leading-relaxed">
                    {subtitle}
                  </p>

                  {/* Upgrade CTA button */}
                  <button
                    onClick={onUpgradeClick}
                    className="w-full py-3.5 px-6 rounded-2xl font-outfit font-extrabold text-sm bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-600 hover:brightness-110 text-white shadow-glow-emerald transition-all active:scale-95 flex items-center justify-center gap-2"
                  >
                    <span>Upgrade with Pollar ($5 USDC / 5 XLM)</span>
                    <svg className="w-4 h-4 text-amber-300" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                  </button>

                    <p className="mt-3 text-[11px] text-slate-400 font-mono">
                      Pollar Web3 Wallet • Stellar Testnet
                    </p>
                  </div>
                </div>
                );
}
