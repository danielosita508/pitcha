"use client";

// Subtle editorial grid background on crisp light slate canvas (zero visual clutter)
export default function CinematicBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden bg-slate-50" aria-hidden="true">
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-white via-white/80 to-transparent" />
    </div>
  );
}
