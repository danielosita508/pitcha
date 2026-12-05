"use client";

import { useState } from "react";
import ProblemScoreGauge from "./ProblemScoreGauge";
import DeckPresenter from "./DeckPresenter";
import TeleprompterModal from "./TeleprompterModal";
import { generateDeckPDF } from "@/lib/deckPdf";
import { generateDeckPPTX } from "@/lib/deckPptx";
import {
  IconGlobe,
  IconLayers,
  IconAlert,
  IconLightbulb,
  IconTrendingUp,
  IconBriefcase,
  IconMic,
  IconClock,
  IconCopy,
  IconCheck,
  IconPresentation,
  IconDownload,
  IconSpinner,
  IconChevron,
} from "./Icons";

// Clean Editorial Business Breakdown: Definition, Scalability, Hindrances, Problems & Solutions, and 10-Slide Plan
export default function XRayResults({
  data,
  idea = "",
  demoScriptData = null,
}) {
  const [copied, setCopied] = useState(false);
  const [activeSlide, setActiveSlide] = useState(null);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [downloadingPptx, setDownloadingPptx] = useState(false);
  const [creatingGoogleSlides, setCreatingGoogleSlides] = useState(false);
  const [googleSlidesUrl, setGoogleSlidesUrl] = useState("");
  const [googleSlidesNote, setGoogleSlidesNote] = useState("");
  const [isPresenting, setIsPresenting] = useState(false);
  const [isPrompterOpen, setIsPrompterOpen] = useState(false);

  if (!data) return null;

  const {
    problemScore = 0,
    businessDefinition = "",
    scalability = "",
    hindrances = "",
    problemsAndSolutions = [],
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
    try {
      setDownloadingPdf(true);
      generateDeckPDF({
        idea: idea || "Business Growth Plan",
        xrayData: data,
        demoScriptData,
      });
    } catch (e) {
      alert("Failed to generate PDF: " + e.message);
    } finally {
      setDownloadingPdf(false);
    }
  }

  async function handleDownloadPptx() {
    try {
      setDownloadingPptx(true);
      await generateDeckPPTX({
        idea: idea || "Business Growth Plan",
        xrayData: data,
      });
    } catch (e) {
      alert("Failed to export Google Slides (.pptx): " + e.message);
    } finally {
      setDownloadingPptx(false);
    }
  }

  async function handleCreateGoogleSlides() {
    setCreatingGoogleSlides(true);
    setGoogleSlidesNote("");
    try {
      const res = await fetch("/api/slides/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idea: idea || "Business Growth Plan",
          xrayData: data,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setGoogleSlidesNote(
          json.error ||
            "Google Slides API is not configured on the server yet. Download the .pptx file above and open it directly in Google Slides."
        );
        return;
      }
      if (json.url) {
        setGoogleSlidesUrl(json.url);
      }
    } catch (err) {
      setGoogleSlidesNote(err.message || "Failed to connect to Google Slides API.");
    } finally {
      setCreatingGoogleSlides(false);
    }
  }

  return (
    <section className="w-full flex flex-col gap-6 animate-fadeIn">
      {/* 1. Business Strength Score */}
      <ProblemScoreGauge score={problemScore} />

      {/* 2. Business Definition */}
      {businessDefinition && (
        <div className="editorial-card p-6 border-l-4 border-l-slate-900">
          <div className="flex items-center gap-2.5 mb-2.5">
            <span className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700">
              <IconBriefcase className="w-4 h-4" />
            </span>
            <div>
              <span className="section-eyebrow block">Business Definition</span>
              <h2 className="font-outfit text-base sm:text-lg font-bold text-slate-900">
                What This Business Is &amp; Who It Serves
              </h2>
            </div>
          </div>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            {businessDefinition}
          </p>
        </div>
      )}

      {/* 3. Scalability vs What May Hinder Growth */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="editorial-card p-6 border-l-4 border-l-emerald-600 flex flex-col gap-2.5">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
              <IconTrendingUp className="w-4 h-4" />
            </span>
            <div>
              <span className="section-eyebrow text-emerald-700 block">Expansion</span>
              <h3 className="font-outfit text-base font-bold text-slate-900">
                Scalability &amp; How It Grows
              </h3>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            {scalability || suggestion}
          </p>
        </div>

        <div className="editorial-card p-6 border-l-4 border-l-amber-500 flex flex-col gap-2.5">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700">
              <IconAlert className="w-4 h-4" />
            </span>
            <div>
              <span className="section-eyebrow text-amber-700 block">Watchouts</span>
              <h3 className="font-outfit text-base font-bold text-slate-900">
                What May Hinder Growth
              </h3>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            {hindrances || weakness}
          </p>
        </div>
      </div>

      {/* 4. Key Problems & How You Can Solve Them */}
      {Array.isArray(problemsAndSolutions) && problemsAndSolutions.length > 0 && (
        <div className="editorial-card p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <span className="section-eyebrow block">Action Playbook</span>
              <h3 className="font-outfit text-base sm:text-lg font-bold text-slate-900">
                Potential Problems &amp; How You Can Solve Them
              </h3>
            </div>
            <span className="text-xs font-mono text-slate-500">
              {problemsAndSolutions.length} Key Challenges
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {problemsAndSolutions.map((item, idx) => (
              <div
                key={idx}
                className="editorial-subpanel p-4 grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-rose-700">
                    Problem 0{idx + 1}
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-slate-900 leading-relaxed">
                    {item.problem}
                  </p>
                </div>

                <div className="flex flex-col gap-1 md:border-l md:border-slate-200 md:pl-4">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-700">
                    How to Solve It
                  </span>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {item.solution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. Market Size & Local Opportunity */}
      <div className="editorial-card p-6">
        <div className="flex items-center gap-2.5 mb-2.5">
          <span className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700">
            <IconGlobe className="w-4 h-4" />
          </span>
          <div>
            <span className="section-eyebrow block">Opportunity</span>
            <h2 className="font-outfit text-base sm:text-lg font-bold text-slate-900">
              Market Size &amp; Local Opportunity
            </h2>
          </div>
        </div>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          {marketSize}
        </p>
      </div>

      {/* 6. Competitors & Market Gaps */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <IconLayers className="w-4 h-4 text-slate-500" />
          <h2 className="font-outfit text-base sm:text-lg font-bold text-slate-900">
            Competitors &amp; How You Can Stand Out
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {competitors && competitors.length > 0 ? (
            competitors.map((comp, idx) => (
              <div
                key={idx}
                className="editorial-card p-5 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-outfit text-sm font-bold text-slate-900">
                    {comp.name || `Competitor ${idx + 1}`}
                  </span>
                  <span className="text-[10px] font-mono uppercase bg-slate-100 text-slate-600 border border-slate-200 px-2 py-0.5 rounded font-semibold">
                    Gap to Win
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {comp.gap}
                </p>
              </div>
            ))
          ) : (
            <div className="col-span-2 text-xs text-slate-500 p-4 editorial-card">
              No direct competitors listed.
            </div>
          )}
        </div>
      </div>

      {/* 7. Core Risk vs Strategic Next Move */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="editorial-card p-6 border-l-4 border-l-rose-500 flex flex-col gap-2.5">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-700">
              <IconAlert className="w-4 h-4" />
            </span>
            <h3 className="font-outfit text-base font-bold text-slate-900">
              Biggest Single Risk
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            {weakness}
          </p>
        </div>

        <div className="editorial-card p-6 border-l-4 border-l-emerald-600 flex flex-col gap-2.5">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
              <IconLightbulb className="w-4 h-4" />
            </span>
            <h3 className="font-outfit text-base font-bold text-slate-900">
              Top Recommendation to Strengthen
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            {suggestion}
          </p>
        </div>
      </div>

      {/* 8. 60-Second Business Summary */}
      <div className="editorial-card p-6 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700">
              <IconMic className="w-4 h-4" />
            </span>
            <div>
              <h3 className="font-outfit text-base font-bold text-slate-900">
                60-Second Business Summary
              </h3>
              <span className="text-[11px] font-mono text-slate-500">
                ~1 minute spoken overview
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPrompterOpen(true)}
              className="btn-secondary text-xs min-h-[36px]"
            >
              <IconClock className="w-3.5 h-3.5 text-slate-600" />
              <span>Practice Reading</span>
            </button>

            <button
              type="button"
              onClick={handleCopyScript}
              className="btn-secondary text-xs min-h-[36px]"
            >
              {copied ? (
                <>
                  <IconCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Copied</span>
                </>
              ) : (
                <>
                  <IconCopy className="w-3.5 h-3.5 text-slate-500" />
                  <span>Copy Text</span>
                </>
              )}
            </button>
          </div>
        </div>

        <blockquote className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 text-sm sm:text-base text-slate-800 leading-relaxed">
          &ldquo;{pitchScript}&rdquo;
        </blockquote>
      </div>

      {/* 9. 10-Slide Business Plan Grid */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-outfit text-lg font-bold text-slate-900">
              10-Slide Business Plan
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              A clear 10-slide outline for partners, lenders, or investors. Click any slide to expand.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPresenting(true)}
              className="btn-secondary text-xs min-h-[36px]"
            >
              <IconPresentation className="w-3.5 h-3.5 text-slate-600" />
              <span>Present Slides</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPptx}
              disabled={downloadingPptx}
              className="btn-primary text-xs min-h-[36px]"
            >
              {downloadingPptx ? (
                <>
                  <IconSpinner className="w-3.5 h-3.5 animate-spin" />
                  <span>Building Slides...</span>
                </>
              ) : (
                <>
                  <IconDownload className="w-3.5 h-3.5" />
                  <span>Google Slides / PPTX</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDownloadDeck}
              disabled={downloadingPdf}
              className="btn-accent text-xs min-h-[36px]"
            >
              {downloadingPdf ? (
                <>
                  <IconSpinner className="w-3.5 h-3.5 animate-spin" />
                  <span>Creating PDF...</span>
                </>
              ) : (
                <>
                  <IconDownload className="w-3.5 h-3.5" />
                  <span>PDF Deck</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleCreateGoogleSlides}
              disabled={creatingGoogleSlides}
              className="btn-secondary text-xs min-h-[36px]"
            >
              {creatingGoogleSlides ? (
                <>
                  <IconSpinner className="w-3.5 h-3.5 animate-spin" />
                  <span>Connecting...</span>
                </>
              ) : (
                <span>Create in Google Slides</span>
              )}
            </button>
          </div>
        </div>

        {googleSlidesUrl && (
          <div className="editorial-card border-l-4 border-l-emerald-600 p-4 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs sm:text-sm font-medium text-slate-800">
              Your live Google Slides presentation is ready.
            </span>
            <a
              href={googleSlidesUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-accent text-xs min-h-[34px]"
            >
              Open in Google Slides ↗
            </a>
          </div>
        )}

        {googleSlidesNote && (
          <div className="editorial-card border-l-4 border-l-amber-500 p-4 text-xs text-slate-700">
            {googleSlidesNote}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {slideOutline && slideOutline.length > 0 ? (
            slideOutline.map((slide, idx) => {
              const isExpanded = activeSlide === idx;
              return (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setActiveSlide(isExpanded ? null : idx)}
                  aria-expanded={isExpanded}
                  className={`text-left rounded-xl p-4 transition-all cursor-pointer flex flex-col justify-between border ${
                    isExpanded
                      ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                      : "bg-white border-slate-200 hover:border-slate-300 text-slate-900"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`font-mono text-[10px] font-bold ${isExpanded ? "text-emerald-400" : "text-slate-400"}`}>
                        SLIDE {String(idx + 1).padStart(2, "0")}
                      </span>
                      <IconChevron
                        direction={isExpanded ? "up" : "down"}
                        className={`w-3.5 h-3.5 ${isExpanded ? "text-slate-300" : "text-slate-400"}`}
                      />
                    </div>

                    <h4 className="font-outfit text-sm font-bold leading-snug">
                      {slide.title}
                    </h4>

                    <ul className={`mt-2.5 space-y-1.5 text-xs ${isExpanded ? "text-slate-200 block" : "text-slate-600 hidden sm:block"}`}>
                      {slide.bullets && slide.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-1.5">
                          <span className={`${isExpanded ? "text-emerald-400" : "text-emerald-600"} font-bold shrink-0`}>•</span>
                          <span className={isExpanded ? "" : "line-clamp-2"}>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </button>
              );
            })
          ) : (
            <div className="col-span-5 text-xs text-slate-500 p-4 editorial-card">
              No slide outline available.
            </div>
          )}
        </div>
      </div>

      {isPresenting && (
        <DeckPresenter
          slides={slideOutline}
          idea={idea}
          xrayData={data}
          onClose={() => setIsPresenting(false)}
        />
      )}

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
