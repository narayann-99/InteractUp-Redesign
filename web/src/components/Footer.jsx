import {
  InstagramLogo,
  LinkedinLogo,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { OFFICIAL_LINKS } from '../data/interactupData.js';
import { BrandMark } from './BrandMark.jsx';
import { PillButton } from './PillButton.jsx';

export function Footer({ onOpenInquiry }) {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-elevated)]/70">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-[var(--text-primary)]"
            >
              <BrandMark className="w-8 h-8" />
              <span className="font-display font-bold text-xl tracking-tight">
                InteractUp
              </span>
            </a>
            <p className="mt-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-[40ch]">
              A registered national-level NGO bridging youth talent, universities, brands, and global communities across India and beyond.
            </p>
            <div className="mt-6">
              <PillButton onClick={() => onOpenInquiry('student')}>
                Join ecosystem
              </PillButton>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="text-sm font-semibold text-[var(--text-primary)]">
              Explore
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li><a href="#paths" className="hover:text-[var(--text-primary)]">Audience paths</a></li>
              <li><a href="#ecosystems" className="hover:text-[var(--text-primary)]">13 Ecosystems</a></li>
              <li><a href="#live-projects" className="hover:text-[var(--text-primary)]">Live projects</a></li>
              <li><a href="#speaker-booth" className="hover:text-[var(--text-primary)]">Speaker Booth</a></li>
              <li><a href="#immersion" className="hover:text-[var(--text-primary)]">Delhi Immersion</a></li>
              <li><a href="#arena" className="hover:text-[var(--text-primary)]">Streak Arena</a></li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <div className="text-sm font-semibold text-[var(--text-primary)]">
              Connect
            </div>
            <p className="mt-4 text-sm text-[var(--text-secondary)] leading-relaxed">
              Official community desk and institutional partnerships via WhatsApp (+91 83838 48516).
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={OFFICIAL_LINKS.whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="InteractUp on WhatsApp"
                className="w-10 h-10 rounded-full bg-[var(--shell-bg)] border border-[var(--border)] flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <WhatsappLogo className="w-5 h-5" />
              </a>
              <a
                href={OFFICIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="InteractUp on LinkedIn"
                className="w-10 h-10 rounded-full bg-[var(--shell-bg)] border border-[var(--border)] flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <LinkedinLogo className="w-5 h-5" />
              </a>
              <a
                href={OFFICIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="InteractUp on Instagram"
                className="w-10 h-10 rounded-full bg-[var(--shell-bg)] border border-[var(--border)] flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <InstagramLogo className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <span>© 2026 InteractUp. Built for students, institutions, and builders.</span>
          <a
            href={OFFICIAL_LINKS.website}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--text-primary)]"
          >
            Original portal: interactup.in
          </a>
        </div>
      </div>
    </footer>
  );
}

