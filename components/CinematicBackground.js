"use client";

// Clean, bright white background with soft luminous pastel ambient gradients and subtle dot matrix
export default function CinematicBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden bg-white">
      {/* Pure White Base Canvas */}
      <div className="absolute inset-0 bg-white" />

      {/* Soft Pastel Cyan Aurora Orb */}
      <div className="absolute -top-[15%] -left-[10%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full bg-gradient-to-br from-cyan-200/50 via-indigo-100/40 to-transparent blur-[110px] animate-aurora" />

      {/* Luminous Mint & Emerald Aurora Orb */}
      <div className="absolute top-[25%] -right-[15%] w-[55vw] h-[55vw] max-w-[750px] max-h-[750px] rounded-full bg-gradient-to-bl from-emerald-200/45 via-teal-100/35 to-transparent blur-[120px] animate-aurora [animation-delay:-6s]" />

      {/* Soft Warm Amber Flare */}
      <div className="absolute top-[60%] -left-[10%] w-[50vw] h-[50vw] max-w-[650px] max-h-[650px] rounded-full bg-gradient-to-tr from-amber-200/35 via-rose-100/25 to-transparent blur-[130px] animate-aurora [animation-delay:-12s]" />

      {/* Top Center Subtle Spotlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[85vw] max-w-[1100px] h-[400px] bg-gradient-to-b from-indigo-100/40 via-emerald-100/20 to-transparent blur-[80px]" />

      {/* Subtle Clean Slate Dot Matrix Grid */}
      <div
        className="absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage: `radial-gradient(rgba(148, 163, 184, 0.35) 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
      />

      {/* Horizontal Subtle Accent Line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
    </div>
  );
}
