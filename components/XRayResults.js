"use client";

import { useState } from "react";
import ProblemScoreGauge from "./ProblemScoreGauge";
import DeckPresenter from "./DeckPresenter";
import TeleprompterModal from "./TeleprompterModal";
import { generateDeckPDF } from "@/lib/deckPdf";

// Displays the complete Idea X-Ray analysis with cinema-grade cards and stage tools
export default function XRayResults({
  data,
  idea = "",
  isPro = false,
  onUpgradeClick,
  demoScriptData = null,
}) {
  const [copied, setCopied] = useState(false);
  const [activeSlide, setActiveSlide] = useState(null);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [isPresenting, setIsPresenting] = useState(false);
  const [isPrompterOpen, setIsPrompterOpen] = useState(false);

  if (!data) return null;

  const {
    problemScore = 0,
    marketSize = "",
    competitors = [],
    weakness = "",
    suggestion = "",
    pitchScript = "",
    slideOutline = [],
  } = data;

  function handleCopyScript() {
    if (!pitchScript) return;
    navigator.clipboard.writeText(pitchScript);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleDownloadDeck() {
    if (!isPro) {
      if (onUpgradeClick) onUpgradeClick();
      return;
    }

    try {
      setDownloadingPdf(true);
      generateDeckPDF({
        idea: idea || "Startup Pitch",
        xrayData: data,
        demoScriptData,
      });
    } catch (e) {
      alert("Failed to generate PDF: " + e.message);
    } finally {
      setDownloadingPdf(false);
    }
  }

  return (
    <section className="w-full flex flex-col gap-8 animate-fadeIn">
      {/* Section Header with glowing subtitle */}
      <div className="flex flex-col gap-1.5 border-b border-white/[0.08] pb-5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </div>
          <h2 className="font-outfit text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Idea X-Ray Breakdown
          </h2>
          <span className="text-xs font-outfit font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full shadow-glow-emerald">
            Live Diagnostics
          </span>
        </div>
        <p className="text-xs sm:text-sm text-slate-400">
          Unfiltered viability assessment, local competitor gap analysis, and 10-slide investor outline.
        </p>
      </div>

      {/* 1. Problem Score Gauge */}
      <ProblemScoreGauge score={problemScore} />

      {/* 2. Market Size & African Context */}
      <div className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7 shadow-xl relative overflow-hidden">
        <div className="flex items-center gap-2.5 mb-3">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
          </div>
          <h3 className="font-outfit text-lg font-bold text-white tracking-tight">
            Market Size & African Local Context
          </h3>
        </div>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
          {marketSize || "Market context analysis unavailable."}
        </p>
      </div>

      {/* 3. Brutal Flaw vs Concrete Pivot (Cinematic Split Screen) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Fatal Flaw / Weakness */}
        <div className="relative rounded-3xl p-6 sm:p-7 bg-gradient-to-b from-rose-950/40 to-slate-950/80 border border-rose-500/40 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-rose-400 mb-3 font-outfit font-bold text-xs uppercase tracking-wider">
              <svg className="w-4 h-4 text-rose-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
              <span>Fatal Blindspot / Flaw</span>
            </div>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-sans">
              {weakness || "No fatal flaw identified."}
            </p>
          </div>
          <div className="mt-6 pt-3 border-t border-rose-500/20 text-xs text-rose-300/80 font-medium">
            Address this proactively before the judges exploit it on stage.
          </div>
        </div>

        {/* Concrete Pivot / Suggestion */}
        <div className="relative rounded-3xl p-6 sm:p-7 bg-gradient-to-b from-emerald-950/40 to-slate-950/80 border border-emerald-500/40 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-emerald-400 mb-3 font-outfit font-bold text-xs uppercase tracking-wider">
              <svg className="w-4 h-4 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
              <span>10x Unfair Advantage Pivot</span>
            </div>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-sans">
              {suggestion || "No pivot suggestion provided."}
            </p>
          </div>
          <div className="mt-6 pt-3 border-t border-emerald-500/20 text-xs text-emerald-300/80 font-medium">
            Turn local friction into your unfair competitive moat.
          </div>
        </div>
      </div>

      {/* 4. Competitor Landscape */}
      {competitors && competitors.length > 0 && (
        <div className="glass-panel rounded-3xl p-6 sm:p-7 shadow-xl">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
            </div>
            <h3 className="font-outfit text-lg font-bold text-white tracking-tight">
              Competitor Landscape & Market Vulnerabilities
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {competitors.map((comp, idx) => (
              <div
                key={idx}
                className="bg-slate-900/70 border border-white/[0.08] rounded-2xl p-4 sm:p-5 flex flex-col gap-2 hover:border-amber-500/40 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-outfit font-bold text-white text-sm sm:text-base">
                    {comp.name || `Competitor ${idx + 1}`}
                  </span>
                  <span className="text-[10px] font-outfit uppercase font-extrabold text-amber-300 bg-amber-500/15 border border-amber-500/30 px-2.5 py-0.5 rounded-full">
                    The Gap
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                  {comp.gap || "Missing specific gap analysis."}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. 60-Second Pitch Script (Soundstage Teleprompter Card) */}
      <div className="relative rounded-3xl p-6 sm:p-8 bg-gradient-to-b from-indigo-950/30 via-slate-950/70 to-slate-950 border border-indigo-500/40 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5 pb-4 border-b border-white/[0.08]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400 shadow-glow-indigo">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" y1="19" x2="12" y2="22" />
              </svg>
            </div>
            <div>
              <h3 className="font-outfit text-lg font-bold text-white">
                60-Second Stage Pitch Script
              </h3>
              <p className="text-xs text-slate-400">
                Spoken-word cadence with an African market hook.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="text-xs font-mono bg-slate-900 text-slate-300 px-3 py-1.5 rounded-xl border border-white/[0.08]">
              ⏱️ ~60s | {pitchScript.split(" ").length} words
            </span>

            {/* Launch Teleprompter Studio */}
            <button
              type="button"
              onClick={() => setIsPrompterOpen(true)}
              className="text-xs font-outfit font-extrabold bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white shadow-glow-indigo px-4 py-2 rounded-xl transition-all duration-200 hover:scale-[1.03] active:scale-95 flex items-center gap-2"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
              <span>Launch Studio</span>
            </button>

            <button
              onClick={handleCopyScript}
              className="text-xs font-outfit font-bold bg-slate-900 hover:bg-slate-800 text-white px-3.5 py-2 rounded-xl border border-white/10 transition active:scale-95 flex items-center gap-1.5"
            >
              <span>{copied ? "✓ Copied!" : "📋 Copy"}</span>
            </button>
          </div>
        </div>

        {/* Script text block */}
        <div className="bg-[#030712]/90 border border-white/[0.08] rounded-2xl p-5 sm:p-6 font-sans text-sm sm:text-base text-slate-100 leading-relaxed italic whitespace-pre-line shadow-inner">
          &ldquo;{pitchScript}&rdquo;
        </div>
      </div>

      {/* 6. 10-Slide Deck Outline */}
      {slideOutline && slideOutline.length > 0 && (
        <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-white/[0.08]">
            <div>
              <h3 className="font-outfit text-lg sm:text-xl font-bold text-white flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                  </svg>
                </div>
                <span>10-Slide Investor Deck Blueprint</span>
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                The battle-tested 10-slide sequence designed for winning hackathon presentations.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="text-xs font-mono font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 px-3 py-1.5 rounded-full">
                {slideOutline.length} Slides
              </span>

              {/* Present Deck Live Button */}
              <button
                type="button"
                onClick={() => setIsPresenting(true)}
                className="text-xs font-outfit font-bold px-3.5 py-2 rounded-xl bg-indigo-500/20 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-500/40 transition-all flex items-center gap-1.5 shadow-sm active:scale-95"
              >
                <span>🖥️</span>
                <span>Present Deck</span>
              </button>

              {/* Download Deck PDF Button (Pro Only) */}
              <button
                onClick={handleDownloadDeck}
                disabled={downloadingPdf}
                className={`text-xs font-outfit font-extrabold px-4 py-2 rounded-xl transition-all flex items-center gap-2 active:scale-95 ${
                  isPro
                    ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-glow-emerald hover:brightness-110"
                    : "bg-slate-900 hover:bg-slate-800 text-slate-300 border border-white/10"
                }`}
              >
                {downloadingPdf ? (
                  <>
                    <svg className="animate-spin h-3.5 w-3.5 text-white" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    <span>Generating PDF...</span>
                  </>
                ) : (
                  <>
                    <span>{isPro ? "📥 Download PDF" : "🔒 Download PDF (Pro)"}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Sequential 10-Slide Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {slideOutline.map((slide, index) => {
              const slideNumber = index + 1;
              const isExpanded = activeSlide === index;

              return (
                <div
                  key={index}
                  onClick={() => setActiveSlide(isExpanded ? null : index)}
                  className={`cursor-pointer rounded-2xl p-4 sm:p-5 border transition-all duration-200 ${
                    isExpanded
                      ? "bg-slate-900/90 border-emerald-500/50 shadow-xl"
                      : "bg-slate-900/50 hover:bg-slate-900/80 border-white/[0.06]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-lg bg-[#030712] font-mono font-bold text-xs text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
                        {slideNumber}
                      </span>
                      <h4 className="font-outfit font-bold text-white text-sm sm:text-base">
                        {slide.title || `Slide ${slideNumber}`}
                      </h4>
                    </div>
                    <span className="text-xs text-slate-400 font-mono">
                      {isExpanded ? "▲" : "▼"}
                    </span>
                  </div>

                  <ul className="space-y-2 mt-3 pl-2 border-l border-slate-700/60">
                    {slide.bullets && slide.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="text-xs text-slate-300 leading-relaxed flex items-start gap-2">
                        <span className="text-emerald-400 text-[10px] mt-0.5">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Full-Screen Presentation Mode */}
      {isPresenting && (
        <DeckPresenter
          slides={slideOutline}
          idea={idea || "Startup Pitch"}
          marketSize={marketSize}
          pitchScript={pitchScript}
          onClose={() => setIsPresenting(false)}
        />
      )}

      {/* Teleprompter Modal */}
      {isPrompterOpen && (
        <TeleprompterModal
          script={pitchScript}
          idea={idea || "Startup Pitch"}
          onClose={() => setIsPrompterOpen(false)}
        />
      )}
    </section>
  );
}
