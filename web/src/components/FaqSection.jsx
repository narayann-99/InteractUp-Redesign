import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from '@phosphor-icons/react';
import { FAQ_ITEMS } from '../data/interactupData.js';

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[900px] mx-auto">
        <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-[var(--text-primary)]">
          Common questions
        </h2>

        <div className="mt-8 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border)] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-display font-semibold text-base sm:text-lg text-[var(--text-primary)]">
                    {item.q}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[var(--shell-bg)] flex items-center justify-center shrink-0 text-[var(--text-primary)]">
                    {isOpen ? (
                      <Minus className="w-4 h-4" weight="bold" />
                    ) : (
                      <Plus className="w-4 h-4" weight="bold" />
                    )}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

