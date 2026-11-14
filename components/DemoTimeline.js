"use client";

import { useState } from "react";
import LockOverlay from "./LockOverlay";

export default function DemoTimeline({
  idea,
  isPro,
  onUpgradeClick,
  savedDemoScript,
  onSaveDemoScript,
  market = "nigeria",
}) {
  const [demoScript, setDemoScript] = useState(savedDemoScript || null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Default preview demo steps for when script isn't loaded yet
  const previewSteps = [
    {
      time: "00:00 - 00:30",
      cue: "[HOOK & STAGE ENTRY]",
      action: "Stand center stage, make eye contact, hold up phone showing mobile interface.",
      speech: "70% of market traders in Lagos lose up to 15% of revenue simply because inventory tracking is trapped on torn paper receipts. We built Pitcha to fix that in 5 seconds.",
      directorNote: "Speak slowly, don't rush. Let the opening statistic land before tapping the screen.",
    },
    {
      time: "00:30 - 01:15",
      cue: "[LIVE PRODUCT DEMO]",
      action: "Screen share live phone view. Speak a 5-second voice note into WhatsApp.",
      speech: "Watch this. The vendor speaks: 'Sold 3 bags of rice to Mama Chidi, ₦150k paid, ₦50k credit'. Instantly, the ledger balances, sends an SMS receipt, and updates inventory.",
      directorNote: "Pause after the AI generates the receipt so judges hear the confirmation chime.",
    },
    {
      time: "01:15 - 02:00",
      cue: "[BUSINESS MODEL & TRACTION]",
      action: "Switch slide to traction metrics: 450 beta vendors, ₦18M processed.",
      speech: "In 3 weeks in Yaba, 450 vendors logged ₦18 million in transactions. We take 0.5% per digital invoice with instant settlement on Stellar Testnet.",
      directorNote: "Point directly at the unit economics metric on the slide.",
    },
    {
      time: "02:00 - 02:45",
      cue: "[DEFENSIBILITY & ROADMAP]",
      action: "Show the offline-sync architecture slide. Emphasize SMS & USSD fallback.",
      speech: "Unlike foreign SaaS tools, our proprietary compression runs over 2G edge networks and syncs automatically when signal returns.",
      directorNote: "Tone must shift to high confidence and technical rigor.",
    },
    {
      time: "02:45 - 03:00",
      cue: "[THE ASK & CLOSE]",
      action: "Display contact info and hackathon demo QR code. Smile and bow.",
      speech: "We are Pitcha. We are digitizing informal African commerce. Join us or judge us — thank you!",
      directorNote: "Hold the final pose for 3 seconds while applause starts.",
    },
  ];

  async function handleGenerateDemoScript() {
    if (!idea || idea.trim().length < 10) {
      setError("Please input a valid startup idea with at least 10 characters above.");
      return;
    }

    if (!isPro) {
      onUpgradeClick();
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
        throw new Error(data.error || "Failed to generate stage demo script.");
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
    <section className="w-full flex flex-col gap-6 pt-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xl sm:text-2xl font-black text-slate-900">
              🎬 Second-by-Second Stage Demo Script
            </span>
            <span className="text-xs bg-amber-50 text-amber-800 border border-amber-300 px-2.5 py-0.5 rounded-full font-bold">
              Pro Feature
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Complete 3-minute stage choreography: presenter actions, exact spoken words, and vocal coaching cues.
          </p>
        </div>

        {isPro && (
          <button
            onClick={handleGenerateDemoScript}
            disabled={loading}
            className="px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-3.5 w-3.5 text-white" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                <span>Choreographing Stage Demo...</span>
              </>
            ) : (
              <>
                <span>{demoScript ? "Regenerate Demo Script" : "Generate Demo Script"}</span>
                <span>⏱️</span>
              </>
            )}
          </button>
        )}
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-300 text-rose-800 text-xs sm:text-sm shadow-xs">
          ⚠️ {error}
        </div>
      )}

      {/* Timeline Container */}
      <div className="relative bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm overflow-hidden">
        {/* If Free user, overlay lock */}
        {!isPro && (
          <LockOverlay
            title="Unlock Second-by-Second Demo Script"
            subtitle="Upgrade to Pro with Pollar to generate a bespoke 3-minute stage presentation script with director cues and vocal guidance."
            onUpgradeClick={onUpgradeClick}
            badgeText="Pro Only"
          />
        )}

        {/* Duration / Hook Summary */}
        <div className="mb-8 p-4 bg-slate-50 border border-slate-200 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-2">
            <span className="text-lg">🎯</span>
            <span className="text-xs sm:text-sm text-slate-700">
              <strong>Target Duration:</strong> 3 Minutes (180 Seconds) • High-Impact Hackathon Presentation
            </span>
          </div>
          {demoScript?.openingHook && (
            <span className="text-xs text-emerald-800 font-semibold italic">
              Hook: &ldquo;{demoScript.openingHook}&rdquo;
            </span>
          )}
        </div>

        {/* Vertical Timeline Rail */}
        <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-200 space-y-8 sm:space-y-10 my-4">
          {activeSteps.map((step, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline Node Bead */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-white border-2 border-emerald-500 shadow-xs flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              </div>

              {/* Step Card Content */}
              <div className="bg-slate-50/80 border border-slate-200 rounded-xl p-5 hover:border-slate-300 transition shadow-xs">
                {/* Meta Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-amber-800 bg-amber-50 border border-amber-300 px-2.5 py-0.5 rounded-md">
                      ⏱️ {step.time}
                    </span>
                    <span className="text-[11px] font-bold text-indigo-800 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-md uppercase">
                      {step.cue}
                    </span>
                  </div>

                  <span className="text-[10px] text-slate-500 font-mono">
                    Step {idx + 1} of {activeSteps.length}
                  </span>
                </div>

                {/* Physical Action Cue */}
                <div className="text-xs text-slate-700 mb-3 flex items-start gap-2 bg-white p-2.5 rounded-lg border border-slate-200">
                  <span className="text-slate-900 font-bold">🎬 STAGE ACTION:</span>
                  <span className="text-slate-700">{step.action}</span>
                </div>

                {/* Spoken Word Lines */}
                <div className="text-sm sm:text-base text-slate-900 font-medium leading-relaxed italic bg-white p-3.5 rounded-xl border border-slate-200 mb-3 shadow-xs">
                  &ldquo;{step.speech}&rdquo;
                </div>

                {/* Director Coaching Note */}
                <div className="text-xs text-emerald-800 flex items-start gap-1.5 pt-1">
                  <span>💡</span>
                  <span>
                    <strong>Pitch Coach Note:</strong> {step.directorNote}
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
