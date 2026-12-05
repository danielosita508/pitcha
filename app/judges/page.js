"use client";

import Link from "next/link";
import AppShell from "@/components/AppShell";
import StartupContextBar from "@/components/StartupContextBar";
import JudgeSimulator from "@/components/JudgeSimulator";
import { usePitcha } from "@/components/PitchaContext";
import { IconArrowLeft, IconArrowRight } from "@/components/Icons";

export default function JudgesPage() {
  const {
    idea,
    market,
    savedJudgeData,
    saveJudgeData,
    savedPanelReview,
    savePanelReview,
  } = usePitcha();

  return (
    <AppShell>
      <StartupContextBar
        badge="Step 03 · Business Advisor Board"
        pageTitle="Business Advisor Review & Q&A"
        pageSubtitle="Watch Ada, Tunde, and Sarah discuss your business individually in the sidebar before delivering their detailed reviews, practical advice, and final conclusion."
      />

      <JudgeSimulator
        idea={idea}
        savedJudgeData={savedJudgeData}
        onSaveJudgeData={saveJudgeData}
        savedPanelReview={savedPanelReview}
        onSavePanelReview={savePanelReview}
        market={market}
      />

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <Link href="/financials" className="btn-secondary text-xs">
          <IconArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Money Plan</span>
        </Link>
        <Link href="/stage" className="btn-primary text-xs">
          <span>Open Pitch &amp; Slides</span>
          <IconArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </AppShell>
  );
}
