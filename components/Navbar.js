"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { usePitcha } from "./PitchaContext";
import { MARKETS } from "@/lib/markets";
import {
  IconBrandMark,
  IconLightbulb,
  IconTrendingUp,
  IconMessageCircle,
  IconPresentation,
  IconChevron,
} from "./Icons";

const NAV_ITEMS = [
  { href: "/", label: "Home", badgeKey: null, Icon: null },
  { href: "/xray", label: "Idea Check", badgeKey: "xray", Icon: IconLightbulb },
  { href: "/financials", label: "Money Plan", badgeKey: "financials", Icon: IconTrendingUp },
  { href: "/judges", label: "Advisors", badgeKey: "judges", Icon: IconMessageCircle },
  { href: "/stage", label: "Pitch & Slides", badgeKey: "stage", Icon: IconPresentation },
];

export default function Navbar() {
  const pathname = usePathname();
  const {
    idea,
    market,
    setMarket,
    xrayResult,
    savedJudgeData,
    savedDemoScript,
    resetWorkspace,
  } = usePitcha();

  function isDone(badgeKey) {
    if (badgeKey === "xray" && xrayResult) return true;
    if (badgeKey === "financials" && xrayResult?.financialModel) return true;
    if (badgeKey === "judges" && savedJudgeData?.scoreResult) return true;
    if (badgeKey === "stage" && savedDemoScript?.steps) return true;
    return false;
  }

  return (
    <header className="w-full border-b border-slate-200 bg-white/95 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="h-16 flex items-center justify-between gap-4">
          {/* Structured Brand Identity */}
          <Link href="/" className="group flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-lg bg-slate-900 text-white flex items-center justify-center shadow-xs group-hover:bg-slate-800 transition-colors">
              <IconBrandMark className="w-4.5 h-4.5 text-emerald-400" />
            </div>

            <div className="flex flex-col">
              <span className="font-outfit text-lg font-extrabold tracking-tight text-slate-900 leading-none">
                Pitcha
              </span>
              <span className="text-[10px] font-mono text-slate-500 tracking-wider uppercase mt-0.5 hidden sm:block">
                Business Growth
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Tabs */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1 bg-slate-100/90 p-1 rounded-xl border border-slate-200/80">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              const completed = isDone(item.badgeKey);
              const ItemIcon = item.Icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-1.5 rounded-lg text-xs font-outfit font-semibold transition-all flex items-center gap-1.5 ${
                    isActive
                      ? "bg-white text-slate-900 shadow-xs border border-slate-200"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white/60 border border-transparent"
                  }`}
                >
                  {ItemIcon && <ItemIcon className="w-3.5 h-3.5 opacity-75" />}
                  <span>{item.label}</span>
                  {completed && (
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-emerald-600"
                      title="Completed"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Market Selector + New Idea */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="relative flex items-center">
              <select
                aria-label="Select target market"
                value={market}
                onChange={(e) => setMarket(e.target.value)}
                className="appearance-none bg-white hover:bg-slate-50 border border-slate-200 rounded-lg pl-3 pr-8 py-1.5 min-h-[36px] text-xs font-medium text-slate-700 cursor-pointer focus:outline-none focus:border-slate-400 transition"
              >
                {Object.values(MARKETS).map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.code || m.flag} · {m.name}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-2.5 text-slate-400">
                <IconChevron className="w-3.5 h-3.5" />
              </span>
            </div>

            {(idea || xrayResult) && (
              <button
                type="button"
                onClick={resetWorkspace}
                title="Clear current idea and start fresh"
                className="px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-outfit font-semibold text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-200 transition cursor-pointer"
              >
                New Idea
              </button>
            )}
          </div>
        </div>

        {/* Mobile Navigation Rail */}
        <nav aria-label="Mobile navigation" className="flex md:hidden items-center gap-1.5 overflow-x-auto pb-2.5 pt-0.5 no-scrollbar">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            const completed = isDone(item.badgeKey);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-outfit font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 shrink-0 ${
                  isActive
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-600 hover:text-slate-900"
                }`}
              >
                <span>{item.label}</span>
                {completed && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
