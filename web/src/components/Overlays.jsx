import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ArrowUpRight,
  MagnifyingGlass,
  Sun,
  Moon,
  WhatsappLogo,
  Check,
} from '@phosphor-icons/react';
import { INITIATIVES, OFFICIAL_LINKS } from '../data/interactupData.js';
import { PillButton } from './PillButton.jsx';

/* 1. Initiative Detail Slide-Over Drawer */
export function InitiativeDrawer({ item, onClose, onJoin }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-sm"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={item.name}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg h-full bg-[var(--bg-elevated)] border-l border-[var(--border)] p-6 sm:p-8 overflow-y-auto flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <span className="text-xs font-medium text-[var(--accent)]">
                  {item.tag}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close ecosystem details"
                  className="w-9 h-9 rounded-full bg-[var(--shell-bg)] border border-[var(--border)] flex items-center justify-center text-[var(--text-primary)] cursor-pointer"
                >
                  <X className="w-4 h-4" weight="bold" />
                </button>
              </div>

              <h3 className="mt-3 font-display font-bold text-3xl tracking-tight text-[var(--text-primary)]">
                {item.name}
              </h3>

              {item.image && (
                <div className="mt-6 rounded-2xl overflow-hidden aspect-[16/10]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <p className="mt-6 text-base text-[var(--text-secondary)] leading-relaxed">
                {item.detail}
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border)] p-4">
                  <div className="text-xs text-[var(--text-muted)]">Cadence</div>
                  <div className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                    {item.cadence}
                  </div>
                </div>
                <div className="rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border)] p-4">
                  <div className="text-xs text-[var(--text-muted)]">Best for</div>
                  <div className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                    {item.audience}
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <div className="text-xs font-semibold text-[var(--text-muted)] mb-3">
                  Core outcomes
                </div>
                <ul className="space-y-2.5">
                  {item.outcomes.map((out) => (
                    <li
                      key={out}
                      className="flex items-center gap-2.5 text-sm text-[var(--text-primary)]"
                    >
                      <span className="w-5 h-5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" weight="bold" />
                      </span>
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[var(--border)] flex flex-wrap gap-3">
              <PillButton
                className="flex-1 justify-between"
                onClick={() => {
                  onClose();
                  onJoin(item.category === 'execution' ? 'company' : 'student');
                }}
              >
                Join ecosystem
              </PillButton>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

/* 2. Unified Inquiry Modal (Student / College / Brand / Volunteer / Founder) */
const INQUIRY_MODES = [
  {
    id: 'student',
    label: 'Student',
    title: 'Join InteractUp free',
    sub: 'Enter weekly speaking batches, competitions, internships, and Connect Circles.',
    defaultMsg: 'Hi InteractUp team, I want to join the student community and upcoming speaking circles.',
    formUrl: OFFICIAL_LINKS.whatsappCommunity,
    formLabel: 'Open community WhatsApp',
  },
  {
    id: 'college',
    label: 'College',
    title: 'Partner with InteractUp',
    sub: 'Launch an official campus chapter or request a customized New Delhi Immersion proposal.',
    defaultMsg: 'Hi InteractUp team, we would like to explore a college chapter or New Delhi Immersion Program for our campus.',
    formUrl: OFFICIAL_LINKS.formCollab,
    formLabel: 'Open collaboration form',
  },
  {
    id: 'company',
    label: 'Brand',
    title: 'Scope a live project',
    sub: 'Run Pan-India Mystery Audits, Stock Audits, market research, or branded campus case leagues.',
    defaultMsg: 'Hi InteractUp team, we want to discuss a Pan-India live project or corporate collaboration.',
    formUrl: OFFICIAL_LINKS.formCollab,
    formLabel: 'Open partner brief form',
  },
  {
    id: 'volunteer',
    label: 'Volunteer',
    title: 'Apply for National Committee',
    sub: 'Lead national initiatives, earn verifiable credentials, and enter the Executive Alumni Guild.',
    defaultMsg: 'I want to volunteer for the NGO, please let me know if there is any space and also let me know Round 1 of selection process.',
    formUrl: OFFICIAL_LINKS.formJoin,
    formLabel: 'Open application form',
  },
  {
    id: 'founder',
    label: 'Builder',
    title: 'Join Startup Launchpad',
    sub: 'Bring an early-stage concept, match with co-founders, and test ideas with global peers.',
    defaultMsg: 'Hi InteractUp team, I am a builder interested in joining the Startup Launchpad and Blueprint Syndicate.',
    formUrl: OFFICIAL_LINKS.formJoin,
    formLabel: 'Open builder form',
  },
];

export function InquiryModal({ open, initialMode, onClose }) {
  const [modeId, setModeId] = useState(initialMode || 'student');
  const [name, setName] = useState('');
  const [org, setOrg] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialMode) setModeId(initialMode);
    setError('');
  }, [initialMode, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const mode = INQUIRY_MODES.find((m) => m.id === modeId) || INQUIRY_MODES[0];

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name before continuing.');
      return;
    }
    setError('');
    const composed = `${mode.defaultMsg}\nName: ${name.trim()}${
      org.trim() ? `\nCollege / Org: ${org.trim()}` : ''
    }${email.trim() ? `\nEmail: ${email.trim()}` : ''}${
      note.trim() ? `\nNote: ${note.trim()}` : ''
    }`;
    const url = `${OFFICIAL_LINKS.whatsappDirect}?text=${encodeURIComponent(composed)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={mode.title}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl bezel-shell max-h-[92dvh] overflow-y-auto"
          >
            <div className="bezel-core p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display font-bold text-2xl text-[var(--text-primary)] tracking-tight">
                    {mode.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                    {mode.sub}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close inquiry modal"
                  className="w-9 h-9 rounded-full bg-[var(--shell-bg)] border border-[var(--border)] flex items-center justify-center text-[var(--text-primary)] shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" weight="bold" />
                </button>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {INQUIRY_MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setModeId(m.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                      modeId === m.id
                        ? 'bg-[var(--accent)] text-white'
                        : 'bg-[var(--shell-bg)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleWhatsAppSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="inq-name" className="block text-xs font-medium text-[var(--text-secondary)]">
                      Your name *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full h-11 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="inq-org" className="block text-xs font-medium text-[var(--text-secondary)]">
                      College or organization
                    </label>
                    <input
                      id="inq-org"
                      type="text"
                      value={org}
                      onChange={(e) => setOrg(e.target.value)}
                      placeholder="Institution or company"
                      className="w-full h-11 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="inq-email" className="block text-xs font-medium text-[var(--text-secondary)]">
                    Email address
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@institution.edu"
                    className="w-full h-11 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="inq-note" className="block text-xs font-medium text-[var(--text-secondary)]">
                    Brief context
                  </label>
                  <textarea
                    id="inq-note"
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="City, cohort size, or goal..."
                    className="w-full rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none resize-none"
                  />
                </div>

                {error && <p className="text-xs text-red-500">{error}</p>}

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <PillButton type="submit" icon={WhatsappLogo}>
                    Continue on WhatsApp
                  </PillButton>
                  <a
                    href={mode.formUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                  >
                    <span>{mode.formLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* 3. Keyboard Command Palette (Ctrl+K / Cmd+K) */
export function CommandPalette({
  open,
  isDark,
  onClose,
  onToggleTheme,
  onSelectInitiative,
  onOpenInquiry,
}) {
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!open) setSearch('');
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const actions = [
    { label: 'Go to Audience Paths', group: 'Jump', run: () => (window.location.hash = '#paths') },
    { label: 'Go to 13 Ecosystems', group: 'Jump', run: () => (window.location.hash = '#ecosystems') },
    { label: 'Open 30-Second Speaker Booth', group: 'Tools', run: () => (window.location.hash = '#speaker-booth') },
    { label: 'Open New Delhi Immersion Estimator', group: 'Tools', run: () => (window.location.hash = '#immersion') },
    { label: 'Open Streak Arena and Certificate Check', group: 'Tools', run: () => (window.location.hash = '#arena') },
    { label: 'Find Your Circle Quiz', group: 'Tools', run: () => (window.location.hash = '#circle-finder') },
    { label: 'Join as Student or Partner', group: 'Actions', run: () => onOpenInquiry('student') },
    { label: isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode', group: 'Preferences', run: onToggleTheme },
    ...INITIATIVES.map((item) => ({
      label: item.name,
      group: 'Ecosystems',
      run: () => onSelectInitiative(item),
    })),
  ];

  const filtered = actions.filter((a) =>
    `${a.label} ${a.group}`.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-lg rounded-3xl bg-[var(--bg-elevated)] border border-[var(--border-strong)] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[var(--border)]">
              <MagnifyingGlass className="w-5 h-5 text-[var(--text-muted)] shrink-0" />
              <input
                autoFocus
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Jump to a tool, ecosystem, or action..."
                className="flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="text-xs font-mono-num text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                ESC
              </button>
            </div>
            <div className="max-h-[52vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-[var(--text-muted)]">
                  No matching tools or ecosystems found.
                </div>
              ) : (
                filtered.map((action) => (
                  <button
                    key={`${action.group}-${action.label}`}
                    type="button"
                    onClick={() => {
                      onClose();
                      action.run();
                    }}
                    className="w-full px-4 py-3 rounded-xl flex items-center justify-between gap-3 text-left hover:bg-[var(--shell-bg)] transition-colors cursor-pointer"
                  >
                    <span className="text-sm font-medium text-[var(--text-primary)] flex items-center gap-2.5">
                      {action.group === 'Preferences' &&
                        (isDark ? <Sun className="w-4 h-4 text-[var(--accent)]" /> : <Moon className="w-4 h-4 text-[var(--accent)]" />)}
                      {action.label}
                    </span>
                    <span className="text-[11px] font-medium text-[var(--text-muted)] shrink-0">
                      {action.group}
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

