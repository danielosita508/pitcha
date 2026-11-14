"use client";

import { useState, useEffect } from "react";
import { usePollar } from "@pollar/react";
import Navbar from "@/components/Navbar";
import IdeaInput from "@/components/IdeaInput";
import XRayResults from "@/components/XRayResults";
import JudgeSimulator from "@/components/JudgeSimulator";
import DemoTimeline from "@/components/DemoTimeline";
import PricingSection from "@/components/PricingSection";
import CinematicBackground from "@/components/CinematicBackground";
import { XRaySkeleton } from "@/components/LoadingSkeletons";
import Toast from "@/components/Toast";
import {
  getStoredData,
  saveXrayResult,
  recordJudgeQuestion,
  saveJudgeResult,
  saveDemoScriptResult,
  setProStatus,
} from "@/lib/storage";

export default function Home() {
  // Pollar Web3 hook on Stellar Testnet
  const {
    wallet,
    isAuthenticated,
    openLoginModal,
    runTx,
    walletBalance,
    refreshWalletBalance,
  } = usePollar();

  // Client state
  const [mounted, setMounted] = useState(false);
  const [idea, setIdea] = useState("");
  const [market, setMarket] = useState("nigeria");
  const [isPro, setIsPro] = useState(false);
  const [stellarTxHash, setStellarTxHash] = useState("");
  const [xrayCount, setXrayCount] = useState(0);
  const [judgeCount, setJudgeCount] = useState(0);
  const [xrayResult, setXrayResult] = useState(null);
  const [savedJudgeData, setSavedJudgeData] = useState(null);
  const [savedDemoScript, setSavedDemoScript] = useState(null);

  // UI state
  const [isLoadingXray, setIsLoadingXray] = useState(false);
  const [isPaying, setIsPaying] = useState(false);
  const [toast, setToast] = useState(null);

  // Load persisted demo data from localStorage on mount
  useEffect(() => {
    setMounted(true);
    const data = getStoredData();
    setIsPro(data.isPro);
    if (data.stellarTxHash) setStellarTxHash(data.stellarTxHash);
    setXrayCount(data.xrayCount);
    setJudgeCount(data.judgeCount);
    if (data.lastIdea) setIdea(data.lastIdea);
    if (data.lastXray) setXrayResult(data.lastXray);
    if (data.lastJudge) setSavedJudgeData(data.lastJudge);
    if (data.lastDemoScript) setSavedDemoScript(data.lastDemoScript);
  }, []);

  function showToast(message, type = "error") {
    setToast({ message, type });
    setTimeout(() => setToast(null), 6000);
  }

  // Real Stellar Testnet payment execution via Pollar runTx (never a URL redirect)
  async function handlePollarPayment(preferAsset = "usdc") {
    if (!isAuthenticated || !wallet) {
      showToast("Please sign in with your Pollar wallet first to complete payment.", "info");
      openLoginModal();
      return;
    }

    setIsPaying(true);
    try {
      if (refreshWalletBalance) {
        try {
          await refreshWalletBalance();
        } catch {}
      }

      const merchantAddress =
        process.env.NEXT_PUBLIC_POLLAR_MERCHANT_ADDRESS || wallet.address;

      const balances = walletBalance?.data?.balances || [];
      const usdcAsset = balances.find((b) => b.code?.toUpperCase() === "USDC");
      const usdcAvailable = parseFloat(usdcAsset?.available || usdcAsset?.balance || "0");

      const USDC_TESTNET_ISSUER =
        usdcAsset?.issuer || "GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5";

      let txAsset;
      let txAmount = "5.0000000";

      if (preferAsset === "xlm" || usdcAvailable < 5) {
        // Fallback: 5 native XLM
        txAsset = { type: "native" };
        showToast("Initiating 5 native XLM testnet transaction...", "info");
      } else {
        // 5 USDC
        txAsset = {
          type: "credit_alphanum4",
          code: "USDC",
          issuer: USDC_TESTNET_ISSUER,
        };
        showToast("Initiating $5 USDC testnet transaction...", "info");
      }

      const outcome = await runTx("payment", {
        destination: merchantAddress,
        amount: txAmount,
        asset: txAsset,
      });

      if (outcome && (outcome.status === "success" || outcome.status === "pending")) {
        const hash = outcome.hash || "";
        setIsPro(true);
        setStellarTxHash(hash);
        setProStatus(true, hash);
        showToast(
          hash
            ? `Stellar payment confirmed! Tx: ${hash.slice(0, 10)}...`
            : "Pro Tier Unlocked on Stellar Testnet!",
          "success"
        );
      } else if (outcome?.status === "error") {
        showToast(outcome.message || outcome.details || "Stellar transaction was rejected or failed.", "error");
      }
    } catch (err) {
      console.error("Payment error:", err);
      showToast(err.message || "Failed to execute payment on Stellar Testnet.", "error");
    } finally {
      setIsPaying(false);
    }
  }

  // Toggle Pro status for instant demo testing
  function handleTogglePro() {
    const nextPro = !isPro;
    setIsPro(nextPro);
    setProStatus(nextPro);
    showToast(
      nextPro
        ? "Pro mode activated (All judges & unlimited evaluations unlocked)"
        : "Free tier mode activated",
      nextPro ? "success" : "info"
    );
  }

  // Execute Idea X-Ray API call
  async function handleRunXray() {
    if (!idea || idea.trim().length < 10) {
      showToast("Idea must be at least 10 characters long.");
      return;
    }

    if (!isPro && xrayCount >= 1) {
      handlePollarPayment("usdc");
      return;
    }

    setIsLoadingXray(true);

    try {
      const response = await fetch("/api/xray", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea: idea.trim(), market }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to analyze idea.");
      }

      setXrayResult(data);
      const nextCount = xrayCount + 1;
      setXrayCount(nextCount);
      saveXrayResult(idea.trim(), data);
      showToast("Idea X-Ray analysis complete!", "success");
    } catch (err) {
      showToast(err.message || "Something went wrong running Idea X-Ray.");
    } finally {
      setIsLoadingXray(false);
    }
  }

  function handleRecordQuestion() {
    const nextCount = judgeCount + 1;
    setJudgeCount(nextCount);
    recordJudgeQuestion();
  }

  function handleSaveJudgeData(judgeData) {
    setSavedJudgeData(judgeData);
    saveJudgeResult(judgeData);
  }

  function handleSaveDemoScript(demoData) {
    setSavedDemoScript(demoData);
    saveDemoScriptResult(demoData);
  }

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#030712] text-white flex items-center justify-center font-mono text-xs">
        Loading Pitcha on Stellar Testnet...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950 relative overflow-hidden">
      {/* Cinematic Aurora Background */}
      <CinematicBackground />

      {/* Toast notifications */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Top Navigation */}
      <Navbar
        isPro={isPro}
        onUpgradeClick={() => handlePollarPayment("usdc")}
        onTogglePro={handleTogglePro}
        stellarTxHash={stellarTxHash}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col gap-12 sm:gap-16 relative z-10">
        {/* On-Chain Verification Banner if Stellar Tx exists */}
        {stellarTxHash && (
          <div className="w-full glass-panel border border-emerald-500/40 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-glow-emerald">
            <div className="flex items-center gap-2.5 text-xs text-emerald-300">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>
                <strong>Verified Stellar Testnet Tx:</strong>{" "}
                <span className="font-mono">{stellarTxHash.slice(0, 16)}...{stellarTxHash.slice(-12)}</span>
              </span>
            </div>
            <a
              href={`https://stellar.expert/explorer/testnet/tx/${stellarTxHash}`}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-outfit font-bold text-cyan-400 hover:text-cyan-300 underline flex items-center gap-1"
            >
              <span>View on Stellar Expert Explorer</span>
              <span>↗</span>
            </a>
          </div>
        )}

        {/* Hero Header */}
        <section className="text-center max-w-3xl mx-auto flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-outfit font-bold bg-slate-900/90 border border-white/10 text-emerald-400 shadow-glow-emerald">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span>Built for African Startup Founders & Hackathon Competitors</span>
          </div>

          <h1 className="font-outfit text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
            Your <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-indigo-300 bg-clip-text text-transparent">AI Co-founder</span>,{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-200 bg-clip-text text-transparent">AI Judge</span> &{" "}
            <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-200 bg-clip-text text-transparent">AI Salesman</span> in One.
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed font-sans">
            Stop pitching unvalidated buzzwords. Tear your startup idea apart with honest African market scrutiny, face 3 ruthless AI judges, and craft a 60-second winning stage pitch.
          </p>
        </section>

        {/* 1. Idea Input Section */}
        <IdeaInput
          idea={idea}
          setIdea={setIdea}
          onSubmit={handleRunXray}
          isLoading={isLoadingXray}
          isPro={isPro}
          xrayCount={xrayCount}
          onUpgradeClick={() => handlePollarPayment("usdc")}
          selectedMarket={market}
          onSelectMarket={setMarket}
        />

        {/* Loading Skeletons */}
        {isLoadingXray && <XRaySkeleton />}

        {/* 2. Idea X-Ray Results */}
        {!isLoadingXray && xrayResult && (
          <XRayResults
            data={xrayResult}
            idea={idea}
            isPro={isPro}
            onUpgradeClick={() => handlePollarPayment("usdc")}
            demoScriptData={savedDemoScript}
          />
        )}

        {/* 3. AI Judge Simulator Arena */}
        <JudgeSimulator
          idea={idea}
          isPro={isPro}
          judgeCount={judgeCount}
          onRecordQuestion={handleRecordQuestion}
          onUpgradeClick={() => handlePollarPayment("usdc")}
          savedJudgeData={savedJudgeData}
          onSaveJudgeData={handleSaveJudgeData}
          market={market}
        />

        {/* 4. Second-by-Second Stage Demo Timeline (Pro Only) */}
        <DemoTimeline
          idea={idea}
          isPro={isPro}
          onUpgradeClick={() => handlePollarPayment("usdc")}
          savedDemoScript={savedDemoScript}
          onSaveDemoScript={handleSaveDemoScript}
          market={market}
        />

        {/* 5. Pricing Cards with Pollar Stellar Testnet */}
        <PricingSection
          isPro={isPro}
          onUpgradeClick={() => handlePollarPayment("usdc")}
          onPayFallbackXlm={() => handlePollarPayment("xlm")}
          stellarTxHash={stellarTxHash}
          isPaying={isPaying}
        />
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-white/[0.08] bg-[#030712]/60 py-8 px-4 text-center text-xs text-slate-500 relative z-10">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Pitcha. Engineered for African tech builders on Stellar Testnet.</p>
          <div className="flex items-center gap-4 text-slate-400">
            <span>Powered by Google Gemini 2.5 Flash & Pollar</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
