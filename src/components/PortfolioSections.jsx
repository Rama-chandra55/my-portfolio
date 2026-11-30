import emailjs from '@emailjs/browser';
import { useState } from 'react';
import {
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  WORK_EXPERIENCE,
} from '../data/portfolioData';
import BentoCard from './BentoCard';
import GitHubActivitySection from './GitHubActivitySection';
import {
  ArrowUpRightIcon,
  GitHubIcon,
  HuggingFaceIcon,
  KaggleIcon,
  LinkedInIcon,
  MailIcon,
  SparkleIcon,
} from './Icons';
import OrbitVoiceSection from './OrbitVoiceSection';
import { ClassPilotArtwork, HireFlowArtwork } from './ProjectThumbnails';
import ScrollReveal from './ScrollReveal';

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-10 max-w-2xl">
      <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-950/40 px-3.5 py-1 text-xs font-semibold tracking-widest text-cyan-300 uppercase backdrop-blur-md">
        <SparkleIcon className="h-3 w-3 text-violet-400" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-lg leading-relaxed text-slate-300 sm:text-xl">{subtitle}</p>
      )}
    </div>
  );
}

export default function PortfolioSections({ onVoiceStateChange, onRegisterVolumeReader }) {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedMessage = formState.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus('error');
      setFeedbackMessage('Please fill in your name, email, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus('error');
      setFeedbackMessage('Please enter a valid email address.');
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus('error');
      setFeedbackMessage('Email service is not configured. Please check environment variables.');
      return;
    }

    setStatus('sending');
    setFeedbackMessage('');

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
        },
        { publicKey }
      );
      setStatus('success');
      setFeedbackMessage('Message sent successfully! Thank you for reaching out.');
      setFormState({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus('error');
      setFeedbackMessage(
        err?.text || err?.message || 'Failed to send message. Please try again later.'
      );
    }
  };

  const skillTagStyles = {
    violet:
      'border-violet-400/40 bg-violet-500/12 text-violet-100 shadow-[0_0_12px_rgba(139,92,246,0.22)] hover:border-violet-300/75 hover:shadow-[0_0_18px_rgba(139,92,246,0.45)]',
    cyan:
      'border-cyan-400/40 bg-cyan-500/12 text-cyan-100 shadow-[0_0_12px_rgba(34,211,238,0.2)] hover:border-cyan-300/75 hover:shadow-[0_0_18px_rgba(34,211,238,0.45)]',
    pink:
      'border-fuchsia-400/40 bg-fuchsia-500/12 text-fuchsia-100 shadow-[0_0_12px_rgba(236,72,153,0.2)] hover:border-fuchsia-300/75 hover:shadow-[0_0_18px_rgba(236,72,153,0.45)]',
    indigo:
      'border-indigo-400/40 bg-indigo-500/12 text-indigo-100 shadow-[0_0_12px_rgba(99,102,241,0.22)] hover:border-indigo-300/75 hover:shadow-[0_0_18px_rgba(99,102,241,0.45)]',
  };

  return (
    <div className="relative z-10 mx-auto max-w-7xl space-y-28 px-4 py-20 sm:px-6 lg:px-8">
      {/* 2. ABOUT SECTION (Glassmorphism Bento Cards) */}
      <ScrollReveal>
        <section id="about" className="scroll-mt-28">
        <SectionHeading
          eyebrow="About"
          title="Engineering Reliable Agentic AI Systems"
          subtitle="Bridging LLM reasoning, Model Context Protocol (MCP) tooling, and production-grade backend engineering."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <BentoCard className="lg:col-span-7">
            <div className="p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-white">
                Professional Summary
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-slate-300">
                {PROFILE.summary}
              </p>
              <div className="mt-6 flex flex-wrap gap-3 text-base text-slate-300">
                <span className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5">
                  📍 {PROFILE.location}
                </span>
                <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 text-cyan-200">
                  Open to AI/ML Internships
                </span>
              </div>
            </div>
          </BentoCard>

          <BentoCard className="lg:col-span-5">
            <div className="p-6 sm:p-8">
              <span className="text-sm font-bold tracking-widest text-cyan-300 uppercase">
                Education
              </span>
              <h3 className="mt-2 font-display text-xl font-bold text-white">
                {EDUCATION.degree}
              </h3>
              <p className="mt-1.5 text-base text-slate-300">{EDUCATION.institution}</p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
                  <div className="text-sm text-slate-400">Timeline</div>
                  <div className="mt-1 text-base font-semibold text-white">{EDUCATION.period}</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
                  <div className="text-sm text-slate-400">CGPA</div>
                  <div className="mt-1 text-base font-semibold text-cyan-300">{EDUCATION.cgpa}</div>
                </div>
              </div>
            </div>
          </BentoCard>
        </div>
        </section>
      </ScrollReveal>

      {/* 3. SKILLS SECTION (Glassmorphism Bento Cards) */}
      <ScrollReveal>
        <section id="skills" className="scroll-mt-28">
        <SectionHeading
          eyebrow="Skills"
          title="Technical Arsenal"
          subtitle="Core frameworks, protocols, and infrastructure I use to build and ship AI applications."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {SKILL_CATEGORIES.map((category) => (
            <BentoCard key={category.title}>
              <div className="p-6">
                <h3 className="font-display text-lg font-bold text-white">{category.title}</h3>
                <div className="mt-4 flex flex-wrap gap-3">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-full border px-4 py-2 text-base font-medium transition duration-200 ${
                        skillTagStyles[category.accent] || skillTagStyles.violet
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </BentoCard>
          ))}
        </div>
        </section>
      </ScrollReveal>

      {/* 4. WORK SECTION */}
      <ScrollReveal>
        <section id="work" className="scroll-mt-28">
        <SectionHeading
          eyebrow="Work"
          title="Professional Experience"
          subtitle="Hands-on industry experience building LLM-powered agent workflows."
        />

        <div className="space-y-6">
          {WORK_EXPERIENCE.map((job) => (
            <BentoCard key={`${job.role}-${job.company}`} as="article">
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white">{job.role}</h3>
                    <p className="mt-1 text-lg font-medium text-cyan-300">
                      {job.company} • {job.location}
                    </p>
                  </div>
                  <span className="rounded-full border border-violet-400/35 bg-violet-500/15 px-4 py-1.5 text-base font-semibold text-violet-200">
                    {job.period}
                  </span>
                </div>

                <ul className="mt-5 space-y-3 text-lg leading-relaxed text-slate-300">
                  {job.highlights.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-cyan-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {job.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-cyan-400/25 bg-cyan-500/10 px-4 py-1.5 text-base font-medium text-cyan-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </BentoCard>
          ))}
        </div>
        </section>
      </ScrollReveal>

      {/* 5. PROJECTS SECTION (Matching Screenshot 3) */}
      <ScrollReveal>
        <section id="projects" className="scroll-mt-28">
        <SectionHeading
          eyebrow="Projects"
          title="Featured AI Systems"
          subtitle="Production-minded architectures built with FastMCP, OAuth 2.1, Gemini API, and n8n."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {PROJECTS.map((project) => (
            <BentoCard key={project.id} as="article">
              <div className="grid h-full gap-5 p-4 sm:grid-cols-12 sm:items-stretch sm:p-5">
                {/* Left Thumbnail Artwork */}
                <div className="sm:col-span-5">
                  {project.id === 'classpilot-ai' ? (
                    <ClassPilotArtwork />
                  ) : (
                    <HireFlowArtwork />
                  )}
                </div>

                {/* Right Details */}
                <div className="flex flex-col justify-between py-1 sm:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-xl font-bold text-white">
                        {project.title}
                      </h3>
                      <span className="rounded-full border border-violet-400/35 bg-violet-500/15 px-3 py-0.5 text-xs font-semibold tracking-wider text-violet-200 uppercase">
                        {project.badge}
                      </span>
                    </div>

                    <p className="mt-2.5 text-base leading-relaxed text-slate-300 sm:text-lg">
                      {project.shortDesc}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.cardStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-sm font-medium text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Action Row (Substantial Real Buttons + Live URLs) */}
                  <div className="mt-6 flex items-center justify-between gap-3 pt-2">
                    <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border-2 border-violet-400/60 bg-violet-500/20 px-4 py-2 text-violet-100 shadow-[0_0_18px_rgba(139,92,246,0.28)] transition hover:-translate-y-0.5 hover:border-violet-300 hover:bg-violet-500/30"
                      >
                        <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                        <span>Live</span>
                        <ArrowUpRightIcon className="h-4 w-4" />
                      </a>

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border-2 border-white/25 bg-white/[0.06] px-4 py-2 text-white transition hover:-translate-y-0.5 hover:border-cyan-400/60 hover:bg-white/[0.12]"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>GitHub</span>
                        <ArrowUpRightIcon className="h-4 w-4" />
                      </a>
                    </div>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.title} live app`}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-600/90 text-white shadow-[0_0_20px_rgba(139,92,246,0.45)] transition hover:scale-105 hover:bg-violet-500"
                    >
                      <svg
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4"
                        aria-hidden="true"
                      >
                        <path d="M4 10h12M11 5l5 5-5 5" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </BentoCard>
          ))}
        </div>

          {/* Certifications inside Projects section */}
          <div className="mt-16">
            <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Certifications
            </h3>
            <p className="mt-2 mb-8 text-lg text-slate-300">
              Verified credentials in Agentic AI, Large Language Models, and Machine Learning.
            </p>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {CERTIFICATIONS.map((cert) => (
                <BentoCard key={cert.title}>
                  <div className="flex h-full flex-col overflow-hidden">
                    {/* Certificate Cover Image (unclipped, balanced scale) */}
                    <div className="relative flex h-40 w-full items-center justify-center overflow-hidden border-b border-white/10 bg-white p-5">
                      <img
                        src={cert.image}
                        alt={`${cert.issuer} logo`}
                        className={`max-h-full max-w-full object-contain ${
                          cert.issuer.includes('Oracle')
                            ? 'scale-[1.45]'
                            : cert.issuer.includes('Coursera')
                              ? 'scale-[1.3]'
                              : ''
                        }`}
                      />
                    </div>

                    {/* Certificate Details */}
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-sm font-semibold text-cyan-300">
                            {cert.date}
                          </span>
                          <span className="rounded-full border border-violet-400/30 bg-violet-500/15 px-3 py-1 text-sm font-medium text-violet-200">
                            {cert.detail}
                          </span>
                        </div>

                        <h4 className="mt-3 font-display text-xl font-bold text-white">
                          {cert.title}
                        </h4>
                        <p className="mt-1 text-base text-slate-300">{cert.issuer}</p>
                      </div>

                      {/* View Credentials Button */}
                      <div className="mt-5 pt-2">
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 px-4 py-3 text-base font-semibold text-white shadow-[0_0_20px_rgba(139,92,246,0.35)] transition hover:brightness-110"
                        >
                          <span>View Credentials</span>
                          <ArrowUpRightIcon className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </BentoCard>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* 6. ACTIVITY SECTION: Dynamic GitHub Activity */}
      <GitHubActivitySection />

      {/* 7. CONTACT SECTION (Matching Screenshot 4) */}
      <ScrollReveal>
        <section id="contact" className="scroll-mt-28">
        <SectionHeading
          eyebrow="Contact"
          title="Get In Touch"
          subtitle="Reach out directly or send me a message for AI/ML internships and collaborations."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Left Card: Contact Details */}
          <BentoCard>
            <div className="flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <h3 className="flex items-center gap-2.5 font-display text-xl font-bold text-white">
                  <span className="h-2.5 w-2.5 rounded-full bg-violet-400 shadow-[0_0_10px_#a78bfa]" />
                  <span>Contact Details</span>
                </h3>

                <div className="mt-7 space-y-6">
                  {/* Email */}
                  <a
                    href={PROFILE.socials.email}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-4 rounded-2xl p-2 -mx-2 transition hover:bg-white/[0.03]"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/15 text-violet-300">
                      <MailIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="text-sm text-slate-400">Email</div>
                      <div className="mt-0.5 text-base font-semibold text-white">
                        {PROFILE.email}
                      </div>
                    </div>
                  </a>

                  {/* Phone */}
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-4 rounded-2xl p-2 -mx-2 transition hover:bg-white/[0.03]"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/15 text-violet-300">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                        aria-hidden="true"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </span>
                    <div>
                      <div className="text-sm text-slate-400">Phone</div>
                      <div className="mt-0.5 text-base font-semibold text-white">
                        {PROFILE.phone}
                      </div>
                    </div>
                  </a>

                  {/* Location */}
                  <div className="flex items-center gap-4 p-2 -mx-2">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/15 text-violet-300">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                        aria-hidden="true"
                      >
                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </span>
                    <div>
                      <div className="text-sm text-slate-400">Location</div>
                      <div className="mt-0.5 text-base font-semibold text-white">
                        {PROFILE.location}, India
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Find me on */}
              <div className="mt-8 border-t border-white/10 pt-6">
                <div className="text-sm font-medium text-slate-400">Find me on</div>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-violet-400/50 hover:text-white"
                  >
                    <LinkedInIcon className="h-5 w-5" />
                  </a>
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-violet-400/50 hover:text-white"
                  >
                    <GitHubIcon className="h-5 w-5" />
                  </a>
                  <a
                    href={PROFILE.socials.huggingface}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Hugging Face"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-violet-400/50 hover:text-white"
                  >
                    <HuggingFaceIcon className="h-5 w-5" />
                  </a>
                  <a
                    href={PROFILE.socials.kaggle}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Kaggle"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-violet-400/50 hover:text-white"
                  >
                    <KaggleIcon className="h-4 w-4 text-cyan-400" />
                  </a>
                </div>
              </div>
            </div>
          </BentoCard>

          {/* Right Card: Send Me a Message */}
          <BentoCard>
            <div className="p-6 sm:p-8">
              <h3 className="flex items-center gap-2.5 font-display text-xl font-bold text-white">
                <span className="h-2.5 w-2.5 rounded-full bg-violet-400 shadow-[0_0_10px_#a78bfa]" />
                <span>Send Me a Message</span>
              </h3>

              <form onSubmit={handleFormSubmit} className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-center text-sm font-medium text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="John Doe"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#05050f]/85 px-4 py-3 text-base text-white placeholder-slate-500 transition focus:border-violet-400/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-center text-sm font-medium text-slate-300"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="john@example.com"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#05050f]/85 px-4 py-3 text-base text-white placeholder-slate-500 transition focus:border-violet-400/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-center text-sm font-medium text-slate-300"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="I'd like to discuss an internship opportunity..."
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#05050f]/85 px-4 py-3 text-base text-white placeholder-slate-500 transition focus:border-violet-400/60 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 via-purple-600 to-fuchsia-600 px-6 py-3.5 text-base font-semibold text-white shadow-[0_0_28px_rgba(139,92,246,0.45)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                >
                  <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="m22 2-7 20-4-9-9-4Z" />
                    <path d="M22 2 11 13" />
                  </svg>
                </button>

                {status === 'success' && feedbackMessage && (
                  <p role="status" className="text-center text-sm font-medium text-cyan-300">
                    {feedbackMessage}
                  </p>
                )}

                {status === 'error' && feedbackMessage && (
                  <p role="alert" className="text-center text-sm font-medium text-rose-300">
                    {feedbackMessage}
                  </p>
                )}
              </form>
            </div>
          </BentoCard>
        </div>
        </section>
      </ScrollReveal>

      {/* 8. LET'S TALK SECTION: ORBIT Voice Assistant */}
      <OrbitVoiceSection
        onVoiceStateChange={onVoiceStateChange}
        onRegisterVolumeReader={onRegisterVolumeReader}
      />
    </div>
  );
}
