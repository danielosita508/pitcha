"use client";

import { useState } from "react";
import { IconClock, IconSpinner, IconAlert, IconLightbulb } from "./Icons";

export default function DemoTimeline({
  idea,
  savedDemoScript,
  onSaveDemoScript,
  market = "nigeria",
}) {
  const [demoScript, setDemoScript] = useState(savedDemoScript || null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const previewSteps = [
    {
      time: "00:00 - 00:30",
      cue: "OPENING & HOOK",
      action: "Introduce yourself, make eye contact, and state the real customer problem clearly.",
      speech: "Many local shop owners lose track of sales and stock because everything is written on loose paper. We built a simple tool that fixes that in seconds.",
      directorNote: "Speak calmly and clearly. Let the problem sink in before showing your product.",
    },
    {
      time: "00:30 - 01:15",
      cue: "SHOW HOW IT WORKS",
      action: "Show a quick live example or screenshot of a customer using your product.",
      speech: "Watch how easy it is: a shop owner sends a quick message or voice note, and our system automatically updates stock, balances the daily total, and sends a receipt.",
      directorNote: "Keep the walkthrough simple and focus on the main benefit to the customer.",
    },
    {
      time: "01:15 - 02:00",
      cue: "HOW YOU MAKE MONEY",
      action: "Share your pricing, early customer numbers, and simple monthly revenue.",
      speech: "In our early rollout, 450 businesses used the tool to record ₦18 million in sales. We charge a small, affordable fee per digital invoice with instant mobile money settlement.",
      directorNote: "Use clear, real numbers that anyone can verify quickly.",
    },
    {
      time: "02:00 - 02:45",
      cue: "HOW YOU GROW & STAND OUT",
      action: "Explain why customers stay with you and how you plan to expand to more areas.",
      speech: "Unlike foreign tools that are too complex or expensive, ours works on everyday phones with low data and speaks the language our customers use daily.",
      directorNote: "Highlight your practical advantage and clear path to reaching more customers.",
    },
    {
      time: "02:45 - 03:00",
      cue: "CLEAR NEXT STEP",
      action: "Share your contact details and clearly state what partnership or support you are looking for.",
      speech: "We are expanding across new markets and looking for distribution partners to reach the next 10,000 business owners. Thank you!",
      directorNote: "End with confidence and leave time for questions.",
    },
  ];

  async function handleGenerateDemoScript() {
    if (!idea || idea.trim().length < 10) {
      setError("Please enter a business idea with at least 10 characters above first.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/demo-script", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea: idea.trim(), market }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to create walkthrough script.");
      }

      setDemoScript(data);
      if (onSaveDemoScript) {
        onSaveDemoScript(data);
      }
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  const activeSteps = demoScript?.steps || previewSteps;

  return (
    <section className="w-full flex flex-col gap-5 pt-2">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="font-outfit text-xl font-extrabold text-slate-900">
            3-Minute Business Walkthrough Script
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            A clear step-by-step talking guide for presenting your business to partners, customers, or investors.
          </p>
        </div>

        <button
          type="button"
          onClick={handleGenerateDemoScript}
          disabled={loading}
          className="btn-primary text-xs sm:text-sm"
        >
          {loading ? (
            <>
              <IconSpinner className="w-4 h-4 animate-spin" />
              <span>Writing Walkthrough Script...</span>
            </>
          ) : (
            <>
              <IconClock className="w-4 h-4" />
              <span>{demoScript ? "Regenerate Script" : "Create Custom Script"}</span>
            </>
          )}
        </button>
      </div>

      {error && (
        <div role="alert" className="editorial-card border-l-4 border-l-rose-600 p-4 text-rose-800 text-xs sm:text-sm flex items-center gap-2.5">
          <IconAlert className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Timeline Container */}
      <div className="editorial-card p-6 sm:p-8">
        <div className="mb-8 p-4 editorial-subpanel flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
            <IconClock className="w-4 h-4 text-slate-500 shrink-0" />
            <span>
              <strong className="text-slate-900">Length:</strong> 3 Minutes (180 Seconds) · Structured Walkthrough
            </span>
          </div>
          {demoScript?.openingHook && (
            <span className="text-xs text-emerald-800 font-medium italic">
              Opening Line: &ldquo;{demoScript.openingHook}&rdquo;
            </span>
          )}
        </div>

        <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-200 space-y-6 sm:space-y-8 my-2">
          {activeSteps.map((step, idx) => (
            <div key={idx} className="relative">
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full bg-white border-2 border-slate-900" />

              <div className="editorial-subpanel p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-slate-800 bg-white border border-slate-200 px-2.5 py-0.5 rounded-md">
                      {step.time}
                    </span>
                    <span className="text-[11px] font-mono font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md uppercase">
                      {step.cue}
                    </span>
                  </div>

                  <span className="text-[11px] text-slate-400 font-mono">
                    Step {idx + 1} of {activeSteps.length}
                  </span>
                </div>

                <div className="text-xs text-slate-700 mb-3 bg-white p-3 rounded-lg border border-slate-200">
                  <span className="font-mono font-bold text-slate-900 uppercase tracking-wider mr-1.5">
                    What to show:
                  </span>
                  <span>{step.action}</span>
                </div>

                <blockquote className="text-sm sm:text-base text-slate-900 font-medium leading-relaxed bg-white p-3.5 rounded-lg border border-slate-200 mb-3">
                  &ldquo;{step.speech}&rdquo;
                </blockquote>

                <div className="text-xs text-slate-600 flex items-start gap-1.5 pt-0.5">
                  <IconLightbulb className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-800">Tip:</strong> {step.directorNote}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
