"use client";

import { useState } from "react";
import { usePollar } from "@pollar/react";

/**
 * PollarLedgerCard: Compact "Pollar On-Chain Ledger" card showing the user's
 * connected Stellar wallet address, latest transaction hash, sponsored fee status,
 * and a button to open Pollar's transaction history modal.
 */
export default function PollarLedgerCard({ stellarTxHash }) {
  const { wallet, isAuthenticated, openLoginModal, openTxHistoryModal } = usePollar();
  const [copied, setCopied] = useState(false);

  const address = wallet?.address || "";
  const shortenedAddress = address
    ? `${address.slice(0, 6)}...${address.slice(-6)}`
    : "Not Connected";

  const handleCopy = async () => {
    if (!address) return;
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error("Failed to copy address:", e);
    }
  };

  return (
    <div className="w-full bg-[#0b1329]/90 border border-indigo-500/30 rounded-2xl p-4 sm:p-5 shadow-glow-indigo relative overflow-hidden">
      {/* Background radial shimmer */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
        {/* Left: Ledger status and identity */}
        <div className="flex items-start sm:items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-emerald-500 to-cyan-400 p-[1.5px] shrink-0">
            <div className="w-full h-full bg-[#080d1a] rounded-[10px] flex items-center justify-center">
              <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-white font-mono">
                Pollar On-Chain Ledger
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-950/80 text-emerald-400 border border-emerald-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Stellar Testnet
              </span>
            </div>

            {/* Wallet Address Display */}
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs text-slate-400">Wallet:</span>
              {isAuthenticated && address ? (
                <button
                  type="button"
                  onClick={handleCopy}
                  title="Click to copy full address"
                  className="font-mono text-xs text-slate-200 hover:text-emerald-400 bg-slate-900/80 px-2 py-0.5 rounded border border-slate-700/60 transition cursor-pointer flex items-center gap-1"
                >
                  <span>{shortenedAddress}</span>
                  {copied ? (
                    <span className="text-[10px] text-emerald-400">✓</span>
                  ) : (
                    <svg className="w-3 h-3 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  )}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={openLoginModal}
                  className="text-xs text-indigo-400 hover:text-indigo-300 underline font-medium cursor-pointer"
                >
                  Connect Pollar Wallet
                </button>
              )}

              {/* Sponsored Fee Status */}
              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium bg-indigo-950/70 text-indigo-300 border border-indigo-500/20">
                ⚡ Sponsored Fees Active
              </span>
            </div>
          </div>
        </div>

        {/* Right: Latest Tx Hash & History Trigger */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {stellarTxHash ? (
            <a
              href={`https://stellar.expert/explorer/testnet/tx/${stellarTxHash}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-emerald-500/40 text-xs font-mono text-emerald-400 transition"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Tx: {stellarTxHash.slice(0, 8)}...{stellarTxHash.slice(-6)}</span>
              <span className="text-[10px] text-cyan-400">↗</span>
            </a>
          ) : (
            <span className="text-[11px] text-slate-500 font-mono">
              No recent tx recorded
            </span>
          )}

          <button
            type="button"
            onClick={() => openTxHistoryModal && openTxHistoryModal()}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <svg className="w-3.5 h-3.5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Tx History Modal</span>
          </button>
        </div>
      </div>
    </div>
  );
}

