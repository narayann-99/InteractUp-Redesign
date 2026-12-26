import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ShieldCheck,
  Trophy,
  PauseCircle,
  ArrowCounterClockwise,
  MagnifyingGlass,
} from '@phosphor-icons/react';
import { SAMPLE_CERTIFICATES, STREAK_LADDER } from '../data/interactupData.js';

export function StreakArenaAndVerify({ reducedMotion }) {
  const [wins, setWins] = useState(2);
  const [paused, setPaused] = useState(false);
  const [queryId, setQueryId] = useState('');
  const [certResult, setCertResult] = useState(null);
  const [certError, setCertError] = useState('');

  const currentRank = [...STREAK_LADDER]
    .reverse()
    .find((tier) => wins >= tier.min) || STREAK_LADDER[0];

  const handleWin = () => {
    setPaused(false);
    setWins((w) => Math.min(10, w + 1));
  };

  const handlePause = () => {
    setPaused(true);
  };

  const handleReset = () => {
    setWins(0);
    setPaused(false);
  };

  const handleVerify = (e) => {
    e.preventDefault();
    const cleaned = queryId.trim().toUpperCase();
    if (!cleaned) {
      setCertError('Enter a certificate ID such as IU-CERT-2026-0001.');
      setCertResult(null);
      return;
    }
    const found = SAMPLE_CERTIFICATES[cleaned];
    if (found) {
      setCertResult(found);
      setCertError('');
    } else {
      setCertResult(null);
      setCertError('No demo record matched that ID. Try IU-CERT-2026-0001, 0042, or 0108.');
    }
  };

  const fillDemoId = (id) => {
    setQueryId(id);
    setCertResult(SAMPLE_CERTIFICATES[id]);
    setCertError('');
  };

  return (
    <section id="arena" className="scroll-mt-6 py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1320px] mx-auto">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] leading-[1.08] text-[var(--text-primary)]">
            Streak Arena and credential checks.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            Consistency wins without punishing setbacks. Losing pauses your progress instead of resetting rank, and every earned certificate carries a unique verification ID.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Streak Simulator */}
          <div className="lg:col-span-7 bezel-shell">
            <div className="bezel-core h-full p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[var(--border)]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center">
                      <Trophy className="w-5 h-5" weight="duotone" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-lg text-[var(--text-primary)]">
                        Pause-on-loss simulator
                      </h3>
                      <p className="text-xs text-[var(--text-muted)]">
                        Test how rank retention protects student momentum
                      </p>
                    </div>
                  </div>
                  <span className="font-mono-num text-sm font-semibold px-3.5 py-1.5 rounded-full bg-[var(--shell-bg)] border border-[var(--border)] text-[var(--text-primary)]">
                    {wins} {wins === 1 ? 'win' : 'wins'} {paused ? '(Paused)' : ''}
                  </span>
                </div>

                {/* Tier progression nodes */}
                <div className="mt-7 grid grid-cols-1 sm:grid-cols-5 gap-3">
                  {STREAK_LADDER.map((tier) => {
                    const reached = wins >= tier.min;
                    const isCurrent = currentRank.rank === tier.rank;
                    return (
                      <div
                        key={tier.rank}
                        className={`rounded-2xl p-3.5 border transition-colors ${
                          isCurrent
                            ? 'bg-[var(--accent)] border-transparent text-white'
                            : reached
                            ? 'bg-[var(--accent-soft)] border-[var(--accent)]/30 text-[var(--text-primary)]'
                            : 'bg-[var(--bg-subtle)] border-[var(--border)] text-[var(--text-muted)]'
                        }`}
                      >
                        <div className="font-mono-num text-xs opacity-80">
                          {tier.min}+ wins
                        </div>
                        <div className="mt-1 font-display font-semibold text-sm leading-tight">
                          {tier.rank}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border)] p-4">
                  <div className="text-xs font-medium text-[var(--text-muted)]">
                    Active standing: {currentRank.rank}
                  </div>
                  <p className="mt-1 text-sm text-[var(--text-primary)]">
                    {paused
                      ? 'Streak paused after a loss. Your achieved rank remains locked and resumes from here on your next win.'
                      : currentRank.reward}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleWin}
                  className="px-5 py-2.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-medium transition-all active:scale-[0.97] cursor-pointer"
                >
                  Simulate win
                </button>
                <button
                  type="button"
                  onClick={handlePause}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--bg-elevated)] hover:bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-[var(--text-primary)] text-sm font-medium transition-colors cursor-pointer"
                >
                  <PauseCircle className="w-4 h-4" />
                  <span>Simulate loss</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset streak simulator"
                  className="w-10 h-10 rounded-full border border-[var(--border)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <ArrowCounterClockwise className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Public Certificate ID Verifier */}
          <div className="lg:col-span-5 bezel-shell">
            <div className="bezel-core h-full p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5" weight="duotone" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg text-[var(--text-primary)]">
                      Verify certificate
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">
                      Exact-ID lookup for recruiters and colleges
                    </p>
                  </div>
                </div>

                <form onSubmit={handleVerify} className="mt-6 space-y-3">
                  <label
                    htmlFor="cert-id-input"
                    className="block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Unique Certificate ID
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="cert-id-input"
                      type="text"
                      value={queryId}
                      onChange={(e) => setQueryId(e.target.value)}
                      placeholder="IU-CERT-2026-0001"
                      className="flex-1 min-w-0 h-11 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] px-3.5 text-sm font-mono-num text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="h-11 px-4 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-medium inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                    >
                      <MagnifyingGlass className="w-4 h-4" weight="bold" />
                      <span>Verify</span>
                    </button>
                  </div>
                </form>

                <div className="mt-4 flex flex-wrap gap-2">
                  {Object.keys(SAMPLE_CERTIFICATES).map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => fillDemoId(id)}
                      className="px-2.5 py-1 rounded-full text-[11px] font-mono-num bg-[var(--shell-bg)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)]/40 transition-colors cursor-pointer"
                    >
                      {id}
                    </button>
                  ))}
                </div>

                {certError && (
                  <p className="mt-4 text-xs text-red-500 dark:text-red-400">
                    {certError}
                  </p>
                )}

                {certResult && (
                  <div className="mt-5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--accent)]/35 p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-num text-xs font-semibold text-[var(--accent)]">
                        {certResult.id}
                      </span>
                      <span className="text-[11px] font-medium text-[var(--text-muted)]">
                        {certResult.status}
                      </span>
                    </div>
                    <div className="font-display font-bold text-lg text-[var(--text-primary)]">
                      {certResult.holder}
                    </div>
                    <div className="text-xs text-[var(--text-secondary)]">
                      {certResult.institution}
                    </div>
                    <div className="text-xs text-[var(--text-primary)] pt-2 border-t border-[var(--border)]">
                      {certResult.achievement} ({certResult.event})
                    </div>
                  </div>
                )}
              </div>

              <p className="mt-6 text-xs text-[var(--text-muted)] leading-relaxed">
                Demo preview dataset matching InteractUp's live certificate ID format. Production connects directly to the verified database ledger.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

