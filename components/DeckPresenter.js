"use client";

import { useState, useEffect } from "react";
import {
  IconPresentation,
  IconPlay,
  IconPause,
  IconLightbulb,
  IconClose,
  IconCheck,
  IconArrowLeft,
  IconArrowRight,
} from "./Icons";

/**
 * DeckPresenter: Full-screen interactive slide presenter with varied strategic layouts.
 */
export default function DeckPresenter({
  slides = [],
  idea = "Business Growth Plan",
  xrayData = null,
  onClose,
}) {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [showNotes, setShowNotes] = useState(true);
  const [autoPlay, setAutoPlay] = useState(false);

  const totalSlides = slides.length || 1;
  const currentSlide = slides[currentSlideIndex] || {
    title: "Business Overview",
    bullets: ["Customer problem", "Your solution", "How you grow"],
  };

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "ArrowRight" || e.key === "Space") {
        e.preventDefault();
        setCurrentSlideIndex((prev) => (prev < totalSlides - 1 ? prev + 1 : prev));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setCurrentSlideIndex((prev) => (prev > 0 ? prev - 1 : prev));
      } else if (e.key === "Escape") {
        if (onClose) onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [totalSlides, onClose]);

  useEffect(() => {
    if (!autoPlay) return;
    const interval = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev < totalSlides - 1 ? prev + 1 : 0));
    }, 12000);
    return () => clearInterval(interval);
  }, [autoPlay, totalSlides]);

  function handlePrev() {
    setCurrentSlideIndex((prev) => (prev > 0 ? prev - 1 : prev));
  }

  function handleNext() {
    setCurrentSlideIndex((prev) => (prev < totalSlides - 1 ? prev + 1 : prev));
  }

  const lowerTitle = (currentSlide.title || "").toLowerCase();
  const bullets = Array.isArray(currentSlide.bullets) ? currentSlide.bullets : [];
  const isCompetitionSlide =
    lowerTitle.includes("compet") &&
    Array.isArray(xrayData?.competitors) &&
    xrayData.competitors.length > 0;
  const isRevenueSlide =
    (lowerTitle.includes("revenue") || lowerTitle.includes("business model")) &&
    Boolean(xrayData?.financialModel);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8 select-none text-white animate-fadeIn">
      {/* Top Controls Bar */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4 max-w-6xl w-full mx-auto">
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-emerald-400 shrink-0">
            <IconPresentation className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-bold tracking-tight text-white truncate">
              {idea}
            </h2>
            <p className="text-[11px] text-slate-400">Pitcha Slide Presenter</p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setAutoPlay(!autoPlay)}
            className={`text-xs px-3 py-1.5 rounded-lg border font-semibold transition flex items-center gap-1.5 cursor-pointer ${
              autoPlay
                ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
                : "bg-slate-900 text-slate-300 border-slate-700 hover:text-white"
            }`}
          >
            {autoPlay ? <IconPause className="w-3.5 h-3.5" /> : <IconPlay className="w-3.5 h-3.5" />}
            <span>{autoPlay ? "Auto-Playing (12s)" : "Auto-Play"}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowNotes(!showNotes)}
            className={`text-xs px-3 py-1.5 rounded-lg border font-semibold transition flex items-center gap-1.5 cursor-pointer ${
              showNotes
                ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                : "bg-slate-900 text-slate-300 border-slate-700 hover:text-white"
            }`}
          >
            <IconLightbulb className="w-3.5 h-3.5" />
            <span>{showNotes ? "Hide Notes" : "Show Notes"}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Exit Presenter"
            className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-700 hover:bg-slate-800 flex items-center justify-center text-slate-300 hover:text-white cursor-pointer"
            title="Exit Presenter (Esc)"
          >
            <IconClose className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Crisp Editorial Slide Canvas */}
      <div className="flex-1 max-w-5xl w-full mx-auto flex flex-col justify-center my-auto py-4">
        <div className="bg-slate-50 text-slate-900 border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[420px]">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-slate-900" />

          {/* Slide Header */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-mono font-bold tracking-wider px-2.5 py-1 rounded bg-emerald-50 border border-emerald-200 text-emerald-800">
                SLIDE {String(currentSlideIndex + 1).padStart(2, "0")} / {String(totalSlides).padStart(2, "0")}
              </span>
              <span className="text-xs text-slate-500 font-mono">
                {Math.round(((currentSlideIndex + 1) / totalSlides) * 100)}%
              </span>
            </div>

            <h1 className="font-outfit text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-6">
              {currentSlide.title}
            </h1>
          </div>

          {/* Dynamic Layout Based on Slide Type */}
          <div className="my-auto py-2">
            {isCompetitionSlide ? (
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {xrayData.competitors.slice(0, 2).map((c, cIdx) => (
                    <div
                      key={cIdx}
                      className="bg-white border border-slate-200 rounded-xl p-5 border-t-4 border-t-emerald-600"
                    >
                      <span className="text-[10px] font-mono font-bold uppercase text-emerald-700 block mb-1">
                        Gap to Win
                      </span>
                      <h3 className="font-outfit font-bold text-slate-900 text-base mb-1.5">
                        {c.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {c.gap}
                      </p>
                    </div>
                  ))}
                </div>
                {bullets.length > 0 && (
                  <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap gap-4 text-xs sm:text-sm text-slate-700">
                    {bullets.map((b, i) => (
                      <span key={i} className="flex items-center gap-1.5">
                        <IconCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{b}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ) : isRevenueSlide ? (
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-white border border-slate-200 rounded-xl p-3.5">
                    <span className="text-[10px] font-mono text-slate-500 block">COST / CUST</span>
                    <span className="text-xl font-extrabold font-mono text-slate-900">
                      ${xrayData.financialModel.unitEconomics?.estimatedCacUsd || 15}
                    </span>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-xl p-3.5">
                    <span className="text-[10px] font-mono text-slate-500 block">VALUE / CUST</span>
                    <span className="text-xl font-extrabold font-mono text-emerald-700">
                      ${xrayData.financialModel.unitEconomics?.estimatedLtvUsd || 95}
                    </span>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-xl p-3.5">
                    <span className="text-[10px] font-mono text-slate-500 block">MARGIN</span>
                    <span className="text-xl font-extrabold font-mono text-slate-900">
                      {xrayData.financialModel.unitEconomics?.grossMarginPct || 75}%
                    </span>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-xl p-3.5">
                    <span className="text-[10px] font-mono text-slate-500 block">BREAK-EVEN</span>
                    <span className="text-xl font-extrabold font-mono text-slate-900">
                      {xrayData.financialModel.unitEconomics?.breakEvenUsers || 350}
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {(xrayData.financialModel.tiers || []).slice(0, 3).map((t, tIdx) => (
                    <div
                      key={tIdx}
                      className={`bg-white rounded-xl p-4 border ${tIdx === 1 ? "border-slate-900" : "border-slate-200"}`}
                    >
                      <div className="font-outfit font-bold text-slate-900 text-sm">
                        {t.name} · ${t.priceUsd}/{t.billingCycle || "mo"}
                      </div>
                      <ul className="mt-2 space-y-1 text-xs text-slate-600">
                        {(t.features || []).slice(0, 3).map((f, fIdx) => (
                          <li key={fIdx}>• {f}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div
                className={`grid grid-cols-1 ${
                  bullets.length >= 3 ? "md:grid-cols-3" : bullets.length === 2 ? "md:grid-cols-2" : ""
                } gap-4`}
              >
                {bullets.map((bullet, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-slate-200 rounded-xl p-5 border-t-4 border-t-slate-900 flex flex-col gap-2"
                  >
                    <span className="text-[10px] font-mono font-bold text-slate-400">
                      KEY POINT 0{idx + 1}
                    </span>
                    <p className="text-sm sm:text-base text-slate-800 font-medium leading-relaxed">
                      {bullet}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Slide Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-200 text-xs text-slate-500 mt-4">
            <span>Pitcha · Business Growth Plan</span>
            <span className="font-mono">Use ← and → keyboard arrows</span>
          </div>
        </div>

        {/* Speaker Tip */}
        {showNotes && (
          <div className="mt-4 p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col gap-1 text-xs sm:text-sm">
            <div className="flex items-center gap-2 text-emerald-400 font-bold uppercase tracking-wider text-[11px]">
              <IconLightbulb className="w-3.5 h-3.5" />
              <span>Presenter Tip</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Explain slide {currentSlideIndex + 1} in plain language. Focus on who your customer is, the real problem you solve, and how the business grows steadily.
            </p>
          </div>
        )}
      </div>

      {/* Bottom Controls */}
      <div className="max-w-5xl w-full mx-auto flex items-center justify-between border-t border-slate-800 pt-4">
        <button
          type="button"
          onClick={handlePrev}
          disabled={currentSlideIndex === 0}
          className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm border transition flex items-center gap-2 cursor-pointer ${
            currentSlideIndex === 0
              ? "bg-slate-900/50 text-slate-600 border-slate-800 cursor-not-allowed"
              : "bg-slate-800 hover:bg-slate-700 text-white border-slate-700"
          }`}
        >
          <IconArrowLeft className="w-4 h-4" />
          <span>Previous Slide</span>
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {slides.map((_, idx) => (
            <button
              type="button"
              key={idx}
              onClick={() => setCurrentSlideIndex(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === currentSlideIndex
                  ? "w-8 bg-emerald-500"
                  : "w-2 bg-slate-700 hover:bg-slate-500"
              }`}
              title={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handleNext}
          disabled={currentSlideIndex === totalSlides - 1}
          className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm border transition flex items-center gap-2 cursor-pointer ${
            currentSlideIndex === totalSlides - 1
              ? "bg-slate-900/50 text-slate-600 border-slate-800 cursor-not-allowed"
              : "bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-500"
          }`}
        >
          <span>Next Slide</span>
          <IconArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
