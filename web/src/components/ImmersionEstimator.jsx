import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy } from '@phosphor-icons/react';
import { IMMERSION_DAYS } from '../data/interactupData.js';
import { PillButton } from './PillButton.jsx';

const BASE_RATE = 3000; // Verified from interactup.in/immersion.html

const OPTIONAL_TRACKS = [
  { id: 'industry', label: 'Industry and startup studio visit', perStudent: 450 },
  { id: 'heritage', label: 'Curated Delhi heritage circuit', perStudent: 350 },
  { id: 'finale', label: 'Live music jam and awards night', perStudent: 500 },
];

export function ImmersionEstimator({ onOpenInquiry, reducedMotion }) {
  const [students, setStudents] = useState(40);
  const [days, setDays] = useState(3);
  const [activeDayIdx, setActiveDayIdx] = useState(0);
  const [selectedAddons, setSelectedAddons] = useState(['heritage']);
  const [copied, setCopied] = useState(false);

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(() => {
    const basePerStudent = BASE_RATE * days;
    const addonsPerStudent = OPTIONAL_TRACKS.filter((t) =>
      selectedAddons.includes(t.id)
    ).reduce((acc, t) => acc + t.perStudent, 0);
    const totalPerStudent = basePerStudent + addonsPerStudent;
    const grandTotal = totalPerStudent * students;
    return { basePerStudent, addonsPerStudent, totalPerStudent, grandTotal };
  }, [students, days, selectedAddons]);

  const formatINR = (amount) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);

  const copySummary = () => {
    const addons = OPTIONAL_TRACKS.filter((t) => selectedAddons.includes(t.id))
      .map((t) => t.label)
      .join(', ');
    const text = `InteractUp New Delhi Immersion Estimate: ${students} students, ${days} days. Approx ${formatINR(estimate.totalPerStudent)} per student (${formatINR(estimate.grandTotal)} total). Optional modules: ${addons || 'Core programme only'}.`;
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  };

  return (
    <section id="immersion" className="scroll-mt-6 py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1320px] mx-auto">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] leading-[1.08] text-[var(--text-primary)]">
            New Delhi University Immersion.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            Multi-day experiential cohorts built for Deans, IQAC, and Placement Cells. Model your department budget and inspect the modular schedule live.
          </p>
        </motion.div>

        {/* Full-bleed atmospheric architectural photograph */}
        <div className="mt-10 bezel-shell">
          <div className="bezel-core overflow-hidden">
            <div className="aspect-[21/9] min-h-[220px] w-full overflow-hidden">
              <img
                src="/images/delhi-immersion.jpg"
                alt="New Delhi institutional campus architecture at twilight"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Sliders + Add-ons */}
              <div className="lg:col-span-7 space-y-8">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label htmlFor="cohort-size" className="text-sm font-semibold text-[var(--text-primary)]">
                      Cohort size
                    </label>
                    <span className="font-mono-num text-sm font-semibold text-[var(--accent)]">
                      {students} students
                    </span>
                  </div>
                  <input
                    id="cohort-size"
                    type="range"
                    min={20}
                    max={200}
                    step={5}
                    value={students}
                    onChange={(e) => setStudents(Number(e.target.value))}
                    className="iu-range"
                  />
                  <div className="flex justify-between text-xs text-[var(--text-muted)] mt-2 font-mono-num">
                    <span>20 min</span>
                    <span>200 max</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label htmlFor="immersion-days" className="text-sm font-semibold text-[var(--text-primary)]">
                      Programme duration
                    </label>
                    <span className="font-mono-num text-sm font-semibold text-[var(--accent)]">
                      {days} days
                    </span>
                  </div>
                  <input
                    id="immersion-days"
                    type="range"
                    min={2}
                    max={7}
                    step={1}
                    value={days}
                    onChange={(e) => setDays(Number(e.target.value))}
                    className="iu-range"
                  />
                  <div className="flex justify-between text-xs text-[var(--text-muted)] mt-2 font-mono-num">
                    <span>2-day core</span>
                    <span>7-day extended</span>
                  </div>
                </div>

                <div>
                  <div className="text-sm font-semibold text-[var(--text-primary)] mb-3">
                    Optional modules (indicative add-ons)
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {OPTIONAL_TRACKS.map((addon) => {
                      const active = selectedAddons.includes(addon.id);
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          onClick={() => toggleAddon(addon.id)}
                          className={`text-left p-3.5 rounded-2xl border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--text-primary)]'
                              : 'bg-[var(--bg-subtle)] border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                          }`}
                        >
                          <div className="text-xs font-medium leading-snug">
                            {addon.label}
                          </div>
                          <div className="mt-2 font-mono-num text-xs text-[var(--accent)]">
                            +{formatINR(addon.perStudent)} / student
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Day-by-day modular itinerary tabs */}
                <div className="pt-6 border-t border-[var(--border)]">
                  <div className="flex flex-wrap gap-2 mb-5">
                    {IMMERSION_DAYS.map((d, idx) => (
                      <button
                        key={d.day}
                        type="button"
                        onClick={() => setActiveDayIdx(idx)}
                        className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                          activeDayIdx === idx
                            ? 'bg-[var(--text-primary)] text-[var(--bg)]'
                            : 'bg-[var(--shell-bg)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {d.day}
                      </button>
                    ))}
                  </div>
                  <h3 className="font-display font-semibold text-lg text-[var(--text-primary)]">
                    {IMMERSION_DAYS[activeDayIdx].title}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {IMMERSION_DAYS[activeDayIdx].items.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right investment summary card */}
              <div className="lg:col-span-5 bezel-core-accent p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-medium text-white/75">
                    Indicative cohort investment
                  </div>
                  <div className="mt-3 font-display font-bold text-4xl sm:text-5xl tracking-[-0.03em] font-mono-num text-white">
                    {formatINR(estimate.grandTotal)}
                  </div>
                  <p className="mt-2 text-sm text-white/80 font-mono-num">
                    {formatINR(estimate.totalPerStudent)} per student for {days} days
                  </p>

                  <div className="mt-8 space-y-3 text-sm text-white/85 border-t border-white/15 pt-6">
                    <div className="flex justify-between">
                      <span>Core programme (₹3,000 x {days}d)</span>
                      <span className="font-mono-num">{formatINR(estimate.basePerStudent)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Selected optional modules</span>
                      <span className="font-mono-num">{formatINR(estimate.addonsPerStudent)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Faculty summary report</span>
                      <span>Included</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3">
                  <PillButton
                    variant="lightOnDark"
                    className="w-full justify-between"
                    onClick={() => onOpenInquiry('college')}
                  >
                    Request proposal
                  </PillButton>
                  <button
                    type="button"
                    onClick={copySummary}
                    className="h-11 rounded-full bg-white/14 hover:bg-white/20 text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'Estimate copied' : 'Copy estimate summary'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

