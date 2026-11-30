export default function CosmicBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* User-provided cosmic galaxy background */}
      <img
        src="/cosmic-bg.jpg"
        alt=""
        className="h-full w-full object-cover object-center opacity-80"
      />
      {/* Subtle dark cosmic vignette so glassmorphism cards and text stay crisp */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050511]/55 via-[#050511]/45 to-[#050511]/85" />
    </div>
  );
}
