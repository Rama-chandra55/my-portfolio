export function ClassPilotArtwork() {
  return (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl border border-violet-400/20 bg-gradient-to-br from-[#0d0c24] via-[#090818] to-[#110c2a] sm:h-full sm:min-h-[188px]">
      {/* Glowing radial backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_65%,rgba(34,211,238,0.28),rgba(139,92,246,0.18)_45%,transparent_75%)]"
        aria-hidden="true"
      />

      <svg viewBox="0 0 220 190" className="relative z-10 h-40 w-44 drop-shadow-[0_12px_28px_rgba(34,211,238,0.25)]" aria-hidden="true">
        <defs>
          <linearGradient id="cpPedestal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="cpBoard" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>
          <linearGradient id="cpFrame" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        {/* Orbital rings */}
        <ellipse cx="110" cy="144" rx="76" ry="20" fill="none" stroke="#8b5cf6" strokeOpacity="0.45" strokeWidth="1.5" />
        <ellipse cx="110" cy="144" rx="58" ry="14" fill="none" stroke="#22d3ee" strokeOpacity="0.65" strokeWidth="1.5" />

        {/* Glowing pedestal */}
        <polygon points="62,140 110,124 158,140 110,156" fill="url(#cpPedestal)" fillOpacity="0.35" stroke="#67e8f9" strokeWidth="1.5" />
        <polygon points="62,140 110,156 110,168 62,152" fill="#312e81" fillOpacity="0.7" />
        <polygon points="158,140 110,156 110,168 158,152" fill="#1e1b4b" fillOpacity="0.8" />

        {/* Floating mini UI cards */}
        <rect x="18" y="48" width="38" height="44" rx="6" fill="#0f172a" fillOpacity="0.85" stroke="#38bdf8" strokeOpacity="0.6" strokeWidth="1.2" />
        <line x1="25" y1="60" x2="49" y2="60" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
        <line x1="25" y1="69" x2="45" y2="69" stroke="#818cf8" strokeWidth="2" strokeLinecap="round" />
        <line x1="25" y1="78" x2="40" y2="78" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />

        <rect x="164" y="34" width="38" height="46" rx="6" fill="#0f172a" fillOpacity="0.85" stroke="#a78bfa" strokeOpacity="0.6" strokeWidth="1.2" />
        <line x1="171" y1="46" x2="195" y2="46" stroke="#c084fc" strokeWidth="2" strokeLinecap="round" />
        <line x1="171" y1="55" x2="190" y2="55" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
        <line x1="171" y1="64" x2="186" y2="64" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />

        {/* Google Classroom-inspired board */}
        <rect x="64" y="34" width="92" height="72" rx="10" fill="url(#cpFrame)" />
        <rect x="70" y="40" width="80" height="60" rx="6" fill="url(#cpBoard)" />

        {/* Classroom people silhouettes */}
        <circle cx="110" cy="63" r="7.5" fill="#ffffff" />
        <path d="M97 82c0-6.5 5.8-10.5 13-10.5s13 4 13 10.5" fill="#ffffff" />
        <circle cx="91" cy="67" r="5" fill="#dcfce7" fillOpacity="0.9" />
        <path d="M82 82c0-4.5 4-7.5 9-7.5" stroke="#dcfce7" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="129" cy="67" r="5" fill="#dcfce7" fillOpacity="0.9" />
        <path d="M138 82c0-4.5-4-7.5-9-7.5" stroke="#dcfce7" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function HireFlowArtwork() {
  return (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl border border-violet-400/20 bg-gradient-to-br from-[#0d0c24] via-[#090818] to-[#150c2b] sm:h-full sm:min-h-[188px]">
      {/* Glowing radial backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(168,85,247,0.32),rgba(59,130,246,0.16)_48%,transparent_76%)]"
        aria-hidden="true"
      />

      <svg viewBox="0 0 220 190" className="relative z-10 h-40 w-44 drop-shadow-[0_12px_28px_rgba(168,85,247,0.3)]" aria-hidden="true">
        <defs>
          <linearGradient id="hfDoc" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#c7d2fe" />
          </linearGradient>
          <linearGradient id="hfLens" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.55" />
          </linearGradient>
        </defs>

        {/* Glowing neon ring base */}
        <ellipse cx="110" cy="146" rx="74" ry="18" fill="none" stroke="#c084fc" strokeOpacity="0.7" strokeWidth="2.5" />
        <ellipse cx="110" cy="146" rx="54" ry="12" fill="none" stroke="#38bdf8" strokeOpacity="0.7" strokeWidth="1.5" />

        {/* Back floating card */}
        <rect x="26" y="42" width="38" height="52" rx="7" fill="#1e1b4b" fillOpacity="0.8" stroke="#8b5cf6" strokeOpacity="0.6" strokeWidth="1.3" />
        <path d="M35 60h20M35 70h15M35 80h18" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" />

        {/* Main Resume Document */}
        <rect x="66" y="26" width="84" height="108" rx="9" fill="url(#hfDoc)" />
        {/* Profile avatar on resume */}
        <circle cx="86" cy="48" r="8" fill="#6366f1" />
        <rect x="100" y="42" width="36" height="5" rx="2.5" fill="#6366f1" />
        <rect x="100" y="51" width="26" height="4" rx="2" fill="#94a3b8" />
        {/* Resume lines */}
        <rect x="78" y="68" width="58" height="4.5" rx="2.2" fill="#64748b" />
        <rect x="78" y="78" width="48" height="4.5" rx="2.2" fill="#94a3b8" />
        <rect x="78" y="88" width="54" height="4.5" rx="2.2" fill="#94a3b8" />
        <rect x="78" y="102" width="40" height="4.5" rx="2.2" fill="#6366f1" />
        <rect x="78" y="112" width="52" height="4.5" rx="2.2" fill="#cbd5e1" />

        {/* Magnifying glass */}
        <circle cx="144" cy="84" r="24" fill="url(#hfLens)" stroke="#67e8f9" strokeWidth="3.5" />
        <line x1="161" y1="101" x2="180" y2="124" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />
        <line x1="161" y1="101" x2="180" y2="124" stroke="#e2e8f0" strokeWidth="2.5" strokeLinecap="round" />

        {/* AI Badge */}
        <rect x="166" y="60" width="34" height="24" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
        <text x="183" y="76" textAnchor="middle" fill="#38bdf8" fontSize="11" fontWeight="700" fontFamily="monospace">
          AI
        </text>
      </svg>
    </div>
  );
}
