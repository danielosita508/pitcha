"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import AppShell from "@/components/AppShell";
import IdeaInput from "@/components/IdeaInput";
import { usePitcha } from "@/components/PitchaContext";
import { MARKETS } from "@/lib/markets";
import {
  IconLightbulb,
  IconTrendingUp,
  IconMessageCircle,
  IconPresentation,
  IconArrowRight,
} from "@/components/Icons";

export default function HomePage() {
  const router = useRouter();
  const {
    idea,
    setIdea,
    market,
    setMarket,
    xrayResult,
    savedJudgeData,
    savedDemoScript,
    isLoadingXray,
    runXray,
  } = usePitcha();

  const currentMarket = MARKETS[market] || MARKETS.nigeria;

  async function handleAnalyzeAndOpen() {
    const result = await runXray();
    if (result) {
      router.push("/xray");
    }
  }

  const suiteModules = [
    {
      step: "01",
      href: "/xray",
      title: "Idea Check & Slides",
      tag: "Review & Growth",
      description:
        "See how strong your idea is, understand competitors, spot key risks, and generate a 10-slide plan.",
      status: xrayResult ? `Score ${xrayResult.problemScore}/10` : "Start here",
      statusActive: Boolean(xrayResult),
      Icon: IconLightbulb,
    },
    {
      step: "02",
      href: "/financials",
      title: "Money & Profit Plan",
      tag: "Pricing & Margins",
      description:
        "Estimate customer cost, monthly income, profit margin, and how many sales you need to break even.",
      status: xrayResult?.financialModel
        ? `${xrayResult.financialModel.unitEconomics?.grossMarginPct || 75}% margin`
        : "Plan numbers",
      statusActive: Boolean(xrayResult?.financialModel),
      Icon: IconTrendingUp,
    },
    {
      step: "03",
      href: "/judges",
      title: "Business Advisor Q&A",
      tag: "Guided Practice",
      description:
        "Practice answering practical questions about operations, money, and customers with 3 AI advisors.",
      status: savedJudgeData?.scoreResult
        ? `Last score ${savedJudgeData.scoreResult.score}/100`
        : "3 advisors",
      statusActive: Boolean(savedJudgeData?.scoreResult),
      Icon: IconMessageCircle,
    },
    {
      step: "04",
      href: "/stage",
      title: "Pitch & Slides Studio",
      tag: "Present & Export",
      description:
        "Create a 3-minute walkthrough script, practice your 1-minute summary with a timer, and export PDF slides.",
      status: savedDemoScript?.steps ? "Script ready" : "Slides & timer",
      statusActive: Boolean(savedDemoScript?.steps),
      Icon: IconPresentation,
    },
  ];

  return (
    <AppShell>
      {/* Clean Editorial Hero */}
      <section className="max-w-3xl mx-auto text-center flex flex-col items-center gap-4 pt-2 sm:pt-4">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-white border border-slate-200 text-slate-600 shadow-2xs">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
          <span>Business Growth Workspace · {currentMarket.name}</span>
        </span>

        <h1 className="font-outfit text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
          Turn Your Business Idea Into a Clear Growth Plan.
        </h1>

        <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
          Test customer demand, estimate your pricing and profit, practice answering tough questions, and build a clear presentation for partners or investors.
        </p>
      </section>

      {/* Primary Business Idea Console */}
      <IdeaInput
        idea={idea}
        setIdea={setIdea}
        onSubmit={handleAnalyzeAndOpen}
        isLoading={isLoadingXray}
        selectedMarket={market}
        onSelectMarket={setMarket}
      />

      {/* Structured 4-Module Bento Grid */}
      <section className="flex flex-col gap-4 pt-2">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 pb-3">
          <div>
            <span className="section-eyebrow block">Workflow</span>
            <h2 className="font-outfit text-xl font-extrabold text-slate-900 tracking-tight">
              Your Business Growth Toolkit
            </h2>
          </div>
          {xrayResult && (
            <Link href="/xray" className="btn-secondary text-xs">
              <span>Open Idea Breakdown</span>
              <IconArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {suiteModules.map((mod) => {
            const ModuleIcon = mod.Icon;
            return (
              <Link
                key={mod.href}
                href={mod.href}
                className="editorial-card-interactive p-5 sm:p-6 flex flex-col justify-between gap-5 group"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-800 group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900 transition-colors">
                        <ModuleIcon className="w-4.5 h-4.5" />
                      </span>
                      <div>
                        <span className="section-eyebrow block">
                          Step {mod.step} · {mod.tag}
                        </span>
                        <h3 className="font-outfit text-base sm:text-lg font-bold text-slate-900">
                          {mod.title}
                        </h3>
                      </div>
                    </div>

                    <span
                      className={`text-[11px] font-mono font-semibold px-2.5 py-1 rounded-md border shrink-0 ${
                        mod.statusActive
                          ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                          : "bg-slate-50 text-slate-600 border-slate-200"
                      }`}
                    >
                      {mod.status}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {mod.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs font-outfit font-semibold text-slate-700 group-hover:text-slate-950">
                  <span>Open {mod.title}</span>
                  <IconArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-900 group-hover:translate-x-0.5 transition-all" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </AppShell>
  );
}
