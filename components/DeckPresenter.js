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
 * DeckPresenter: An in-browser, full-screen interactive slide presentation engine.
 * Allows founders to present their pitch deck on stage directly from Pitcha.
 */
export default function DeckPresenter({
  slides = [],
  idea = "Startup Pitch",
  marketSize = "",
  pitchScript = "",
  onClose,
}) {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [showNotes, setShowNotes] = useState(true);
  const [autoPlay, setAutoPlay] = useState(false);

  const totalSlides = slides.length || 1;
  const currentSlide = slides[currentSlideIndex] || {
    title: "Startup Pitch",
    bullets: ["Problem statement", "Solution demo", "Market size"],
  };

  // Keyboard navigation: ArrowLeft, ArrowRight, Escape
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

  // Auto-play timer (advances every 15 seconds if active)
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

  // Slide type badges & color hints
  const slideColors = [
    "from-indigo-500/20 to-purple-500/20 border-indigo-500/40 text-indigo-400",
    "from-emerald-500/20 to-teal-500/20 border-emerald-500/40 text-emerald-400",
    "from-amber-500/20 to-yellow-500/20 border-amber-500/40 text-amber-400",
    "from-cyan-500/20 to-blue-500/20 border-cyan-500/40 text-cyan-400",
  ];
  const accentClass = slideColors[currentSlideIndex % slideColors.length];

  return (
    <div className="fixed inset-0 z-50 bg-[#080C14]/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-8 select-none text-white animate-fadeIn">
      {/* Top Bar Navigation & Controls */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-emerald-400">
            <IconPresentation className="w-4 h-4" />
          </span>
          <div>
            <h2 className="text-sm sm:text-base font-extrabold tracking-tight text-white line-clamp-1">
              {idea}
            </h2>
            <p className="text-[11px] text-slate-400">
              Pitcha Slide Presenter
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setAutoPlay(!autoPlay)}
            className={`text-xs px-3 py-1.5 rounded-lg border font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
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
            className={`text-xs px-3 py-1.5 rounded-lg border font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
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

      {/* Main Slide Stage Area */}
      <div className="flex-1 max-w-5xl w-full mx-auto flex flex-col justify-center my-auto py-6">
        <div className="bg-gradient-to-br from-pitcha-surface to-pitcha-elevated border border-pitcha-border rounded-3xl p-8 sm:p-14 shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[420px]">
          {/* Top Radiant Accent Stripe */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-pitcha-emerald via-pitcha-indigo to-pitcha-gold"></div>

          {/* Slide Header */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className={`text-xs font-mono font-bold tracking-wider px-3 py-1 rounded-full border bg-gradient-to-r ${accentClass}`}>
                SLIDE {String(currentSlideIndex + 1).padStart(2, "0")} / {String(totalSlides).padStart(2, "0")}
              </span>
              <span className="text-xs text-slate-500 font-mono">
                {Math.round(((currentSlideIndex + 1) / totalSlides) * 100)}% Completed
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-6">
              {currentSlide.title}
            </h1>
          </div>

          {/* Slide Body Bullets */}
          <div className="my-auto py-4">
            <div className="grid grid-cols-1 gap-4">
              {currentSlide.bullets &&
                currentSlide.bullets.map((bullet, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-4 p-4 rounded-2xl bg-[#080C14]/60 border border-slate-800/80 hover:border-slate-700 transition-all"
                  >
                    <span className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <IconCheck className="w-4 h-4" />
                    </span>
                    <p className="text-base sm:text-xl text-slate-200 font-medium leading-relaxed">
                      {bullet}
                    </p>
                  </div>
                ))}
            </div>
          </div>

          {/* Slide Footer Branding */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-800/80 text-xs text-slate-500">
            <span>Pitcha • Business Growth Plan</span>
            <span className="font-mono">Use ← and → keyboard arrows</span>
          </div>
        </div>

        {/* Collapsible Speaker Talking Notes Drawer */}
        {showNotes && (
          <div className="mt-4 p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col gap-1 text-xs sm:text-sm animate-fadeIn">
            <div className="flex items-center gap-2 text-amber-400 font-bold uppercase tracking-wider text-[11px]">
              <IconLightbulb className="w-3.5 h-3.5" />
              <span>Presenter Tip:</span>
            </div>
            <p className="text-slate-300 leading-relaxed italic">
              Explain slide {currentSlideIndex + 1} in plain language. Focus on who your customer is, the real problem you solve, and how the business grows steadily.
            </p>
          </div>
        )}
      </div>

      {/* Bottom Timeline & Controls */}
      <div className="max-w-5xl w-full mx-auto flex items-center justify-between border-t border-slate-800 pt-4">
        <button
          type="button"
          onClick={handlePrev}
          disabled={currentSlideIndex === 0}
          className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm border transition-all flex items-center gap-2 cursor-pointer ${
            currentSlideIndex === 0
              ? "bg-slate-900/50 text-slate-600 border-slate-800 cursor-not-allowed"
              : "bg-slate-800 hover:bg-slate-700 text-white border-slate-700"
          }`}
        >
          <IconArrowLeft className="w-4 h-4" />
          <span>Previous Slide</span>
        </button>

        {/* Slide Progress Dots */}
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
          className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm border transition-all flex items-center gap-2 cursor-pointer ${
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
