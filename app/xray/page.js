"use client";

import Link from "next/link";
import AppShell from "@/components/AppShell";
import StartupContextBar from "@/components/StartupContextBar";
import IdeaInput from "@/components/IdeaInput";
import XRayResults from "@/components/XRayResults";
import { usePitcha } from "@/components/PitchaContext";
import { IconSpinner, IconArrowRight } from "@/components/Icons";

export default function XRayPage() {
  const {
    idea,
    setIdea,
    market,
    setMarket,
    xrayResult,
    savedDemoScript,
    isLoadingXray,
    runXray,
  } = usePitcha();

  return (
    <AppShell>
      <StartupContextBar
        badge="Step 01 · Idea Check & Slides"
        pageTitle="Business Idea Breakdown"
        pageSubtitle="See how strong your idea is, spot gaps in the market, reduce risks, and build a clear 10-slide growth plan."
      />

      {/* Non-destructive inline progress indicator */}
      {isLoadingXray && (
        <div role="status" className="editorial-card border-l-4 border-l-slate-900 p-4 sm:px-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <IconSpinner className="w-5 h-5 text-slate-900 animate-spin shrink-0" />
            <div>
              <p className="text-xs sm:text-sm font-outfit font-bold text-slate-900">
                Reviewing &amp; Expanding Your Business Idea...
              </p>
              <p className="text-xs text-slate-600">
                Checking market demand, local competitors, growth steps, pricing, and slide plan.
              </p>
            </div>
          </div>
          <span className="hidden sm:inline-block text-[11px] font-mono font-semibold text-slate-600 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-md">
            In Progress
          </span>
        </div>
      )}

      {xrayResult ? (
        <>
          <XRayResults
            data={xrayResult}
            idea={idea}
            demoScriptData={savedDemoScript}
          />

          {/* Next Step Bar */}
          <div className="editorial-card p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="section-eyebrow block">Next Step</span>
              <p className="text-sm font-semibold text-slate-900 mt-0.5">
                Review your pricing &amp; profit plan or practice answering advisor questions.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link href="/financials" className="btn-secondary text-xs">
                <span>Open Money Plan</span>
                <IconArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link href="/judges" className="btn-primary text-xs">
                <span>Ask Business Advisors</span>
                <IconArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </>
      ) : (
        <div className="editorial-card p-6 sm:p-8">
          <h2 className="font-outfit text-lg font-bold text-slate-900 mb-1">
            Check Your Business Idea
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mb-5">
            Enter your business or expansion idea below to get clear market feedback, pricing numbers, and a 10-slide plan.
          </p>
          <IdeaInput
            idea={idea}
            setIdea={setIdea}
            onSubmit={() => runXray()}
            isLoading={isLoadingXray}
            selectedMarket={market}
            onSelectMarket={setMarket}
          />
        </div>
      )}
    </AppShell>
  );
}
