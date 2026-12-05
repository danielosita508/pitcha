"use client";

import { IconAlert, IconCheck, IconInfo, IconClose } from "./Icons";

// Accessible Toast notification with crisp vector icons
export default function Toast({ message, type = "error", onClose }) {
  if (!message) return null;

  let badgeBorder = "border-rose-200";
  let iconBg = "bg-rose-50 text-rose-600 border-rose-200";
  let Icon = IconAlert;

  if (type === "success") {
    badgeBorder = "border-emerald-200";
    iconBg = "bg-emerald-50 text-emerald-700 border-emerald-200";
    Icon = IconCheck;
  } else if (type === "info") {
    badgeBorder = "border-slate-300";
    iconBg = "bg-slate-100 text-slate-700 border-slate-200";
    Icon = IconInfo;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-4 inset-x-4 sm:top-5 sm:inset-x-auto sm:right-6 z-50 max-w-sm w-full animate-fadeIn"
    >
      <div
        className={`p-3.5 rounded-xl shadow-lg flex items-start gap-3 border bg-white text-slate-900 ${badgeBorder}`}
      >
        <span className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 ${iconBg}`}>
          <Icon className="w-4 h-4" />
        </span>

        <div className="flex-1 text-xs sm:text-sm leading-relaxed text-slate-700 font-medium">
          {message}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="w-8 h-8 -mr-1 -mt-1 flex items-center justify-center text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition cursor-pointer"
        >
          <IconClose className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
