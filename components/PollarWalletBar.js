"use client";

import { usePollar } from "@pollar/react";
import { useState } from "react";

/**
 * PollarWalletBar: Displays connected Stellar wallet address, sponsored fees badge,
 * and Pollar wallet login / transaction history triggers.
 */
export default function PollarWalletBar() {
  const {
    wallet,
    isAuthenticated,
    openLoginModal,
    openTxHistoryModal,
    login,
    logout,
  } = usePollar();

  const [copied, setCopied] = useState(false);

  const address = wallet?.address || "";
  const shortenedAddress = address
    ? `${address.slice(0, 4)}...${address.slice(-4)}`
    : "";

  const handleSignIn = () => {
    if (typeof openLoginModal === "function") {
      openLoginModal();
    } else if (typeof login === "function") {
      login({ provider: "google" });
    }
  };

  const handleCopy = async () => {
    if (!address) return;
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy address:", err);
    }
  };

  return (
    <div className="w-full bg-[#080d1a]/95 backdrop-blur-md border-b border-indigo-500/20 px-4 py-2 text-xs text-slate-300">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
        {/* Network & Sponsored Fees Badge */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-300">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-semibold text-white">Stellar Testnet</span>
          </div>

          <span className="inline-flex items-center gap-1 rounded-full bg-indigo-950/80 border border-indigo-500/40 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-300 shadow-sm">
            <svg className="w-3 h-3 text-indigo-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
            </svg>
            Sponsored Fees Active
          </span>
        </div>

        {/* User Stellar Account / Pollar Login Flow */}
        <div className="flex items-center gap-2 sm:gap-3">
          {isAuthenticated && address ? (
            <>
              {/* Shortened Stellar G... address */}
              <button
                type="button"
                onClick={handleCopy}
                title="Click to copy full Stellar address"
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 px-2.5 py-1 font-mono text-[11px] text-emerald-400 font-semibold transition cursor-pointer"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>{shortenedAddress}</span>
                {copied ? (
                  <span className="text-[10px] text-emerald-300 ml-1">Copied!</span>
                ) : (
                  <svg className="w-3 h-3 text-slate-400 ml-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                )}
              </button>

              {/* Transaction History Button */}
              <button
                type="button"
                onClick={() => openTxHistoryModal && openTxHistoryModal()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 px-2.5 py-1 text-[11px] text-slate-200 font-medium transition cursor-pointer"
              >
                <svg className="w-3 h-3 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Tx History
              </button>

              {typeof logout === "function" && (
                <button
                  type="button"
                  onClick={logout}
                  className="text-slate-400 hover:text-rose-400 text-[11px] px-1 py-0.5 transition cursor-pointer"
                  title="Sign out of Pollar wallet"
                >
                  Sign Out
                </button>
              )}
            </>
          ) : (
            /* Logged out state */
            <button
              type="button"
              onClick={handleSignIn}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-semibold px-3 py-1 text-[11px] shadow-sm transition active:scale-95 cursor-pointer"
            >
              <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Sign In & Create Stellar Wallet
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

