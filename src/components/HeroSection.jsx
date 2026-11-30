import { PROFILE } from '../data/portfolioData';
import BentoCard from './BentoCard';
import {
  ArrowUpRightIcon,
  DownloadIcon,
  GitHubIcon,
  HuggingFaceIcon,
  KaggleIcon,
  LinkedInIcon,
  MailIcon,
  SparkleIcon,
  StatIcon,
} from './Icons';
import RobotCanvas from './RobotCanvas';

export default function HeroSection({
  onExploreWork,
  voiceState = 'idle',
  getOutputVolume = null,
}) {
  const socialLinks = [
    {
      name: 'GitHub',
      href: PROFILE.socials.github,
      icon: <GitHubIcon className="h-5 w-5 text-white" />,
    },
    {
      name: 'LinkedIn',
      href: PROFILE.socials.linkedin,
      icon: <LinkedInIcon className="h-5 w-5 text-sky-300" />,
    },
    {
      name: 'Kaggle',
      href: PROFILE.socials.kaggle,
      icon: <KaggleIcon className="h-5 w-5 text-cyan-400" />,
    },
    {
      name: 'Hugging Face',
      href: PROFILE.socials.huggingface,
      icon: <HuggingFaceIcon className="h-5 w-5" />,
    },
    {
      name: 'Email',
      href: PROFILE.socials.email,
      icon: <MailIcon className="h-5 w-5 text-slate-200" />,
    },
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-x-clip pt-28 pb-12 sm:pt-32"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column */}
          <div className="lg:col-span-6">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/35 bg-violet-950/50 px-4 py-1.5 text-xs font-semibold tracking-[0.16em] text-violet-200 uppercase shadow-[0_0_24px_rgba(139,92,246,0.22)] backdrop-blur-md">
              <SparkleIcon className="h-3.5 w-3.5 text-violet-300" />
              <span>{PROFILE.badge}</span>
            </div>

            {/* Hero Headline */}
            <h1 className="mt-6 font-display text-4xl leading-[1.08] font-extrabold tracking-tight text-white sm:text-6xl lg:text-[4rem]">
              <span className="block">{PROFILE.name}</span>
              <span className="mt-1 inline-flex items-center">
                <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-500 bg-clip-text text-transparent">
                  {PROFILE.role}
                </span>
                <span
                  aria-hidden="true"
                  className="ml-2 inline-block h-10 w-1.5 rounded-full bg-amber-400 shadow-[0_0_16px_rgba(251,191,36,0.85)] animate-blink-caret sm:h-12"
                />
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {PROFILE.tagline}
            </p>

            {/* Social Icons (matching screenshot 2) */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.name}
                  title={item.name}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-violet-400/25 bg-[#090818]/75 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/60 hover:shadow-[0_0_24px_rgba(139,92,246,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  {item.icon}
                </a>
              ))}
            </div>

            {/* CTA Buttons (matching screenshot 2) */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex items-center gap-2 rounded-full border border-amber-400/55 bg-gradient-to-r from-amber-500/35 via-fuchsia-600/75 to-violet-600/90 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_28px_rgba(245,158,11,0.28),0_0_36px_rgba(168,85,247,0.4)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_36px_rgba(245,158,11,0.42),0_0_44px_rgba(168,85,247,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer"
              >
                <SparkleIcon className="h-3.5 w-3.5 text-amber-200" />
                <span>Explore My Work</span>
                <ArrowUpRightIcon className="h-4 w-4 text-fuchsia-200" />
              </button>

              <a
                href="/Ramachandra_J_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-[#090818]/80 px-6 py-3 text-sm font-semibold text-slate-100 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/60 hover:bg-[#12102a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer"
              >
                <span>View Resume</span>
                <DownloadIcon className="h-4 w-4 text-slate-300" />
              </a>
            </div>
          </div>

          {/* Right Column: 3D Robot + Floating Holographic Cards */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto h-[380px] w-full max-w-[540px] sm:h-[450px]">
              {/* Soft radial aura behind robot */}
              <div
                className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-violet-600/25 via-indigo-500/15 to-cyan-400/20 blur-3xl"
                aria-hidden="true"
              />

              {/* Subtle orbital ring */}
              <div
                className="pointer-events-none absolute inset-x-4 top-1/2 h-44 -translate-y-1/2 -rotate-12 rounded-[100%] border border-violet-400/25 shadow-[0_0_30px_rgba(139,92,246,0.18)]"
                aria-hidden="true"
              />

              {/* 3D Interactive Robot */}
              <RobotCanvas
                className="relative z-10"
                voiceState={voiceState}
                getOutputVolume={getOutputVolume}
              />

              {/* Floating Holographic Card: Agentic AI */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-8 left-0 z-20 hidden rounded-2xl border border-cyan-400/40 bg-[#0c1229]/75 px-3.5 py-2.5 shadow-[0_0_25px_rgba(34,211,238,0.22)] backdrop-blur-md sm:block animate-float-slow"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-cyan-200">
                  <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                  <span>Agentic AI</span>
                </div>
              </div>

              {/* Floating Holographic Card: RAG */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-16 right-0 z-20 hidden rounded-2xl border border-violet-400/40 bg-[#120e2c]/75 px-3.5 py-2.5 shadow-[0_0_25px_rgba(139,92,246,0.25)] backdrop-blur-md sm:block animate-float-delayed"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-violet-200">
                  <span className="h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_8px_#a78bfa]" />
                  <span>RAG &amp; MCP</span>
                </div>
              </div>

              {/* Floating Holographic Card: Multi-Agent Systems */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-2 bottom-10 z-20 hidden rounded-2xl border border-cyan-400/40 bg-[#0c1229]/75 px-3.5 py-2.5 shadow-[0_0_25px_rgba(34,211,238,0.22)] backdrop-blur-md sm:block animate-float-slow"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-cyan-100">
                  <span className="h-2 w-2 rounded-full bg-fuchsia-400 shadow-[0_0_8px_#e879f9]" />
                  <span>Multi-Agent Systems</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats Bar (Glassmorphism Bento Card) + Focus Tags */}
        <div className="relative z-10 mt-10 space-y-4">
          <BentoCard className="rounded-2xl [&>div]:rounded-[calc(1rem-1px)] [&>div>div:first-child]:rounded-[calc(1rem-1px)]">
            <div className="grid grid-cols-2 divide-y divide-white/10 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              {PROFILE.heroStats.map((stat) => (
                <div key={stat.id} className="flex items-center justify-center gap-3 px-4 py-4">
                  <StatIcon type={stat.icon} className="h-5 w-5 shrink-0" />
                  <span className="text-xs font-semibold text-slate-100 sm:text-sm">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </BentoCard>

          <div className="flex flex-wrap items-center gap-2.5">
            {PROFILE.heroTags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/25 bg-[#090818]/75 px-3.5 py-1.5 text-xs font-medium text-slate-200 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] backdrop-blur-md"
              >
                <SparkleIcon className="h-3 w-3 text-violet-400" />
                <span>{tag}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
