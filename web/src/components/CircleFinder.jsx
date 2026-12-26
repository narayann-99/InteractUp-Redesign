import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react';
import { INITIATIVES } from '../data/interactupData.js';
import { PillButton } from './PillButton.jsx';

const QUESTIONS = [
  {
    id: 'profile',
    prompt: 'Which best describes where you are today?',
    options: [
      { value: 'ug', label: 'Undergraduate student (any stream)' },
      { value: 'pg', label: 'Postgraduate or specialized scholar' },
      { value: 'pro', label: 'Working professional' },
      { value: 'founder', label: 'Early-stage founder or builder' },
    ],
  },
  {
    id: 'goal',
    prompt: 'What matters most in the next 90 days?',
    options: [
      { value: 'speaking', label: 'Overcoming stage fear and fluency' },
      { value: 'career', label: 'Hard skills, AI, and LinkedIn visibility' },
      { value: 'startup', label: 'Testing an idea or finding co-founders' },
      { value: 'belonging', label: 'Genuine friendships and global exposure' },
    ],
  },
  {
    id: 'rhythm',
    prompt: 'How much time can you give each week?',
    options: [
      { value: 'weekly', label: 'Consistent weekly sessions' },
      { value: 'biweekly', label: 'Bi-weekly workshops and panels' },
      { value: 'casual', label: 'Weekend debates and open meets' },
    ],
  },
];

function computeMatches(answers) {
  const picks = [];
  if (answers.goal === 'speaking') {
    picks.push('fluency-batches', 'core-community', 'theatre-group');
  } else if (answers.goal === 'career') {
    picks.push('mind-nutrients', 'linkedin-branding', 'professionals');
  } else if (answers.goal === 'startup') {
    picks.push('startup-group', 'blueprint-syndicate', 'live-projects');
  } else {
    picks.push('connect-circle', 'interactup-international', 'interactup-social');
  }

  if (answers.profile === 'founder' && !picks.includes('startup-group')) {
    picks[2] = 'startup-group';
  }
  if (answers.profile === 'pro' && !picks.includes('professionals')) {
    picks[2] = 'professionals';
  }

  return picks
    .map((id) => INITIATIVES.find((i) => i.id === id))
    .filter(Boolean);
}

export function CircleFinder({ onSelectInitiative, onOpenInquiry, reducedMotion }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});

  const current = QUESTIONS[step];
  const complete = step >= QUESTIONS.length;
  const matches = complete ? computeMatches(answers) : [];

  const choose = (value) => {
    setAnswers((prev) => ({ ...prev, [current.id]: value }));
    setStep((s) => s + 1);
  };

  const restart = () => {
    setAnswers({});
    setStep(0);
  };

  return (
    <section id="circle-finder" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[960px] mx-auto">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] leading-[1.08] text-[var(--text-primary)]">
            Find your ideal circle.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)]">
            Three quick prompts map your profile to the InteractUp ecosystems built for your pace.
          </p>
        </motion.div>

        <div className="mt-10 bezel-shell">
          <div className="bezel-core p-6 sm:p-10">
            <AnimatePresence mode="wait">
              {!complete ? (
                <motion.div
                  key={current.id}
                  initial={reducedMotion ? false : { opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reducedMotion ? false : { opacity: 0, x: -18 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-center justify-between text-xs font-mono-num text-[var(--text-muted)] mb-6">
                    <span>Question {step + 1} of {QUESTIONS.length}</span>
                    {step > 0 && (
                      <button
                        type="button"
                        onClick={() => setStep((s) => s - 1)}
                        className="inline-flex items-center gap-1 hover:text-[var(--text-primary)] cursor-pointer font-sans"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Back</span>
                      </button>
                    )}
                  </div>

                  <h3 className="font-display font-semibold text-xl sm:text-2xl text-[var(--text-primary)] tracking-tight">
                    {current.prompt}
                  </h3>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {current.options.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => choose(opt.value)}
                        className="group text-left p-5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer"
                      >
                        <span className="text-sm font-medium text-[var(--text-primary)]">
                          {opt.label}
                        </span>
                        <ArrowRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent)] shrink-0 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="results"
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <h3 className="font-display font-bold text-2xl text-[var(--text-primary)]">
                    Recommended ecosystems for you
                  </h3>
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {matches.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onSelectInitiative(item)}
                        className="text-left p-5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors cursor-pointer flex flex-col justify-between"
                      >
                        <div>
                          <div className="font-display font-semibold text-base text-[var(--text-primary)]">
                            {item.name}
                          </div>
                          <p className="mt-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                            {item.summary}
                          </p>
                        </div>
                        <div className="mt-4 text-xs font-medium text-[var(--accent)]">
                          Inspect details
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="mt-8 pt-6 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={restart}
                      className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      Retake diagnostic
                    </button>
                    <PillButton onClick={() => onOpenInquiry('student')}>
                      Join ecosystem
                    </PillButton>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

