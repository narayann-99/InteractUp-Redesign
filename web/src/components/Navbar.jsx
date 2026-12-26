import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MagnifyingGlass,
  Moon,
  Sun,
  ArrowUpRight,
} from '@phosphor-icons/react';
import { BrandMark } from './BrandMark.jsx';
import { PillButton } from './PillButton.jsx';

const NAV_ITEMS = [
  { label: 'Paths', href: '#paths' },
  { label: 'Ecosystems', href: '#ecosystems' },
  { label: 'Booth', href: '#speaker-booth' },
  { label: 'Immersion', href: '#immersion' },
  { label: 'Arena', href: '#arena' },
];

export function Navbar({ isDark, onToggleTheme, onOpenPalette, onOpenInquiry }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <header className="fixed top-4 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
        <nav
          aria-label="Primary navigation"
          className="glass-nav pointer-events-auto w-full max-w-[1160px] h-[64px] rounded-full px-3 sm:px-4 flex items-center justify-between gap-4"
        >
          {/* Brand */}
          <a
            href="#top"
            className="flex items-center gap-2.5 pl-1 pr-2 whitespace-nowrap shrink-0 text-[var(--text-primary)]"
          >
            <BrandMark className="w-8 h-8" />
            <span className="font-display font-bold text-[17px] tracking-tight">
              InteractUp
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3.5 py-2 rounded-full text-sm font-medium whitespace-nowrap text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--shell-bg)] transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right utilities */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open quick search"
              className="hidden sm:inline-flex items-center gap-2 h-10 px-3.5 rounded-full text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-[var(--shell-bg)] border border-[var(--border)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <MagnifyingGlass className="w-4 h-4" weight="bold" />
              <span className="font-mono-num">Ctrl K</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 rounded-full flex items-center justify-center text-[var(--text-primary)] bg-[var(--shell-bg)] border border-[var(--border)] hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4" weight="bold" /> : <Moon className="w-4 h-4" weight="bold" />}
            </button>

            <div className="hidden md:block">
              <PillButton onClick={() => onOpenInquiry('student')}>
                Join ecosystem
              </PillButton>
            </div>

            {/* Animated 2-line hamburger morph for mobile */}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="lg:hidden relative w-10 h-10 rounded-full flex items-center justify-center bg-[var(--shell-bg)] border border-[var(--border)] cursor-pointer"
            >
              <span
                className={`absolute w-4 h-[2px] rounded-full bg-[var(--text-primary)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? 'rotate-45 translate-y-0' : '-translate-y-1.5'
                }`}
              />
              <span
                className={`absolute w-4 h-[2px] rounded-full bg-[var(--text-primary)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? '-rotate-45 translate-y-0' : 'translate-y-1.5'
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Full-Screen Glass Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-40 lg:hidden bg-[var(--bg)]/95 backdrop-blur-2xl flex flex-col justify-center px-6"
          >
            <div className="max-w-md w-full mx-auto flex flex-col gap-2">
              {NAV_ITEMS.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center justify-between py-4 border-b border-[var(--border)] font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-6 h-6 text-[var(--accent)]" />
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                className="pt-6 flex flex-col gap-3"
              >
                <PillButton
                  className="w-full justify-between"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenInquiry('student');
                  }}
                >
                  Join ecosystem
                </PillButton>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenPalette();
                  }}
                  className="h-12 rounded-full border border-[var(--border-strong)] text-sm font-medium text-[var(--text-secondary)] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MagnifyingGlass className="w-4 h-4" />
                  <span>Quick jump and tools</span>
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

