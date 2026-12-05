"use client";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { MARKETS, getRotatingExamples } from "@/lib/markets";
import {
  IconGlobe,
  IconArrowRight,
  IconSpinner,
  IconSparkle,
  IconRotateCcw,
  IconMic,
} from "./Icons";

const ROTATION_INTERVAL_MS = 120_000; // Rotate example ideas every 2 minutes
const emptySubscribe = () => () => {};

// Clean Editorial Business Idea Console with Voice Dictation
export default function IdeaInput({
  idea,
  setIdea,
  onSubmit,
  isLoading,
  selectedMarket = "nigeria",
  onSelectMarket,
}) {
  const [rotationStep, setRotationStep] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [voiceError, setVoiceError] = useState("");
  const recognitionRef = useRef(null);
  const baseIdeaRef = useRef("");

  const speechSupported = useSyncExternalStore(
    emptySubscribe,
    () => Boolean(window.SpeechRecognition || window.webkitSpeechRecognition),
    () => false
  );

  // Automatically rotate examples every 2 minutes and sync initial slot cleanly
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

      baseIdeaRef.current = (idea || "").trim();

      recognition.onstart = () => {
        setIsListening(true);
        setVoiceError("");
      };

      recognition.onresult = (event) => {
        let transcript = "";
        for (let i = 0; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        const spoken = transcript.trim();
        if (spoken) {
          const prefix = baseIdeaRef.current ? `${baseIdeaRef.current} ` : "";
          setIdea(`${prefix}${spoken}`);
        }
      };

      recognition.onerror = (event) => {
        if (event.error === "not-allowed") {
          setVoiceError("Microphone permission denied. Please allow microphone access to dictate your idea.");
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setIsListening(false);
    }
  }

  const charCount = (idea || "").trim().length;
  const isTooShort = charCount < 10;

  const currentMarketConfig = MARKETS[selectedMarket] || MARKETS.nigeria;
  const examplePrompts = getRotatingExamples(selectedMarket, rotationStep, 3);

  function handleSubmit(e) {
    e.preventDefault();
    if (isTooShort || isLoading) return;
    if (isListening && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
      setIsListening(false);
    }
    onSubmit();
  }

  return (
    <section className="w-full flex flex-col gap-4">
      {/* Market Selector Bar */}
      <div className="editorial-card p-3 sm:px-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-outfit font-semibold text-slate-700">
          <IconGlobe className="w-4 h-4 text-slate-500" />
          <span>Target Market</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {Object.values(MARKETS).map((m) => {
            const isSelected = selectedMarket === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onSelectMarket && onSelectMarket(m.id)}
                className={`text-xs font-medium px-3 py-1.5 min-h-[36px] rounded-lg border transition-colors flex items-center gap-1.5 cursor-pointer ${
                  isSelected
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200"
                }`}
              >
                <span className="font-mono text-[10px] font-bold opacity-80">{m.code || m.flag}</span>
                <span>{m.name}</span>
                <span className={`text-[10px] font-mono ${isSelected ? "text-slate-300" : "text-slate-400"}`}>
                  ({m.currency.split(" ")[0]})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Structured Input Card */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="editorial-card p-5 sm:p-6 flex flex-col gap-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="idea-input" className="section-eyebrow text-slate-700">
              Describe Your Business Idea · {currentMarketConfig.name}
            </label>

            <div className="flex items-center gap-2">
              {speechSupported && (
                <button
                  type="button"
                  onClick={handleToggleVoice}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 min-h-[32px] rounded-lg text-xs font-outfit font-semibold border transition cursor-pointer ${
                    isListening
                      ? "bg-rose-50 text-rose-700 border-rose-300"
                      : "bg-white hover:bg-slate-50 text-slate-700 border-slate-200"
                  }`}
                >
                  <IconMic className={`w-3.5 h-3.5 ${isListening ? "text-rose-600 animate-pulse" : "text-slate-500"}`} />
                  <span>{isListening ? "Stop Voice Input" : "Speak Idea"}</span>
                </button>
              )}

              <span className="text-[11px] font-mono text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
                Currency: <strong className="text-slate-900">{currentMarketConfig.currency}</strong>
              </span>
            </div>
          </div>

          <div className="relative">
            <textarea
              id="idea-input"
              rows={4}
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder={
                isListening
                  ? "Listening... describe your business idea, who it helps, and how you plan to grow."
                  : "Type or speak your business idea (e.g. A WhatsApp bookkeeping tool that helps shop owners record daily sales, manage credit, and track stock)..."
              }
              className={`w-full bg-slate-50 focus:bg-white text-slate-900 placeholder-slate-400 text-sm sm:text-base resize-none focus:outline-none leading-relaxed p-4 rounded-xl border transition ${
                isListening
                  ? "border-rose-400 ring-2 ring-rose-100 bg-white"
                  : "border-slate-200 focus:border-slate-500"
              }`}
            />
            {isListening && (
              <div className="absolute bottom-3 right-3 flex items-center gap-1.5 text-[11px] font-mono font-semibold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-md border border-rose-200">
                <span className="w-2 h-2 rounded-full bg-rose-600 animate-pulse" />
                <span>Listening to voice...</span>
              </div>
            )}
          </div>

          {voiceError && (
            <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
              {voiceError}
            </p>
          )}

          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5">
              <span
                className={`font-mono px-2 py-0.5 rounded-md text-[11px] font-semibold border ${
                  isTooShort
                    ? "bg-slate-100 text-slate-600 border-slate-200"
                    : "bg-emerald-50 text-emerald-800 border-emerald-200"
                }`}
              >
                {charCount} chars {isTooShort ? "(min 10)" : "· Ready"}
              </span>
              <span className="text-slate-500 text-xs">
                {isTooShort
                  ? "Type or use Speak Idea to describe what you sell and who it serves."
                  : "Ready for full business breakdown, scalability, and solutions."}
              </span>
            </div>

            <button
              type="submit"
              disabled={isTooShort || isLoading}
              className="btn-primary px-5"
            >
              {isLoading ? (
                <>
                  <IconSpinner className="w-4 h-4 animate-spin" />
                  <span>Breaking Down Idea...</span>
                </>
              ) : (
                <>
                  <span>Check &amp; Expand My Idea</span>
                  <IconArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Auto-Rotating Example Business Ideas */}
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="section-eyebrow flex items-center gap-1.5">
              <IconSparkle className="w-3.5 h-3.5 text-slate-500" />
              <span>Example {currentMarketConfig.name} Business Ideas</span>
            </span>

            <button
              type="button"
              onClick={() => setRotationStep((prev) => prev + 1)}
              className="inline-flex items-center gap-1.5 text-[11px] font-mono font-medium text-slate-500 hover:text-slate-900 px-2 py-1 rounded-md hover:bg-slate-100 transition cursor-pointer"
              title="Show next 3 business ideas (auto-updates every 2 minutes)"
            >
              <IconRotateCcw className="w-3 h-3" />
              <span>More Ideas</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {examplePrompts.map((promptText, idx) => (
              <button
                key={`${selectedMarket}-${rotationStep}-${idx}`}
                type="button"
                onClick={() => setIdea(promptText)}
                className="text-left text-xs bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 border border-slate-200 hover:border-slate-300 rounded-xl px-3.5 py-2.5 transition cursor-pointer flex items-start gap-2 animate-fadeIn"
              >
                <span className="font-mono text-[10px] font-bold text-slate-400 mt-0.5 shrink-0">
                  0{idx + 1}
                </span>
                <span className="line-clamp-2 leading-snug">{promptText}</span>
              </button>
            ))}
          </div>
        </div>
      </form>
    </section>
  );
}
