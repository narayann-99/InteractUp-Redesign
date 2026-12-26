import { motion } from 'motion/react';
import {
  COMMITTEE_PRIVILEGES,
  ANNOUNCEMENTS,
} from '../data/interactupData.js';
import { PillButton } from './PillButton.jsx';

export function GovernanceSection({ onOpenInquiry, reducedMotion }) {
  return (
    <section id="governance" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left editorial manifesto */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] leading-[1.08] text-[var(--text-primary)]">
              Steered by youth. Built for permanence.
            </h2>
            <p className="mt-5 text-base text-[var(--text-secondary)] leading-relaxed max-w-[44ch]">
              Founded by Aditya Govil and operated through India's National Core Committees, InteractUp pairs transparent volunteer governance with long-term institutional credentials.
            </p>
            <div className="mt-8">
              <PillButton onClick={() => onOpenInquiry('volunteer')}>
                Volunteer as lead
              </PillButton>
            </div>
          </motion.div>

          {/* Right 2-column Privilege Charter grid (6 cards, clean zero-table rhythm) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {COMMITTEE_PRIVILEGES.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.05, duration: 0.5 }}
                className="rounded-3xl bg-[var(--bg-elevated)] border border-[var(--border)] p-6 shadow-[var(--shadow-ambient)]"
              >
                <div className="text-xs font-medium text-[var(--accent)]">
                  {item.meta}
                </div>
                <h3 className="mt-2 font-display font-semibold text-lg text-[var(--text-primary)] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Community updates row */}
        <div className="mt-20 pt-14 border-t border-[var(--border)]">
          <h3 className="font-display font-bold text-2xl text-[var(--text-primary)] tracking-tight">
            Latest updates
          </h3>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {ANNOUNCEMENTS.map((note) => (
              <div
                key={note.title}
                className="rounded-3xl bg-[var(--bg-subtle)] border border-[var(--border)] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-medium text-[var(--text-muted)]">
                    {note.tag} · {note.date}
                  </div>
                  <h4 className="mt-2.5 font-display font-semibold text-lg text-[var(--text-primary)] leading-snug">
                    {note.title}
                  </h4>
                  <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {note.summary}
                  </p>
                </div>
                <div className="mt-6">
                  {note.href ? (
                    <a
                      href={note.href}
                      className="text-sm font-medium text-[var(--accent)] hover:underline"
                    >
                      {note.actionLabel}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenInquiry(note.preset)}
                      className="text-sm font-medium text-[var(--accent)] hover:underline cursor-pointer"
                    >
                      {note.actionLabel}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

