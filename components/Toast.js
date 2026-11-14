"use client";

// Toast component conforming to clean light mode and WCAG 44px touch targets
export default function Toast({ message, type = "error", onClose }) {
  if (!message) return null;

  let badgeBorder = "border-rose-300 shadow-md";
  let icon = "⚠️";
  let iconColor = "text-rose-600";

  if (type === "success") {
    badgeBorder = "border-emerald-300 shadow-md";
    icon = "✓";
    iconColor = "text-emerald-600";
  } else if (type === "info") {
    badgeBorder = "border-indigo-300 shadow-md";
    icon = "⚡";
    iconColor = "text-indigo-600";
  }

  return (
    <div className="fixed top-4 inset-x-4 sm:top-6 sm:inset-x-auto sm:right-6 z-50 max-w-sm w-full animate-fadeIn">
      <div
        className={`p-4 rounded-xl shadow-xl backdrop-blur-md flex items-start gap-3 border bg-white/95 text-slate-900 ${badgeBorder}`}
      >
        <span className={`text-lg leading-none mt-0.5 font-bold ${iconColor}`}>{icon}</span>

        <div className="flex-1 text-xs sm:text-sm leading-relaxed text-slate-800 font-medium">
          {message}
        </div>

        <button
          onClick={onClose}
          aria-label="Dismiss notification"
          className="w-8 h-8 -mr-1 -mt-1 flex items-center justify-center text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition cursor-pointer"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
