"use client";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { usePitcha } from "./PitchaContext";
import { MARKETS, getRotatingExamples } from "@/lib/markets";
import { IconLightbulb, IconArrowRight, IconSpinner, IconMic } from "./Icons";

const ROTATION_INTERVAL_MS = 120_000;
const emptySubscribe = () => () => {};

export default function StartupContextBar({ pageTitle, pageSubtitle, badge }) {
  const pathname = usePathname();
  const { idea, setIdea, market, xrayResult, isLoadingXray, runXray } = usePitcha();
  const [isEditing, setIsEditing] = useState(false);
  const [draftIdea, setDraftIdea] = useState(idea);
  const [rotationStep, setRotationStep] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);

  const speechSupported = useSyncExternalStore(
    emptySubscribe,
    () => Boolean(window.SpeechRecognition || window.webkitSpeechRecognition),
    () => false
  );

  useEffect(() => {
    const syncTimer = setTimeout(() => {
      setRotationStep(Math.floor(Date.now() / ROTATION_INTERVAL_MS));
    }, 0);

    const interval = setInterval(() => {
      setRotationStep((prev) => prev + 1);
    }, ROTATION_INTERVAL_MS);

    return () => {
      clearTimeout(syncTimer);
      clearInterval(interval);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
    };
  }, []);

  function handleToggleVoice() {
    if (!speechSupported) return;
    if (isListening) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
      setIsListening(false);
      return;
    }

    try {
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "en-US";

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event) => {
        let transcript = "";
        for (let i = 0; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        if (transcript.trim()) {
          setDraftIdea(transcript.trim());
        }
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setIsListening(false);
    }
  }

  const currentMarket = MARKETS[market] || MARKETS.nigeria;
  const rotatingExamples = getRotatingExamples(market, rotationStep, 2);
  const hasValidIdea = (idea || "").trim().length >= 10;

  async function handleQuickAnalyze(e) {
    e.preventDefault();
    if (!draftIdea || draftIdea.trim().length < 10) return;
    if (isListening && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
      setIsListening(false);
    }
    setIdea(draftIdea.trim());
    setIsEditing(false);
    await runXray(draftIdea.trim());
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Structured Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="max-w-2xl">
          {badge && (
            <span className="section-eyebrow block mb-1.5 text-emerald-700">
              {badge}
            </span>
          )}
          <h1 className="font-outfit text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            {pageTitle}
          </h1>
          {pageSubtitle && (
            <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
              {pageSubtitle}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="inline-flex items-center gap-2 text-xs font-mono bg-white text-slate-700 border border-slate-200 px-3 py-1.5 rounded-lg shadow-2xs">
            <span className="font-bold text-slate-900">{currentMarket.code || currentMarket.flag}</span>
            <span className="text-slate-300">|</span>
            <span>{currentMarket.name}</span>
            <span className="text-slate-300">|</span>
            <span className="text-slate-500">{currentMarket.currency}</span>
          </div>
        </div>
      </div>

      {/* Active Business Idea Bar */}
      <div className="editorial-card p-4 sm:px-5">
        {isEditing || !hasValidIdea ? (
          <form onSubmit={handleQuickAnalyze} className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="context-idea-input" className="section-eyebrow">
                {hasValidIdea ? "Update Business Idea" : "Enter or Speak Your Business Idea to Start"}
              </label>
              <div className="flex items-center gap-2">
                {speechSupported && (
                  <button
                    type="button"
                    onClick={handleToggleVoice}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-outfit font-semibold border transition cursor-pointer ${
                      isListening
                        ? "bg-rose-50 text-rose-700 border-rose-300"
                        : "bg-white hover:bg-slate-50 text-slate-700 border-slate-200"
                    }`}
                  >
                    <IconMic className={`w-3.5 h-3.5 ${isListening ? "animate-pulse text-rose-600" : ""}`} />
                    <span>{isListening ? "Stop Voice" : "Speak Idea"}</span>
                  </button>
                )}
                {hasValidIdea && (
                  <button
                    type="button"
                    onClick={() => {
                      setDraftIdea(idea);
                      setIsEditing(false);
                    }}
                    className="text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                id="context-idea-input"
                type="text"
                value={draftIdea}
                onChange={(e) => setDraftIdea(e.target.value)}
                placeholder={
                  isListening
                    ? "Listening... describe your business idea now"
                    : "Type or speak your business or expansion idea..."
                }
                className={`flex-1 bg-slate-50 border rounded-lg px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white transition ${
                  isListening ? "border-rose-400 ring-2 ring-rose-100" : "border-slate-200 focus:border-slate-500"
                }`}
              />
              <button
                type="submit"
                disabled={isLoadingXray || (draftIdea || "").trim().length < 10}
                className="btn-primary shrink-0"
              >
                {isLoadingXray ? (
                  <>
                    <IconSpinner className="w-3.5 h-3.5 animate-spin" />
                    <span>Reviewing...</span>
                  </>
                ) : (
                  <span>Save &amp; Check Idea</span>
                )}
              </button>
            </div>

            {!hasValidIdea && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-[11px] font-medium text-slate-500">Examples:</span>
                {rotatingExamples.map((ex, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      setDraftIdea(ex);
                      setIdea(ex);
                    }}
                    className="text-xs bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg px-2.5 py-1 cursor-pointer transition line-clamp-1 max-w-xs"
                  >
                    {ex}
                  </button>
                ))}
              </div>
            )}
          </form>
        ) : (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-3 min-w-0">
              <span className="w-9 h-9 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 shrink-0">
                <IconLightbulb className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <span className="section-eyebrow block">Active Business Idea</span>
                <p className="text-sm font-semibold text-slate-900 truncate">
                  {idea}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {xrayResult?.problemScore !== undefined && (
                <span className="text-xs font-mono font-semibold px-2.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
                  Score {xrayResult.problemScore}/10
                </span>
              )}
              <button
                type="button"
                onClick={() => {
                  setDraftIdea(idea);
                  setIsEditing(true);
                }}
                className="btn-secondary text-xs min-h-[36px] px-3 py-1.5"
              >
                Edit Idea
              </button>
              {pathname === "/xray" ? (
                <button
                  type="button"
                  disabled={isLoadingXray}
                  onClick={() => runXray()}
                  className="btn-primary min-h-[36px] px-3.5 py-1.5 text-xs"
                >
                  {isLoadingXray ? (
                    <>
                      <IconSpinner className="w-3.5 h-3.5 animate-spin" />
                      <span>Checking...</span>
                    </>
                  ) : (
                    <>
                      <span>{xrayResult ? "Re-check Idea" : "Check Idea"}</span>
                      {!xrayResult && <IconArrowRight className="w-3.5 h-3.5" />}
                    </>
                  )}
                </button>
              ) : (
                !xrayResult && (
                  <Link href="/xray" className="btn-primary min-h-[36px] px-3.5 py-1.5 text-xs">
                    <span>Check Idea</span>
                    <IconArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
