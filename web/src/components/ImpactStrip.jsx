import { IMPACT_METRICS, REACH_CITIES } from '../data/interactupData.js';

export function ImpactStrip() {
  return (
    <section
      aria-label="National impact overview"
      className="border-y border-[var(--border)] bg-[var(--bg-elevated)]/60"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {IMPACT_METRICS.map((metric) => (
            <div key={metric.label}>
              <div className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] tracking-[-0.035em] text-[var(--text-primary)] font-mono-num">
                {metric.value}
              </div>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)] leading-snug max-w-[24ch]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Single tasteful marquee on the entire page */}
      <div className="marquee-wrap border-t border-[var(--border)] py-4 overflow-hidden select-none">
        <div className="marquee-track flex items-center gap-10 pr-10">
          {[...REACH_CITIES, ...REACH_CITIES].map((city, idx) => (
            <span
              key={`${city}-${idx}`}
              className="text-sm font-medium text-[var(--text-muted)] whitespace-nowrap tracking-tight"
            >
              {city}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

