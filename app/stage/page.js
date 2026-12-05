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
import {
  IconMic,
  IconPresentation,
  IconDownload,
  IconArrowLeft,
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

  const pitchScript =
    xrayResult?.pitchScript ||
    (savedDemoScript?.steps
      ? savedDemoScript.steps.map((s) => s.speech).join(" ")
      : "Many small business owners still track daily sales on paper notes. We built a simple tool that turns everyday messages into clean sales records, receipts, and growth insights in seconds.");

  const slides = xrayResult?.slideOutline || [];

  function handleDownloadPdf() {
    if (!xrayResult) {
      showToast("Check your idea first to create your 10-slide PDF.", "info");
      return;
    }
    try {
      generateDeckPDF({
        idea: idea || "Business Growth Plan",
        xrayData: xrayResult,
        demoScriptData: savedDemoScript,
      });
    } catch (err) {
      showToast(err.message || "Failed to export PDF slides.");
    }
  }

  return (
    <AppShell>
      <StartupContextBar
        badge="Step 04 · Pitch & Slides"
        pageTitle="Pitch & Slides Studio"
        pageSubtitle="Get a clear 3-minute walkthrough script, practice speaking your 1-minute summary with a timer, and present or download your slides."
      />

      {/* Quick-Launch Presentation Controls */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
              60s Practice
            </span>
          </div>
          <div>
            <h3 className="font-outfit text-base font-bold text-slate-900">
              Practice Your 60s Summary
            </h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Read your business summary with an auto-scroll timer and voice playback.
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
              {slides.length > 0 ? `${slides.length} Slides Ready` : "Needs Idea Check"}
            </span>
          </div>
          <div>
            <h3 className="font-outfit text-base font-bold text-slate-900">
              Present Slides Full-Screen
            </h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Show your 10-slide business plan in full screen for meetings with partners or investors.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={handleDownloadPdf}
          className="text-left editorial-card-interactive p-5 cursor-pointer flex flex-col justify-between gap-4 group"
        >
          <div className="flex items-center justify-between">
            <span className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-800 group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900 transition-colors">
              <IconDownload className="w-4.5 h-4.5" />
            </span>
            <span className="text-[11px] font-mono font-semibold text-slate-600 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-md">
              PDF File
            </span>
          </div>
          <div>
            <h3 className="font-outfit text-base font-bold text-slate-900">
              Download PDF Slides
            </h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Save your complete 10-slide plan, market overview, and summary script as a PDF.
            </p>
          </div>
        </button>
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
          onClose={() => setIsPresenting(false)}
        />
      )}
    </AppShell>
  );
}
