"use client";

import { usePollar } from "@pollar/react";

// Pricing section with Pollar Stellar Testnet payments: 5 USDC with 1-click 5 XLM fallback
export default function PricingSection({
  isPro,
  onUpgradeClick,
  stellarTxHash,
  onPayFallbackXlm,
  isPaying = false,
}) {
  const { isAuthenticated, wallet, openLoginModal } = usePollar();

  return (
    <section className="w-full flex flex-col gap-8 pt-8 border-t border-white/[0.08]">
      {/* Title */}
      <div className="text-center max-w-xl mx-auto flex flex-col gap-2">
        <span className="font-outfit text-xs font-extrabold text-amber-400 uppercase tracking-widest flex items-center justify-center gap-1.5">
          <svg className="w-4 h-4 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
          <span>Pollar Web3 Hackathon Pricing</span>
        </span>
        <h2 className="font-outfit text-2xl sm:text-3xl font-black text-white tracking-tight">
          Invest in Your Pitch on Stellar Testnet
        </h2>
        <p className="text-xs sm:text-sm text-slate-400">
          Powered by Pollar on Stellar Testnet. Pay with 5 USDC or 5 native XLM test tokens. Zero recurring fees.
        </p>
      </div>

      {/* 3-Tier Pricing Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {/* Tier 1: Free Starter */}
        <div className="glass-panel rounded-3xl p-6 sm:p-7 flex flex-col justify-between border border-white/[0.08]">
          <div>
            <span className="font-outfit text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Starter Builder
            </span>
            <div className="flex items-baseline gap-1 my-3">
              <span className="font-outfit text-3xl font-black text-white">$0</span>
              <span className="text-xs text-slate-500 font-medium">/ Free Forever</span>
            </div>
            <p className="text-xs text-slate-400 mb-6 leading-relaxed">
              Quick sanity check for African startup hackathon brainstorming sessions.
            </p>

            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <span className="text-emerald-400 font-bold">✓</span>
                <span>1 Idea X-Ray analysis per browser</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-400 font-bold">✓</span>
                <span>1 Judge question (Ada - Tech Judge)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-400 font-bold">✓</span>
                <span>60-second spoken pitch script</span>
              </li>
              <li className="flex items-center gap-2 text-slate-500 line-through">
                <span>✕</span>
                <span>Tunde (Business) & Sarah (UX) judges</span>
              </li>
              <li className="flex items-center gap-2 text-slate-500 line-through">
                <span>✕</span>
                <span>10-Slide Deck PDF export</span>
              </li>
            </ul>
          </div>

          <div className="mt-8 pt-4 border-t border-white/[0.06]">
            <span className="block w-full py-2.5 text-center rounded-xl text-xs font-bold bg-slate-900 text-slate-400 border border-white/5">
              {isPro ? "Previous Tier" : "Active Free Tier"}
            </span>
          </div>
        </div>

        {/* Tier 2: Pro (FEATURED) */}
        <div className="relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-b from-[#0e1628] via-[#090e1c] to-[#040711] border-2 border-emerald-500 shadow-glow-emerald">
          {/* Top Badge */}
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-outfit font-black text-[11px] uppercase tracking-wider px-3.5 py-0.5 rounded-full shadow-lg">
            STELLAR TESTNET • PRO PASS
          </div>

          <div>
            <div className="flex items-center justify-between mt-1">
              <span className="font-outfit text-xs font-extrabold text-emerald-400 uppercase tracking-wider">
                Hackathon Winner (Pro)
              </span>
              <span className="text-[10px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 px-2 py-0.5 rounded-full font-mono font-bold">
                Pollar Wallet
              </span>
            </div>

            <div className="flex items-baseline gap-1.5 my-3">
              <span className="font-outfit text-4xl sm:text-5xl font-black text-white">$5</span>
              <span className="text-xs text-slate-400 font-mono">USDC (or 5 XLM)</span>
            </div>
            <p className="text-xs text-slate-300 mb-6 leading-relaxed">
              Complete investor prep suite to dominate your hackathon demo. Instant on-chain activation.
            </p>

            <ul className="space-y-3 text-xs text-slate-200">
              <li className="flex items-center gap-2.5 font-medium">
                <span className="text-emerald-400 font-bold">✓</span>
                <span><strong>Unlimited</strong> Idea X-Ray evaluations</span>
              </li>
              <li className="flex items-center gap-2.5 font-medium">
                <span className="text-emerald-400 font-bold">✓</span>
                <span><strong>All 3 AI Judges</strong> (Ada, Tunde & Sarah)</span>
              </li>
              <li className="flex items-center gap-2.5 font-medium">
                <span className="text-emerald-400 font-bold">✓</span>
                <span>Unlimited judge questions & score feedback</span>
              </li>
              <li className="flex items-center gap-2.5 font-medium">
                <span className="text-emerald-400 font-bold">✓</span>
                <span>10-Slide investor deck blueprint & PDF export</span>
              </li>
              <li className="flex items-center gap-2.5 font-medium">
                <span className="text-emerald-400 font-bold">✓</span>
                <span>Second-by-second stage demo script with cues</span>
              </li>
            </ul>
          </div>

          <div className="mt-8 pt-4 border-t border-white/[0.08] flex flex-col gap-2.5">
            {isPro ? (
              <div className="flex flex-col gap-2">
                <span className="block w-full py-3 text-center rounded-2xl text-xs font-outfit font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 shadow-glow-emerald">
                  ✓ Pro Status Active on Stellar
                </span>
                {stellarTxHash && (
                  <a
                    href={`https://stellar.expert/explorer/testnet/tx/${stellarTxHash}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-center text-[11px] font-mono text-cyan-400 hover:text-cyan-300 underline"
                  >
                    View Verified Tx on Stellar Expert ↗
                  </a>
                )}
              </div>
            ) : !isAuthenticated || !wallet ? (
              <button
                onClick={openLoginModal}
                className="w-full py-3.5 rounded-2xl text-xs sm:text-sm font-outfit font-extrabold bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white shadow-glow-indigo transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
              >
                <span>Sign In with Pollar Wallet to Upgrade</span>
                <svg className="w-4 h-4 text-cyan-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
                  <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
                </svg>
              </button>
            ) : (
              <div className="flex flex-col gap-2">
                {/* Main 5 USDC button */}
                <button
                  onClick={onUpgradeClick}
                  disabled={isPaying}
                  className="w-full py-3.5 rounded-2xl text-xs sm:text-sm font-outfit font-black bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-slate-950 shadow-glow-emerald transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
                >
                  {isPaying ? (
                    <>
                      <svg className="animate-spin h-4 w-4 text-slate-950" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      <span>Submitting to Stellar Testnet...</span>
                    </>
                  ) : (
                    <>
                      <span>Upgrade to Pro ($5 USDC)</span>
                      <svg className="w-4 h-4 text-slate-950" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                      </svg>
                    </>
                  )}
                </button>

                {/* 1-click fallback to 5 native XLM / Test Live Tier Checkout */}
                <button
                  onClick={() => onPayFallbackXlm ? onPayFallbackXlm() : onUpgradeClick()}
                  disabled={isPaying}
                  className="w-full py-2.5 rounded-xl text-xs font-outfit font-bold bg-slate-900/80 hover:bg-slate-800 border border-white/10 text-cyan-300 hover:text-white transition-all flex items-center justify-center gap-1.5"
                >
                  <span>⚡ 1-Click Fallback: Pay 5 XLM</span>
                  <span className="text-[10px] text-slate-500 font-mono">(No USDC needed)</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Tier 3: Team / Campus Club */}
        <div className="glass-panel rounded-3xl p-6 sm:p-7 flex flex-col justify-between border border-dashed border-white/10 opacity-75">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-outfit text-xs font-bold text-slate-500 uppercase tracking-wider">
                Campus Hub & Incubator
              </span>
              <span className="text-[10px] bg-slate-900 text-slate-400 px-2 py-0.5 rounded-full font-bold">
                Coming Soon
              </span>
            </div>

            <div className="flex items-baseline gap-1 my-3">
              <span className="font-outfit text-3xl font-black text-slate-400">Custom</span>
            </div>
            <p className="text-xs text-slate-500 mb-6 leading-relaxed">
              For tech societies, GDGs, and university incubators across Africa.
            </p>

            <ul className="space-y-3 text-xs text-slate-500">
              <li className="flex items-center gap-2">
                <span>•</span>
                <span>Bulk licenses for 50+ students</span>
              </li>
              <li className="flex items-center gap-2">
                <span>•</span>
                <span>Custom local judge personas</span>
              </li>
              <li className="flex items-center gap-2">
                <span>•</span>
                <span>Live Stellar hackathon leaderboard</span>
              </li>
            </ul>
          </div>

          <div className="mt-8 pt-4 border-t border-white/[0.06]">
            <button
              disabled
              className="w-full py-2.5 rounded-xl text-xs font-medium bg-slate-900 text-slate-600 border border-slate-800 cursor-not-allowed"
            >
              Contact Campus Partner
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
