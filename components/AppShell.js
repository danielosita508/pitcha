"use client";

import Link from "next/link";
import { usePitcha } from "./PitchaContext";
import Navbar from "./Navbar";
import CinematicBackground from "./CinematicBackground";
import Toast from "./Toast";

export default function AppShell({ children }) {
  const { mounted, toast, dismissToast } = usePitcha();

  if (!mounted) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-500 flex items-center justify-center font-mono text-xs">
        Loading workspace...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-emerald-100 selection:text-emerald-900 relative overflow-x-clip">
      <CinematicBackground />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={dismissToast}
        />
      )}

      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 flex flex-col gap-8 relative z-10">
        {children}
      </main>

      <footer className="w-full border-t border-slate-200 bg-white py-6 px-4 text-xs text-slate-500 relative z-10 mt-10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-outfit font-bold text-slate-900">Pitcha</span>
            <span className="text-slate-300">/</span>
            <span>Business Growth &amp; Idea Expansion</span>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 text-slate-600 font-medium">
            <Link href="/" className="hover:text-slate-900 transition">Home</Link>
            <Link href="/xray" className="hover:text-slate-900 transition">Idea Check</Link>
            <Link href="/financials" className="hover:text-slate-900 transition">Money Plan</Link>
            <Link href="/judges" className="hover:text-slate-900 transition">Advisors</Link>
            <Link href="/stage" className="hover:text-slate-900 transition">Pitch &amp; Slides</Link>
          </nav>
          <span className="font-mono text-[11px] text-slate-400">Powered by Gemini AI</span>
        </div>
      </footer>
    </div>
  );
}
