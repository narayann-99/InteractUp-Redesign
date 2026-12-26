import { lazy, Suspense } from 'react';
import { motion } from 'motion/react';
import { Microphone } from '@phosphor-icons/react';
import { PillButton } from './PillButton.jsx';

const Scene3D = lazy(() =>
  import('./Scene3D.jsx').then((m) => ({ default: m.Scene3D }))
);

export function Hero({ isDark, reducedMotion, onOpenInquiry }) {
  return (
    <section
      id="top"
      className="relative min-h-[100dvh] pt-24 pb-12 px-4 sm:px-6 lg:px-8 flex items-center overflow-hidden"
    >
      {/* Restrained architectural ambient glow behind the 3D sphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[4%] w-[580px] h-[580px] rounded-full opacity-40 dark:opacity-55 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(47,107,255,0.34) 0%, rgba(47,107,255,0.04) 62%, transparent 80%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left editorial column: STRICTLY 4 text elements max */}
        <motion.div
          className="lg:col-span-6 flex flex-col items-start"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Eyebrow 1 of 3 max on entire page */}
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-[11px] font-medium uppercase tracking-[0.18em] bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]/20 mb-6">
            National Youth Network
          </span>

          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[4.25rem] tracking-[-0.035em] leading-[1.03] text-[var(--text-primary)]">
            Where talent meets real opportunity.
          </h1>

          <p className="mt-6 text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] max-w-[46ch]">
            A free platform connecting 6,000+ youth, 45+ campus chapters, universities, and brands through speaking, live projects, and summits.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <PillButton onClick={() => onOpenInquiry('student')}>
              Join ecosystem
            </PillButton>
            <PillButton
              href="#speaker-booth"
              variant="secondary"
              icon={Microphone}
            >
              Try Speaker Booth
            </PillButton>
          </div>
        </motion.div>

        {/* Right spatial 3D orbital constellation */}
        <motion.div
          className="lg:col-span-6 w-full"
          initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="bezel-shell">
            <div
              className="bezel-core relative overflow-hidden aspect-[4/3] lg:aspect-[5/4.5] w-full"
              style={{
                background: isDark
                  ? 'radial-gradient(circle at 50% 48%, rgba(20,44,104,0.45) 0%, rgba(10,17,32,0.96) 72%)'
                  : 'radial-gradient(circle at 50% 48%, rgba(219,234,254,0.85) 0%, rgba(255,255,255,0.96) 72%)',
              }}
            >
              <Suspense
                fallback={
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-sm text-[var(--text-muted)] font-mono-num">
                      Loading spatial network...
                    </span>
                  </div>
                }
              >
                <Scene3D isDark={isDark} reducedMotion={reducedMotion} />
              </Suspense>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

