import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MicrophoneStage,
  Briefcase,
  ChatsCircle,
  Brain,
  GlobeHemisphereEast,
  UsersThree,
  Sparkle,
  MaskHappy,
  LinkedinLogo,
  CompassTool,
  RocketLaunch,
  Handshake,
  HandHeart,
  ArrowUpRight,
} from '@phosphor-icons/react';
import { INITIATIVE_CATEGORIES, INITIATIVES } from '../data/interactupData.js';

const ICONS = {
  'core-community': MicrophoneStage,
  'live-projects': Briefcase,
  'fluency-batches': ChatsCircle,
  'mind-nutrients': Brain,
  'interactup-international': GlobeHemisphereEast,
  professionals: UsersThree,
  'inspire-talk': Sparkle,
  'theatre-group': MaskHappy,
  'linkedin-branding': LinkedinLogo,
  'blueprint-syndicate': CompassTool,
  'startup-group': RocketLaunch,
  'connect-circle': Handshake,
  'interactup-social': HandHeart,
};

export function EcosystemBento({ onSelectInitiative, reducedMotion }) {
  const [category, setCategory] = useState('all');

  const filtered =
    category === 'all'
      ? INITIATIVES
      : INITIATIVES.filter((item) => item.category === category);

  // Adaptive grid sizing so filtered views NEVER leave empty orphan cells
  const getColSpan = (item, index) => {
    if (category === 'all') return item.span;
    if (filtered.length === 4) {
      return index === 0 || index === 3 ? 'md:col-span-2 lg:col-span-2' : 'lg:col-span-1';
    }
    if (filtered.length === 3) {
      return index === 0 ? 'md:col-span-2 lg:col-span-2' : 'lg:col-span-1';
    }
    return 'lg:col-span-1';
  };

  return (
    <section id="ecosystems" className="scroll-mt-6 py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1320px] mx-auto">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          {/* Eyebrow 2 of 3 max on entire page */}
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-[11px] font-medium uppercase tracking-[0.18em] bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]/20 mb-5">
            13 Specialized Ecosystems
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] leading-[1.08] text-[var(--text-primary)]">
            Every skill pillar under one roof.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            From stage confidence and peer friendships to valuation strategy and multi-city industry audits. Select any tile to inspect format and outcomes.
          </p>
        </motion.div>

        {/* Filter pills */}
        <div className="mt-10 flex flex-wrap gap-2">
          {INITIATIVE_CATEGORIES.map((cat) => {
            const active = cat.id === category;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`relative px-4 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors duration-200 cursor-pointer border ${
                  active
                    ? 'text-white border-transparent'
                    : 'text-[var(--text-secondary)] border-[var(--border)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] bg-[var(--bg-elevated)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="eco-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[var(--accent)]"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Asymmetrical Bento Grid with photo + cobalt accent + crisp typographic variety */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => {
              const Icon = ICONS[item.id] || Sparkle;
              const isPhotoCard = Boolean(item.featured && item.image && category === 'all');
              const isAccentCard = Boolean(item.accent);

              return (
                <motion.button
                  layout
                  key={item.id}
                  type="button"
                  onClick={() => onSelectInitiative(item)}
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className={`group text-left bezel-shell transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 cursor-pointer ${getColSpan(item, idx)}`}
                >
                  {isPhotoCard ? (
                    <div className="bezel-core h-full overflow-hidden grid grid-cols-1 sm:grid-cols-12">
                      <div className="sm:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
                        <div>
                          <div className="w-11 h-11 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center mb-6">
                            <Icon className="w-5 h-5" weight="duotone" />
                          </div>
                          <h3 className="font-display font-bold text-xl sm:text-2xl tracking-[-0.02em] text-[var(--text-primary)]">
                            {item.name}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                            {item.summary}
                          </p>
                        </div>
                        <div className="mt-6 flex items-center justify-between text-xs font-medium text-[var(--text-muted)]">
                          <span>{item.cadence}</span>
                          <span className="w-8 h-8 rounded-full bg-[var(--shell-bg)] flex items-center justify-center text-[var(--text-primary)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                            <ArrowUpRight className="w-4 h-4" weight="bold" />
                          </span>
                        </div>
                      </div>
                      <div className="sm:col-span-6 min-h-[200px] overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                        />
                      </div>
                    </div>
                  ) : isAccentCard ? (
                    <div className="bezel-core-accent h-full p-6 sm:p-8 flex flex-col justify-between min-h-[260px]">
                      <div>
                        <div className="w-11 h-11 rounded-2xl bg-white/16 text-white flex items-center justify-center mb-6">
                          <Icon className="w-5 h-5" weight="duotone" />
                        </div>
                        <h3 className="font-display font-bold text-xl sm:text-2xl tracking-[-0.02em] text-white">
                          {item.name}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-white/85">
                          {item.summary}
                        </p>
                      </div>
                      <div className="mt-6 flex items-center justify-between text-xs font-medium text-white/80">
                        <span>{item.cadence}</span>
                        <span className="w-8 h-8 rounded-full bg-white/18 flex items-center justify-center text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                          <ArrowUpRight className="w-4 h-4" weight="bold" />
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="bezel-core h-full p-6 sm:p-7 flex flex-col justify-between min-h-[230px]">
                      <div>
                        <div className="flex items-start justify-between gap-4 mb-5">
                          <div className="w-10 h-10 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0">
                            <Icon className="w-5 h-5" weight="duotone" />
                          </div>
                          <span className="w-8 h-8 rounded-full bg-[var(--shell-bg)] flex items-center justify-center text-[var(--text-primary)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0">
                            <ArrowUpRight className="w-4 h-4" weight="bold" />
                          </span>
                        </div>
                        <h3 className="font-display font-semibold text-xl tracking-[-0.02em] text-[var(--text-primary)]">
                          {item.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {item.summary}
                        </p>
                      </div>
                      <div className="mt-6 text-xs font-medium text-[var(--text-muted)]">
                        {item.cadence}
                      </div>
                    </div>
                  )}
                </motion.button>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
