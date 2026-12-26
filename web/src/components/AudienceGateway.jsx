import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ArrowRight } from '@phosphor-icons/react';
import { AUDIENCE_PATHS } from '../data/interactupData.js';
import { PillButton } from './PillButton.jsx';

export function AudienceGateway({ onOpenInquiry, reducedMotion }) {
  const [activeId, setActiveId] = useState('students');
  const active = AUDIENCE_PATHS.find((p) => p.id === activeId) || AUDIENCE_PATHS[0];

  return (
    <section id="paths" className="scroll-mt-6 py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1320px] mx-auto">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] leading-[1.08] text-[var(--text-primary)]">
            One network. Four dedicated journeys.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            Switch views to explore how InteractUp serves students, colleges, corporate partners, and emerging founders without clutter.
          </p>
        </motion.div>

        {/* Role switcher bar with shared layoutId indicator */}
        <div
          role="tablist"
          aria-label="Audience pathways"
          className="mt-10 grid grid-cols-4 sm:inline-flex gap-1 p-1.5 rounded-full bg-[var(--shell-bg)] border border-[var(--shell-ring)] w-full sm:w-auto"
        >
          {AUDIENCE_PATHS.map((path) => {
            const selected = path.id === activeId;
            return (
              <button
                key={path.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setActiveId(path.id)}
                className={`relative px-2 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap text-center transition-colors duration-200 cursor-pointer ${
                  selected
                    ? 'text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="audience-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[var(--accent)]"
                  />
                )}
                <span className="relative z-10">{path.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Double-Bezel Pathway Showcase */}
        <div className="mt-8 bezel-shell">
          <div className="bezel-core overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? false : { opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Text column */}
                <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.025em] leading-[1.15] text-[var(--text-primary)] max-w-[22ch]">
                      {active.headline}
                    </h3>
                    <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed max-w-[54ch]">
                      {active.summary}
                    </p>

                    <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {active.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm text-[var(--text-primary)] leading-snug">
                          <span className="w-5 h-5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3" weight="bold" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-10 pt-8 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-6">
                    <div className="flex items-center gap-8">
                      {active.metrics.map((m) => (
                        <div key={m.label}>
                          <div className="font-display font-bold text-2xl text-[var(--text-primary)] tracking-tight">
                            {m.value}
                          </div>
                          <div className="text-xs text-[var(--text-muted)] mt-0.5">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <PillButton onClick={() => onOpenInquiry(active.ctaPreset)}>
                        {active.ctaLabel}
                      </PillButton>
                      <a
                        href={active.featuredHref}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors px-2 py-2 whitespace-nowrap"
                      >
                        <span>{active.featuredProgram}</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Real editorial photograph column (zero overlaid pills) */}
                <div className="lg:col-span-5 min-h-[280px] lg:min-h-full relative overflow-hidden">
                  <img
                    src={active.image}
                    alt={active.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

