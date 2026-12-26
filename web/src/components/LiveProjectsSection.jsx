import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, MapPin } from '@phosphor-icons/react';
import { LIVE_PROJECT_TRACKS } from '../data/interactupData.js';
import { PillButton } from './PillButton.jsx';

export function LiveProjectsSection({ onOpenInquiry, reducedMotion }) {
  const [selectedId, setSelectedId] = useState(LIVE_PROJECT_TRACKS[0].id);
  const track =
    LIVE_PROJECT_TRACKS.find((t) => t.id === selectedId) || LIVE_PROJECT_TRACKS[0];

  return (
    <section id="live-projects" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1320px] mx-auto">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] leading-[1.08] text-[var(--text-primary)]">
            Field execution across 45+ Indian cities.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            Trained multidisciplinary cohorts partner with organizations on audits, primary research, campus activations, and corporate case leagues.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive track switcher buttons */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {LIVE_PROJECT_TRACKS.map((item) => {
              const active = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`text-left px-5 py-4 rounded-2xl border transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                    active
                      ? 'bg-[var(--bg-elevated)] border-[var(--accent)] shadow-[0_14px_34px_-22px_rgba(47,107,255,0.45)]'
                      : 'bg-transparent border-[var(--border)] hover:bg-[var(--shell-bg)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-display font-semibold text-base text-[var(--text-primary)]">
                      {item.title}
                    </span>
                    <span
                      className={`text-xs font-medium whitespace-nowrap ${
                        active ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {item.status.replace(' Pan-India track', '')}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detail preview + editorial photograph */}
          <div className="lg:col-span-7 bezel-shell">
            <div className="bezel-core h-full overflow-hidden flex flex-col">
              <div className="aspect-[16/9] w-full overflow-hidden">
                <img
                  src="/images/live-projects.jpg"
                  alt="Multidisciplinary student team reviewing field audit briefs"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={track.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? false : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.28 }}
                  >
                    <div className="text-xs font-medium text-[var(--accent)]">
                      {track.status}
                    </div>
                    <h3 className="mt-2 font-display font-bold text-2xl text-[var(--text-primary)] tracking-tight">
                      {track.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                      {track.summary}
                    </p>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <div className="text-xs font-semibold text-[var(--text-muted)] mb-2.5">
                          Deliverables
                        </div>
                        <ul className="space-y-2">
                          {track.deliverables.map((d) => (
                            <li
                              key={d}
                              className="flex items-start gap-2 text-sm text-[var(--text-primary)]"
                            >
                              <CheckCircle
                                className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5"
                                weight="fill"
                              />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <div className="text-xs font-semibold text-[var(--text-muted)] mb-2.5">
                          Coverage
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {track.cities.map((c) => (
                            <span
                              key={c}
                              className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs bg-[var(--shell-bg)] border border-[var(--border)] text-[var(--text-secondary)]"
                            >
                              <MapPin className="w-3 h-3 text-[var(--accent)]" />
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-8 pt-6 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[var(--text-muted)]">
                    Tailored execution scopes delivered across India
                  </span>
                  <PillButton onClick={() => onOpenInquiry('company')}>
                    Scope a live project
                  </PillButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

