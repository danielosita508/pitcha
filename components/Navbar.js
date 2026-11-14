"use client";

import { usePollar } from "@pollar/react";

// Clean Light Navigation Bar with Pollar Wallet authentication, Stellar address, and Tx History
export default function Navbar({
  isPro,
  onUpgradeClick,
  onTogglePro,
  stellarTxHash,
}) {
  const { wallet, isAuthenticated, openLoginModal, openTxHistoryModal } = usePollar();

  const shortenedAddress = wallet?.address
    ? `${wallet.address.slice(0, 4)}...${wallet.address.slice(-4)}`
    : "";

  return (
    <header className="w-full border-b border-slate-200 bg-white/90 backdrop-blur-xl sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between">
        {/* Brand identity with clean luminous logo */}
        <div className="flex items-center gap-3">
          <div className="relative group flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 via-indigo-600 to-cyan-500 p-[1.5px] shadow-sm">
              <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-emerald-600 group-hover:scale-110 transition-transform duration-300"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                  <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                  <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                  <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
                </svg>
              </div>
            </div>

            <div className="flex flex-col">
              <span className="font-outfit text-2xl font-black tracking-tight text-slate-900 flex items-center gap-1.5">
                Pitcha
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500" />
              </span>
              <span className="text-[10px] font-mono text-slate-500 tracking-wider uppercase -mt-0.5">
                Stellar Testnet • Pollar
              </span>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-ping" />
            <span>Pollar Web3 Pass</span>
          </div>
        </div>

        {/* Plan indicator and Pollar Wallet controls */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* User Wallet State */}
          {!isAuthenticated || !wallet ? (
            <button
              onClick={openLoginModal}
              className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs font-outfit font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
            >
              <svg className="w-4 h-4 text-cyan-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
                <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
              </svg>
              <span>Sign In with Pollar Wallet</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              {/* Shortened Stellar address */}
              <div
                title={wallet.address}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs font-mono text-slate-800"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>{shortenedAddress}</span>
              </div>

              {/* Tx History button */}
              <button
                onClick={openTxHistoryModal}
                title="View Stellar Transaction History"
                className="px-2.5 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-xs font-outfit font-semibold text-slate-700 hover:text-slate-900 transition active:scale-95 flex items-center gap-1 cursor-pointer shadow-xs"
              >
                <svg className="w-3.5 h-3.5 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 14 14" />
                </svg>
                <span className="hidden sm:inline">Tx History</span>
              </button>
            </div>
          )}

          {/* Pro Status or Upgrade Button */}
          {isPro ? (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-300 px-3 py-1.5 rounded-full shadow-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-outfit font-extrabold text-emerald-800 tracking-wide uppercase">
                  PRO UNLOCKED
                </span>
              </div>

              {stellarTxHash && (
                <a
                  href={`https://stellar.expert/explorer/testnet/tx/${stellarTxHash}`}
                  target="_blank"
                  rel="noreferrer"
                  title="View on Stellar Expert Explorer"
                  className="hidden md:flex items-center gap-1 text-[11px] font-mono text-cyan-600 hover:text-cyan-800 underline font-semibold"
                >
                  <span>Tx Link ↗</span>
                </a>
              )}

              <button
                onClick={onTogglePro}
                title="Toggle Demo Mode"
                className="text-[10px] text-slate-400 hover:text-slate-600 underline cursor-pointer"
              >
                (Demo Switch)
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={onUpgradeClick}
                className="relative group overflow-hidden text-xs font-outfit font-extrabold text-white px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 shadow-sm transition-all duration-300 hover:scale-[1.03] active:scale-95 flex items-center gap-1.5 cursor-pointer"
              >
                <svg className="w-3.5 h-3.5 text-amber-200" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                <span>Upgrade to Pro ($5 USDC)</span>
              </button>

              <button
                onClick={onTogglePro}
                title="Quick Demo Mode Switch"
                className="text-[10px] text-slate-400 hover:text-slate-600 underline cursor-pointer"
              >
                (Demo Switch)
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
