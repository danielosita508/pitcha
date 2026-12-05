"use client";

import { useState } from "react";
import Link from "next/link";
import AppShell from "@/components/AppShell";
import StartupContextBar from "@/components/StartupContextBar";
import DemoTimeline from "@/components/DemoTimeline";
import TeleprompterModal from "@/components/TeleprompterModal";
import DeckPresenter from "@/components/DeckPresenter";
import { usePitcha } from "@/components/PitchaContext";
import { generateDeckPDF } from "@/lib/deckPdf";
import { generateDeckPPTX } from "@/lib/deckPptx";
import {
  IconMic,
  IconPresentation,
  IconDownload,
  IconArrowLeft,
  IconSpinner,
} from "@/components/Icons";

export default function StageStudioPage() {
  const {
    idea,
    market,
    xrayResult,
    savedDemoScript,
    saveDemoScript,
    showToast,
  } = usePitcha();

  const [isPrompterOpen, setIsPrompterOpen] = useState(false);
  const [isPresenting, setIsPresenting] = useState(false);
  const [exportingPptx, setExportingPptx] = useState(false);
  const [creatingGoogleSlides, setCreatingGoogleSlides] = useState(false);
  const [googleSlidesUrl, setGoogleSlidesUrl] = useState("");

  const pitchScript =
    xrayResult?.pitchScript ||
    (savedDemoScript?.steps
      ? savedDemoScript.steps.map((s) => s.speech).join(" ")
      : "Many small business owners still track daily sales on paper notes. We built a simple tool that turns everyday messages into clean sales records, receipts, and growth insights in seconds.");

  const slides = xrayResult?.slideOutline || [];

  function handleDownloadPdf() {
    if (!xrayResult) {
      showToast("Check your idea first to create your PDF slides.", "info");
      return;
    }
    try {
      generateDeckPDF({
        idea: idea || "Business Growth Plan",
        xrayData: xrayResult,
      });
    } catch (err) {
      showToast(err.message || "Failed to export PDF slides.");
    }
  }

  async function handleDownloadPptx() {
    if (!xrayResult) {
      showToast("Check your idea first to create your editable Google Slides / PPTX file.", "info");
      return;
    }
    try {
      setExportingPptx(true);
      await generateDeckPPTX({
        idea: idea || "Business Growth Plan",
        xrayData: xrayResult,
      });
      showToast("Downloaded editable .pptx deck — ready for Google Slides or PowerPoint.", "success");
    } catch (err) {
      showToast(err.message || "Failed to export .pptx slides.");
    } finally {
      setExportingPptx(false);
    }
  }

  async function handleCreateGoogleSlides() {
    if (!xrayResult) {
      showToast("Check your idea first to generate your slide deck.", "info");
      return;
    }
    setCreatingGoogleSlides(true);
    try {
      const res = await fetch("/api/slides/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idea: idea || "Business Growth Plan",
          xrayData: xrayResult,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        showToast(
          json.error ||
            "Google Slides API is not configured yet. Use Download Google Slides (.pptx) for instant import.",
          "info"
        );
        return;
      }
      if (json.url) {
        setGoogleSlidesUrl(json.url);
        showToast("Google Slides presentation created!", "success");
      }
    } catch (err) {
      showToast(err.message || "Failed to create Google Slides presentation.");
    } finally {
      setCreatingGoogleSlides(false);
    }
  }

  return (
    <AppShell>
      <StartupContextBar
        badge="Step 04 · Pitch & Slides"
        pageTitle="Pitch & Slides Studio"
        pageSubtitle="Get a clear 3-minute walkthrough script, practice speaking your 1-minute summary with a timer, and export editable Google Slides (.pptx) or PDF."
      />

      {/* Quick-Launch Presentation Controls */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => setIsPrompterOpen(true)}
          className="text-left editorial-card-interactive p-5 cursor-pointer flex flex-col justify-between gap-4 group"
        >
          <div className="flex items-center justify-between">
            <span className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-800 group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900 transition-colors">
              <IconMic className="w-4.5 h-4.5" />
            </span>
            <span className="text-[11px] font-mono font-semibold text-slate-600 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-md">
              60s Timer
            </span>
          </div>
          <div>
            <h3 className="font-outfit text-base font-bold text-slate-900">
              Practice 60s Summary
            </h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Auto-scroll script reader with timer and voice recording.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            if (slides.length === 0) {
              showToast("Check your idea first to fill in your 10 slides.", "info");
              return;
            }
            setIsPresenting(true);
          }}
          className="text-left editorial-card-interactive p-5 cursor-pointer flex flex-col justify-between gap-4 group"
        >
          <div className="flex items-center justify-between">
            <span className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-800 group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900 transition-colors">
              <IconPresentation className="w-4.5 h-4.5" />
            </span>
            <span
              className={`text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-md border ${
                slides.length > 0
                  ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                  : "bg-slate-100 text-slate-600 border-slate-200"
              }`}
            >
              {slides.length > 0 ? `${slides.length} Slides` : "Needs Check"}
            </span>
          </div>
          <div>
            <h3 className="font-outfit text-base font-bold text-slate-900">
              Present Slides
            </h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Show your multi-layout business deck full-screen.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={handleDownloadPptx}
          disabled={exportingPptx}
          className="text-left editorial-card-interactive p-5 cursor-pointer flex flex-col justify-between gap-4 group"
        >
          <div className="flex items-center justify-between">
            <span className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-800 group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900 transition-colors">
              {exportingPptx ? (
                <IconSpinner className="w-4.5 h-4.5 animate-spin" />
              ) : (
                <IconDownload className="w-4.5 h-4.5" />
              )}
            </span>
            <span className="text-[11px] font-mono font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-md">
              PPTX · Editable
            </span>
          </div>
          <div>
            <h3 className="font-outfit text-base font-bold text-slate-900">
              Google Slides / PPTX
            </h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              12-slide editable deck ready to open in Google Slides or PowerPoint.
            </p>
          </div>
        </button>

        <div className="editorial-card p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="text-xs font-outfit font-bold text-slate-700 hover:text-slate-900 underline cursor-pointer"
            >
              Download PDF
            </button>
            <span className="text-[11px] font-mono font-semibold text-slate-600 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-md">
              Google API
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-outfit text-base font-bold text-slate-900">
              Live Google Slides
            </h3>
            {googleSlidesUrl ? (
              <a
                href={googleSlidesUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-accent text-xs min-h-[34px]"
              >
                Open Google Slides ↗
              </a>
            ) : (
              <button
                type="button"
                onClick={handleCreateGoogleSlides}
                disabled={creatingGoogleSlides}
                className="btn-secondary text-xs min-h-[34px]"
              >
                {creatingGoogleSlides ? "Creating..." : "Create in Google Slides"}
              </button>
            )}
          </div>
        </div>
      </section>

      <DemoTimeline
        idea={idea}
        savedDemoScript={savedDemoScript}
        onSaveDemoScript={saveDemoScript}
        market={market}
      />

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <Link href="/judges" className="btn-secondary text-xs">
          <IconArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Advisors</span>
        </Link>
        <Link href="/" className="btn-primary text-xs">
          <span>Back to Home</span>
        </Link>
      </div>

      {isPrompterOpen && (
        <TeleprompterModal
          script={pitchScript}
          idea={idea || "Business Summary"}
          onClose={() => setIsPrompterOpen(false)}
        />
      )}

      {isPresenting && (
        <DeckPresenter
          slides={slides}
          idea={idea || "Business Plan"}
          xrayData={xrayResult}
          onClose={() => setIsPresenting(false)}
        />
      )}
    </AppShell>
  );
}
