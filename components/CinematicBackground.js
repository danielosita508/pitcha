"use client";

// Bright, cinematic aurora background with sweeping lights, mesh glow and particles
export default function CinematicBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
      {/* Deep Obsidian Canvas */}
      <div className="absolute inset-0 bg-[#030712]" />

      {/* Primary Cyan & Electric Blue Aurora Orb */}
      <div className="absolute -top-[20%] -left-[10%] w-[65vw] h-[65vw] max-w-[900px] max-h-[900px] rounded-full bg-gradient-to-br from-cyan-500/20 via-indigo-600/20 to-transparent blur-[120px] animate-aurora" />

      {/* Vibrant Emerald & Mint Aurora Orb */}
      <div className="absolute top-[30%] -right-[15%] w-[55vw] h-[55vw] max-w-[800px] max-h-[800px] rounded-full bg-gradient-to-bl from-emerald-500/20 via-teal-600/15 to-transparent blur-[130px] animate-aurora [animation-delay:-6s]" />

      {/* Solar Gold & Warm Amber Flare */}
      <div className="absolute top-[65%] -left-[10%] w-[50vw] h-[50vw] max-w-[700px] max-h-[700px] rounded-full bg-gradient-to-tr from-amber-500/15 via-rose-600/10 to-transparent blur-[140px] animate-aurora [animation-delay:-12s]" />

      {/* Center Cinematic Stage Spotlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[90vw] max-w-[1200px] h-[500px] bg-gradient-to-b from-indigo-500/10 via-emerald-500/5 to-transparent blur-[90px]" />

      {/* Subtle Starry Dot Matrix Grid */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />

      {/* Horizontal Film Vignette Shimmer Lines */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#030712] to-transparent" />
    </div>
  );
}
