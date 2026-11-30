export function AtomLogoIcon({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="atomGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="50%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
      </defs>
      <ellipse
        cx="24"
        cy="24"
        rx="18"
        ry="7.5"
        transform="rotate(35 24 24)"
        stroke="url(#atomGrad1)"
        strokeWidth="2.4"
      />
      <ellipse
        cx="24"
        cy="24"
        rx="18"
        ry="7.5"
        transform="rotate(-35 24 24)"
        stroke="url(#atomGrad1)"
        strokeWidth="2.4"
      />
      <circle cx="24" cy="24" r="4.2" fill="#22d3ee" />
    </svg>
  );
}

export function GitHubIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function LinkedInIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function KaggleIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.825 23.859c-.022.092-.117.141-.281.141h-3.139c-.187 0-.351-.082-.492-.248l-5.178-6.589-1.448 1.374v5.111c0 .235-.117.352-.351.352H5.505c-.236 0-.354-.117-.354-.352V.353c0-.233.118-.353.354-.353h2.431c.234 0 .351.12.351.353v14.343l6.203-6.272c.165-.165.33-.246.495-.246h3.239c.144 0 .236.06.285.18.046.149.034.255-.036.315l-6.555 6.344 6.836 8.507c.095.104.117.208.07.334z" />
    </svg>
  );
}

export function HuggingFaceIcon({ className = 'w-5 h-5' }) {
  return (
    <span
      className={`inline-flex items-center justify-center text-[20px] leading-none select-none ${className}`}
      aria-hidden="true"
    >
      🤗
    </span>
  );
}

export function MailIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function SparkleIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" />
    </svg>
  );
}

export function ArrowUpRightIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

export function DownloadIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 4v12m0 0-4-4m4 4 4-4M4 19h16" />
    </svg>
  );
}

export function StatIcon({ type, className = 'w-5 h-5' }) {
  switch (type) {
    case 'graduation':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M22 10 12 5 2 10l10 5 10-5Z" fill="#a855f7" stroke="#d8b4fe" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M6 12.5V17c0 1.66 2.69 3 6 3s6-1.34 6-3v-4.5" stroke="#c084fc" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'calendar':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#fb923c" strokeWidth="1.9" className={className} aria-hidden="true">
          <rect x="3" y="5" width="18" height="16" rx="2.5" />
          <path d="M16 3v4M8 3v4M3 10h18" strokeLinecap="round" />
          <circle cx="8" cy="14" r="1" fill="#fb923c" />
          <circle cx="12" cy="14" r="1" fill="#f472b6" />
          <circle cx="16" cy="14" r="1" fill="#fb923c" />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="1.9" className={className} aria-hidden="true">
          <path
            d="m12 3 2.8 5.68 6.27.91-4.53 4.42 1.07 6.24L12 17.3l-5.61 2.95 1.07-6.24L2.93 9.59l6.27-.91L12 3Z"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"
            fill="#ec4899"
            fillOpacity="0.25"
            stroke="#f472b6"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function OracleLogo({ className = 'h-12 w-12' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#180b14" />
      <rect
        x="10"
        y="22"
        width="44"
        height="20"
        rx="10"
        fill="none"
        stroke="#F80000"
        strokeWidth="4.5"
      />
      <text
        x="32"
        y="53"
        textAnchor="middle"
        fill="#fca5a5"
        fontSize="7.5"
        fontWeight="700"
        fontFamily="sans-serif"
        letterSpacing="1"
      >
        ORACLE
      </text>
    </svg>
  );
}

export function NptelLogo({ className = 'h-12 w-12' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#0d162e" />
      <circle cx="32" cy="24" r="12" fill="none" stroke="#f59e0b" strokeWidth="2.4" />
      <path d="M25 24l7-6 7 6-7 6-7-6Z" fill="#38bdf8" />
      <text
        x="32"
        y="51"
        textAnchor="middle"
        fill="#fcd34d"
        fontSize="9.5"
        fontWeight="800"
        fontFamily="sans-serif"
        letterSpacing="1"
      >
        NPTEL
      </text>
    </svg>
  );
}

export function CourseraLogo({ className = 'h-12 w-12' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#081833" />
      <path
        d="M41.5 34.5a11 11 0 1 1 0-13"
        fill="none"
        stroke="#0056D2"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <path
        d="M41.5 34.5a11 11 0 1 1 0-13"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <text
        x="32"
        y="53"
        textAnchor="middle"
        fill="#93c5fd"
        fontSize="7.2"
        fontWeight="700"
        fontFamily="sans-serif"
        letterSpacing="0.6"
      >
        COURSERA
      </text>
    </svg>
  );
}
