"use client";

import { useState } from "react";
import ProblemScoreGauge from "./ProblemScoreGauge";
import DeckPresenter from "./DeckPresenter";
import TeleprompterModal from "./TeleprompterModal";
import { generateDeckPDF } from "@/lib/deckPdf";

// Displays the complete Idea X-Ray analysis with clean light-theme cards and stage tools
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
      {/* Section Header */}
      <div className="flex flex-col gap-1.5 border-b border-slate-200 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-300 flex items-center justify-center text-emerald-700">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </div>
          <h2 className="font-outfit text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Idea X-Ray Breakdown
          </h2>
          <span className="text-xs font-outfit font-bold bg-emerald-50 text-emerald-800 border border-emerald-300 px-3 py-1 rounded-full shadow-xs">
            Live Diagnostics
          </span>
        </div>
        <p className="text-xs sm:text-sm text-slate-600">
          Unfiltered viability assessment, local competitor gap analysis, and 10-slide investor outline.
        </p>
      </div>

      {/* 1. Problem Score Gauge */}
      <ProblemScoreGauge score={problemScore} />

      {/* 2. Market Size & African Context */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-sm border border-slate-200 relative overflow-hidden">
        <div className="flex items-center gap-2.5 mb-3">
          <div className="w-8 h-8 rounded-xl bg-cyan-50 border border-cyan-200 flex items-center justify-center text-cyan-700">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
          </div>
          <h3 className="font-outfit text-lg font-bold text-slate-900 tracking-tight">
            Market Size & African Local Context
          </h3>
        </div>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
          {marketSize}
        </p>
      </div>

      {/* 3. Competitor Analysis & Market Gaps */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-700">
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="12 2 2 7 12 12 22 7 12 2" />
              <polyline points="2 17 12 22 22 17" />
              <polyline points="2 12 12 17 22 12" />
            </svg>
          </div>
          <h3 className="font-outfit text-base sm:text-lg font-bold text-slate-900">
            Competitor Analysis & Where They Fail
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {competitors && competitors.length > 0 ? (
            competitors.map((comp, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col gap-2 hover:border-slate-300 transition"
              >
                <div className="flex items-center justify-between">
                  <span className="font-outfit text-sm font-extrabold text-slate-900">
                    {comp.name || `Competitor ${idx + 1}`}
                  </span>
                  <span className="text-[10px] font-mono uppercase bg-rose-50 text-rose-700 border border-rose-200 px-2 py-0.5 rounded-full font-bold">
                    Market Gap
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                  {comp.gap}
                </p>
              </div>
            ))
          ) : (
            <div className="col-span-2 text-xs text-slate-500 italic p-4 bg-white rounded-2xl border border-slate-200">
              No direct competitors indexed.
            </div>
          )}
        </div>
      </div>

      {/* 4. Fatal Weakness vs Strategic Suggestion (Side-by-Side) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Fatal Weakness Alert Card */}
        <div className="rounded-3xl p-6 sm:p-7 bg-rose-50/70 border-2 border-rose-200 shadow-sm flex flex-col gap-3 relative overflow-hidden">
          <div className="flex items-center gap-2 text-rose-800">
            <div className="w-8 h-8 rounded-xl bg-rose-100 flex items-center justify-center font-bold text-sm">
              ⚠️
            </div>
            <h3 className="font-outfit text-base sm:text-lg font-black tracking-tight">
              Fatal Flaw & Execution Risk
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-rose-900 leading-relaxed font-sans">
            {weakness}
          </p>
        </div>

        {/* Concrete Pivot Suggestion Card */}
        <div className="rounded-3xl p-6 sm:p-7 bg-emerald-50/70 border-2 border-emerald-200 shadow-sm flex flex-col gap-3 relative overflow-hidden">
          <div className="flex items-center gap-2 text-emerald-800">
            <div className="w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center font-bold text-sm">
              💡
            </div>
            <h3 className="font-outfit text-base sm:text-lg font-black tracking-tight">
              10x Strategic Market Pivot
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-emerald-900 leading-relaxed font-sans">
            {suggestion}
          </p>
        </div>
      </div>

      {/* 5. 60-Second Pitch Script Teleprompter Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-sm border border-slate-200 relative overflow-hidden flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <span className="font-outfit text-base sm:text-lg font-bold text-slate-900">
              🎙️ 60-Second Spoken Pitch Script
            </span>
            <span className="text-[11px] font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full border border-slate-200">
              ~60 sec read
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPrompterOpen(true)}
              className="text-xs font-outfit font-bold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 px-3 py-1.5 rounded-xl transition flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <span>⏱️ Full Teleprompter Mode</span>
            </button>

            <button
              onClick={handleCopyScript}
              className="text-xs font-outfit font-semibold bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 px-3 py-1.5 rounded-xl transition flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              {copied ? (
                <>
                  <span className="text-emerald-600 font-bold">✓ Copied</span>
                </>
              ) : (
                <>
                  <svg className="w-3.5 h-3.5 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                  <span>Copy Script</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 font-sans text-sm sm:text-base text-slate-800 leading-relaxed italic">
          &ldquo;{pitchScript}&rdquo;
        </div>
      </div>

      {/* 6. 10-Slide Investor Deck Outline Grid */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-outfit text-lg font-bold text-slate-900 flex items-center gap-2">
              <span>📊 10-Slide Investor Deck Blueprint</span>
              <span className="text-xs font-mono font-normal text-slate-500">
                (Click any card to expand)
              </span>
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Structured sequence designed for investor hackathons and angel demo days.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPresenting(true)}
              className="text-xs font-outfit font-bold bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 px-3 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <span>🖥️ Stage Mode</span>
            </button>

            <button
              onClick={handleDownloadDeck}
              disabled={downloadingPdf}
              className={`text-xs font-outfit font-bold px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer ${
                isPro
                  ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-sm hover:from-emerald-500 hover:to-teal-500"
                  : "bg-slate-100 text-slate-700 border border-slate-300 hover:bg-slate-200"
              }`}
            >
              {downloadingPdf ? (
                <>
                  <svg className="animate-spin h-3.5 w-3.5" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  <span>Generating PDF...</span>
                </>
              ) : (
                <span>{isPro ? "📥 Download PDF Deck" : "🔒 Download PDF Deck (Pro)"}</span>
              )}
            </button>
          </div>
        </div>

        {/* 10 Slides Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {slideOutline && slideOutline.length > 0 ? (
            slideOutline.map((slide, idx) => {
              const isExpanded = activeSlide === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setActiveSlide(isExpanded ? null : idx)}
                  className={`rounded-2xl p-4 transition-all duration-200 cursor-pointer flex flex-col justify-between border ${
                    isExpanded
                      ? "bg-indigo-50/80 border-indigo-400 shadow-sm"
                      : "bg-white border-slate-200 hover:border-slate-300 shadow-xs"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-[10px] font-bold text-slate-400">
                        SLIDE {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {isExpanded ? "▲" : "▼"}
                      </span>
                    </div>

                    <h4 className="font-outfit text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                      {slide.title}
                    </h4>

                    {/* Bullet points */}
                    <ul className={`mt-2 space-y-1.5 text-xs text-slate-600 ${isExpanded ? "block" : "hidden sm:block"}`}>
                      {slide.bullets && slide.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-1.5">
                          <span className="text-emerald-600 font-bold shrink-0">•</span>
                          <span className="line-clamp-2">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-5 text-xs text-slate-500 italic p-4 bg-white rounded-2xl border border-slate-200">
              No slide outline available.
            </div>
          )}
        </div>
      </div>

      {/* Fullscreen Stage Presentation Mode */}
      {isPresenting && (
        <DeckPresenter
          slides={slideOutline}
          idea={idea}
          onClose={() => setIsPresenting(false)}
        />
      )}

      {/* 60-Second Auto-Scrolling Teleprompter Studio */}
      {isPrompterOpen && (
        <TeleprompterModal
          script={pitchScript}
          idea={idea}
          onClose={() => setIsPrompterOpen(false)}
        />
      )}
    </section>
  );
}
