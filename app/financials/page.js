"use client";

import Link from "next/link";
import AppShell from "@/components/AppShell";
import StartupContextBar from "@/components/StartupContextBar";
import FinancialSimulator from "@/components/FinancialSimulator";
import { usePitcha } from "@/components/PitchaContext";
import { IconArrowLeft, IconArrowRight, IconSpinner } from "@/components/Icons";

export default function FinancialsPage() {
  const { idea, xrayResult, currencySymbol, isLoadingXray, runXray } = usePitcha();
  const hasCustomModel = Boolean(xrayResult?.financialModel);

  return (
    <AppShell>
      <StartupContextBar
        badge="Step 02 · Money & Profit Plan"
        pageTitle="Money & Profit Planner"
        pageSubtitle="See what it costs to win a customer, how much you earn per sale, and how many customers you need to cover costs."
      />

      {!hasCustomModel && (
        <div className="editorial-card border-l-4 border-l-amber-500 p-4 sm:px-5 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs sm:text-sm text-slate-700">
            <strong className="text-slate-900">Showing a sample pricing model.</strong>{" "}
            {idea && idea.trim().length >= 10
              ? "Check your idea to calculate numbers tailored to your business."
              : "Enter your business idea above and check it for custom numbers."}
          </div>
          {idea && idea.trim().length >= 10 && (
            <button
              type="button"
              disabled={isLoadingXray}
              onClick={() => runXray()}
              className="btn-primary text-xs min-h-[36px]"
            >
              {isLoadingXray ? (
                <>
                  <IconSpinner className="w-3.5 h-3.5 animate-spin" />
                  <span>Calculating...</span>
                </>
              ) : (
                <span>Calculate My Numbers</span>
              )}
            </button>
          )}
        </div>
      )}

      <FinancialSimulator
        financialModel={xrayResult?.financialModel}
        currencySymbol={currencySymbol}
      />

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <Link href="/xray" className="btn-secondary text-xs">
          <IconArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Idea Check</span>
        </Link>
        <Link href="/judges" className="btn-primary text-xs">
          <span>Practice with Business Advisors</span>
          <IconArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </AppShell>
  );
}
