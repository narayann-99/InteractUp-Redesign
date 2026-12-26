import { useEffect, useState } from 'react';
import { MotionConfig, useReducedMotion } from 'motion/react';
import { Navbar } from './components/Navbar.jsx';
import { Hero } from './components/Hero.jsx';
import { ImpactStrip } from './components/ImpactStrip.jsx';
import { AudienceGateway } from './components/AudienceGateway.jsx';
import { EcosystemBento } from './components/EcosystemBento.jsx';
import { LiveProjectsSection } from './components/LiveProjectsSection.jsx';
import { SpeakerBooth } from './components/SpeakerBooth.jsx';
import { ImmersionEstimator } from './components/ImmersionEstimator.jsx';
import { StreakArenaAndVerify } from './components/StreakArenaAndVerify.jsx';
import { CircleFinder } from './components/CircleFinder.jsx';
import { GovernanceSection } from './components/GovernanceSection.jsx';
import { FaqSection } from './components/FaqSection.jsx';
import { Footer } from './components/Footer.jsx';
import {
  InitiativeDrawer,
  InquiryModal,
  CommandPalette,
} from './components/Overlays.jsx';

export default function App() {
  const reducedMotion = useReducedMotion();
  const [isDark, setIsDark] = useState(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return true;
  });

  const [selectedInitiative, setSelectedInitiative] = useState(null);
  const [inquiryState, setInquiryState] = useState({ open: false, mode: 'student' });
  const [paletteOpen, setPaletteOpen] = useState(false);

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      const mode = next ? 'dark' : 'light';
      document.documentElement.classList.toggle('dark', next);
      document.documentElement.setAttribute('data-theme', mode);
      try {
        localStorage.setItem('interactup-theme', mode);
      } catch {}
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', next ? '#070C17' : '#F6F8FC');
      return next;
    });
  };

  const openInquiry = (mode = 'student') => {
    setInquiryState({ open: true, mode });
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] bg-[var(--bg)] text-[var(--text-primary)]">
        <div className="ambient-grain" aria-hidden="true" />

        <Navbar
          isDark={isDark}
          onToggleTheme={toggleTheme}
          onOpenPalette={() => setPaletteOpen(true)}
          onOpenInquiry={openInquiry}
        />

        <main>
          <Hero
            isDark={isDark}
            reducedMotion={reducedMotion}
            onOpenInquiry={openInquiry}
          />
          <ImpactStrip />
          <AudienceGateway
            onOpenInquiry={openInquiry}
            reducedMotion={reducedMotion}
          />
          <EcosystemBento
            onSelectInitiative={setSelectedInitiative}
            reducedMotion={reducedMotion}
          />
          <LiveProjectsSection
            onOpenInquiry={openInquiry}
            reducedMotion={reducedMotion}
          />
          <SpeakerBooth reducedMotion={reducedMotion} />
          <ImmersionEstimator
            onOpenInquiry={openInquiry}
            reducedMotion={reducedMotion}
          />
          <StreakArenaAndVerify reducedMotion={reducedMotion} />
          <CircleFinder
            onSelectInitiative={setSelectedInitiative}
            onOpenInquiry={openInquiry}
            reducedMotion={reducedMotion}
          />
          <GovernanceSection
            onOpenInquiry={openInquiry}
            reducedMotion={reducedMotion}
          />
          <FaqSection />
        </main>

        <Footer onOpenInquiry={openInquiry} />

        <InitiativeDrawer
          item={selectedInitiative}
          onClose={() => setSelectedInitiative(null)}
          onJoin={openInquiry}
        />
        <InquiryModal
          open={inquiryState.open}
          initialMode={inquiryState.mode}
          onClose={() => setInquiryState((s) => ({ ...s, open: false }))}
        />
        <CommandPalette
          open={paletteOpen}
          isDark={isDark}
          onClose={() => setPaletteOpen(false)}
          onToggleTheme={toggleTheme}
          onSelectInitiative={setSelectedInitiative}
          onOpenInquiry={openInquiry}
        />
      </div>
    </MotionConfig>
  );
}

