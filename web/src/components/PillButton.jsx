import { ArrowUpRight } from '@phosphor-icons/react';

/**
 * Button-in-button pill CTA (concentric trailing circular icon).
 * Always single-line, accessible WCAG AA contrast, tactile spring press.
 */
export function PillButton({
  children,
  onClick,
  href,
  target,
  rel,
  variant = 'primary',
  icon: Icon = ArrowUpRight,
  showIcon = true,
  className = '',
  type = 'button',
  disabled = false,
}) {
  const base =
    'group inline-flex items-center justify-center gap-2.5 rounded-full font-medium text-sm whitespace-nowrap transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  const padding = showIcon ? 'pl-5 pr-1.5 py-1.5' : 'px-6 py-3';

  const variants = {
    primary:
      'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white shadow-[0_10px_28px_-12px_rgba(47,107,255,0.55)]',
    secondary:
      'bg-[var(--bg-elevated)] hover:bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-strong)]',
    ghost:
      'bg-transparent hover:bg-[var(--shell-bg)] text-[var(--text-primary)] border border-[var(--border)]',
    lightOnDark:
      'bg-white hover:bg-slate-100 text-[#0b1220] shadow-[0_12px_30px_-14px_rgba(255,255,255,0.35)]',
  };

  const iconWrapper = {
    primary: 'bg-white/18 text-white',
    secondary: 'bg-[var(--shell-bg)] text-[var(--text-primary)]',
    ghost: 'bg-[var(--shell-bg)] text-[var(--text-primary)]',
    lightOnDark: 'bg-[#0b1220]/10 text-[#0b1220]',
  };

  const content = (
    <>
      <span>{children}</span>
      {showIcon && (
        <span
          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105 ${iconWrapper[variant]}`}
        >
          <Icon className="w-4 h-4" weight="bold" />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        className={`${base} ${padding} ${variants[variant]} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${padding} ${variants[variant]} ${className}`}
    >
      {content}
    </button>
  );
}

