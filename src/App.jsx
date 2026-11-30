import { useCallback, useEffect, useRef, useState } from 'react';
import CosmicBackground from './components/CosmicBackground';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import PortfolioSections from './components/PortfolioSections';
import { PROFILE } from './data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

const ALL_SECTIONS = [
  'home',
  'about',
  'skills',
  'work',
  'projects',
  'activity',
  'contact',
  'lets-talk',
];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [orbitVoiceState, setOrbitVoiceState] = useState('idle');
  const volumeReaderRef = useRef(null);
  const programmaticScrollLockRef = useRef(false);
  const scrollLockTimerRef = useRef(0);

  const handleRegisterVolumeReader = useCallback((reader) => {
    volumeReaderRef.current = reader;
  }, []);

  const getOrbitOutputVolume = useCallback(() => {
    return volumeReaderRef.current ? volumeReaderRef.current() : 0;
  }, []);

  const handleNavigate = (id) => {
    const el = document.getElementById(id);
    if (el) {
      programmaticScrollLockRef.current = true;
      window.clearTimeout(scrollLockTimerRef.current);
      scrollLockTimerRef.current = window.setTimeout(() => {
        programmaticScrollLockRef.current = false;
      }, 750);

      setActiveSection(id);
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      if (programmaticScrollLockRef.current) return;
      const triggerY = window.innerHeight * 0.35;
      let current = ALL_SECTIONS[0];

      for (const id of ALL_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const handleScroll = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(scrollLockTimerRef.current);
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#050511] text-slate-100">
      <CosmicBackground />
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="relative z-10">
        <HeroSection
          onExploreWork={() => handleNavigate('projects')}
          voiceState={orbitVoiceState}
          getOutputVolume={getOrbitOutputVolume}
        />
        <PortfolioSections
          onVoiceStateChange={setOrbitVoiceState}
          onRegisterVolumeReader={handleRegisterVolumeReader}
        />
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-[#050511]/80 py-8 text-center text-xs text-slate-400 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4">
          <p>
            © {CURRENT_YEAR} {PROFILE.name} — Generative AI &amp; Agentic Systems
            Portfolio.
          </p>
        </div>
      </footer>
    </div>
  );
}
