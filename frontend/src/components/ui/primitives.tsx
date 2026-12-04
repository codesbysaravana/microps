import React from 'react';

/* ─────────────────────────────────────────────
   MicrOps Design Primitives
   Enforces 8pt grid, type scale, brand colors.
   ───────────────────────────────────────────── */

// ── Card ──────────────────────────────────────
interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'elevated' | 'accent';
  padding?: 'sm' | 'md' | 'lg';
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  variant = 'default',
  padding = 'md',
}) => {
  const base = 'rounded-surface border transition-colors';
  const variants = {
    default: 'bg-surface border-line',
    elevated: 'bg-surface-elevated border-line',
    accent: 'bg-surface border-gold/30',
  };
  const paddings = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <div className={`${base} ${variants[variant]} ${paddings[padding]} ${className}`}>
      {children}
    </div>
  );
};


// ── SectionHeader ─────────────────────────────
interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  action,
  size = 'md',
}) => {
  const sizes = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-2xl',
  };

  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <h3 className={`font-headline-md ${sizes[size]} text-ivory font-semibold tracking-tight`}>
          {title}
        </h3>
        {subtitle && (
          <p className="text-xs text-text-secondary mt-0.5 font-mono">{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
};


// ── StatCard ──────────────────────────────────
interface StatCardProps {
  label: string;
  value: string;
  status?: 'healthy' | 'warning' | 'critical' | 'neutral';
  statusText?: string;
  icon?: React.ReactNode;
  footer?: React.ReactNode;
  /** Recorded usage against its limit; shows a ring only when the limit is above zero. */
  ring?: { value: number; max: number };
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  status = 'neutral',
  statusText,
  icon,
  footer,
  ring,
}) => {
  const statusColors = {
    healthy: 'text-success',
    warning: 'text-warning',
    critical: 'text-error',
    neutral: 'text-text-secondary',
  };

  return (
    <Card className="flex flex-col justify-between min-h-[200px]">
      <div className="flex items-center justify-between">
        {icon && <span className="text-text-muted">{icon}</span>}
        <div className="ml-auto flex items-center gap-3">
          {statusText && (
            <span className={`font-mono text-xs font-medium ${statusColors[status]}`}>
              {statusText}
            </span>
          )}
          {ring && <Ring value={ring.value} max={ring.max} size={36} stroke={4} />}
        </div>
      </div>

      <div className="my-4">
        <div className="text-4xl font-semibold font-headline-md tracking-tight text-ivory">
          {value}
        </div>
        <div className="font-mono text-[11px] uppercase tracking-wider text-text-muted mt-1.5">
          {label}
        </div>
      </div>

      {footer && (
        <div className="pt-3 border-t border-border-subtle">{footer}</div>
      )}
    </Card>
  );
};


// ── Ring ──────────────────────────────────────
/** Progress ring: `value` of `max`, share filled clockwise. Draws nothing when there is no limit. */
export const Ring: React.FC<{ value: number; max: number; size?: number; stroke?: number; children?: React.ReactNode }> = ({ value, max, size = 48, stroke = 5, children }) => {
  if (!(max > 0)) return null;
  const share = Math.min(1, Math.max(0, value / max));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }} role="img" aria-label={`${Math.round(share * 100)}% used`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="stroke-white/10" />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} strokeLinecap="round" className={`${share > 0.8 ? 'stroke-warning' : 'stroke-gold'} transition-[stroke-dashoffset] duration-700`} strokeDasharray={c} strokeDashoffset={c * (1 - share)} />
      </svg>
      {children && <div className="absolute inset-0 grid place-items-center text-center">{children}</div>}
    </div>
  );
};


// ── StatusBadge ───────────────────────────────
interface StatusBadgeProps {
  status: 'deploying' | 'success' | 'failed' | 'pending' | 'testing' | 'building';
  label?: string;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  label,
  size = 'sm',
}) => {
  const configs = {
    deploying: { bg: 'bg-gold/10', text: 'text-gold', dot: 'bg-gold animate-pulse' },
    success: { bg: 'bg-success/10', text: 'text-success', dot: 'bg-success' },
    failed: { bg: 'bg-error/10', text: 'text-error', dot: 'bg-error' },
    pending: { bg: 'bg-white/5', text: 'text-text-muted', dot: 'bg-text-muted' },
    testing: { bg: 'bg-info/10', text: 'text-info', dot: 'bg-info' },
    building: { bg: 'bg-gold/10', text: 'text-gold', dot: 'bg-gold animate-pulse' },
  };

  const defaultLabels = {
    deploying: 'Deploying',
    success: 'Healthy',
    failed: 'Failed',
    pending: 'Pending',
    testing: 'Testing',
    building: 'Building',
  };

  const c = configs[status];
  const displayLabel = label || defaultLabels[status];
  const sizeClasses = size === 'sm' ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-xs';

  return (
    <span className={`inline-flex items-center gap-1.5 ${sizeClasses} rounded-pill font-sans font-medium ${c.bg} ${c.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
      <span>{displayLabel}</span>
    </span>
  );
};


// ── Badge ─────────────────────────────────────
/** Soft pill: tinted background, no border. */
export const Badge: React.FC<{ tone?: 'neutral' | 'brand' | 'success' | 'warning' | 'danger'; children: React.ReactNode }> = ({ tone = 'neutral', children }) => {
  const tones = {
    neutral: 'bg-white/5 text-text-secondary',
    brand: 'bg-gold/10 text-gold',
    success: 'bg-success/10 text-success',
    warning: 'bg-warning/10 text-warning',
    danger: 'bg-error/10 text-error',
  };
  return <span className={`inline-flex items-center rounded-pill px-2.5 py-0.5 text-[11px] font-medium ${tones[tone]}`}>{children}</span>;
};


// ── FormField ─────────────────────────────────
interface FormFieldProps {
  label: string;
  children: React.ReactNode;
  hint?: string;
}

export const FormField: React.FC<FormFieldProps> = ({ label, children, hint }) => {
  return (
    <div>
      <label className="block text-text-secondary mb-1.5 uppercase tracking-wider text-[11px] font-mono">
        {label}
      </label>
      {children}
      {hint && (
        <p className="text-[11px] text-text-muted mt-1 font-mono">{hint}</p>
      )}
    </div>
  );
};


// ── Input ─────────────────────────────────────
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input: React.FC<InputProps> = ({ className = '', ...props }) => {
  return (
    <input
      className={`w-full bg-canvas border border-line rounded-control px-3 py-2.5 text-ivory text-sm font-mono focus:border-gold focus:outline-none transition-colors ${className}`}
      {...props}
    />
  );
};


// ── Select ────────────────────────────────────
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  children: React.ReactNode;
}

export const Select: React.FC<SelectProps> = ({ className = '', children, ...props }) => {
  return (
    <select
      className={`w-full bg-canvas border border-line rounded-control px-3 py-2.5 text-ivory text-sm font-mono focus:border-gold focus:outline-none transition-colors ${className}`}
      {...props}
    >
      {children}
    </select>
  );
};


// ── EmptyState ────────────────────────────────
interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  action,
}) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-surface/40 py-16 px-8 text-center">
      {icon && <div className="text-text-muted mb-4">{icon}</div>}
      <h3 className="text-xl font-medium tracking-tight text-ivory mb-2 text-balance">{title}</h3>
      <p className="text-[13px] text-text-secondary max-w-md mb-6 text-pretty">{description}</p>
      {action}
    </div>
  );
};


// ── PageHeader ────────────────────────────────
interface PageHeaderProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  eyebrow?: React.ReactNode;
  actions?: React.ReactNode;
}

/** One header for every app tab: title, one muted line, actions on the right. */
export const PageHeader: React.FC<PageHeaderProps> = ({ title, description, eyebrow, actions }) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-line">
      <div className="min-w-0">
        {eyebrow && (
          <div className="text-[10px] font-eyebrow text-text-muted uppercase tracking-widest mb-2">{eyebrow}</div>
        )}
        <h1 className="text-[26px] leading-tight font-semibold text-ink tracking-[-0.02em] text-balance">{title}</h1>
        {description && (
          <p className="mt-1.5 text-[13px] text-text-secondary max-w-2xl text-pretty">{description}</p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-3 shrink-0">{actions}</div>}
    </div>
  );
};


// ── LoadError ─────────────────────────────────
/** A failed load: one line, an icon, and the reason. */
export const LoadError: React.FC<{ message: string; action?: React.ReactNode }> = ({ message, action }) => {
  return (
    <div role="alert" className="flex items-start gap-3 rounded-2xl border border-error/30 bg-error/5 px-5 py-4">
      <svg className="w-4 h-4 mt-0.5 shrink-0 text-error" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v4m0 4h.01M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z" />
      </svg>
      <p className="flex-1 text-[13px] text-ink">{message}</p>
      {action}
    </div>
  );
};


// ── Skeleton ──────────────────────────────────
/** A quiet placeholder block shown while a list loads. */
export const Skeleton: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div aria-hidden className={`sheen relative overflow-hidden rounded-lg bg-white/[0.05] ${className}`} />
);


// ── Toast ─────────────────────────────────────
interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  onDismiss: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'info', onDismiss }) => {
  const colors = {
    success: 'border-success/50 text-success',
    error: 'border-error/50 text-error',
    info: 'border-gold/50 text-gold',
  };

  React.useEffect(() => {
    const timer = setTimeout(onDismiss, 4000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  return (
    <div className={`fixed bottom-6 right-6 z-[100] bg-surface border ${colors[type]} rounded-lg px-5 py-3 font-mono text-sm shadow-2xl animate-fadeIn flex items-center gap-3`}>
      <span>{message}</span>
      <button onClick={onDismiss} className="text-text-muted hover:text-ivory text-lg leading-none">&times;</button>
    </div>
  );
};

// ── Dialog ────────────────────────────────────
/** Modal overlay: frosted scrim, Escape and outside-click close, focus moves in and returns, Tab stays inside, page scroll locks. */
export const Dialog: React.FC<{ onClose: () => void; children: React.ReactNode }> = ({ onClose, children }) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const closeRef = React.useRef(onClose);
  closeRef.current = onClose;

  React.useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const root = ref.current;
    const focusable = () =>
      Array.from(
        root?.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])') ?? [],
      );
    if (root && !root.contains(document.activeElement)) (focusable()[0] ?? root).focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        closeRef.current();
      } else if (e.key === 'Tab') {
        const items = focusable();
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, []);

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      tabIndex={-1}
      onMouseDown={(e) => { if (e.target === e.currentTarget) closeRef.current(); }}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 backdrop-blur-md p-4 outline-none animate-fadeIn"
    >
      {children}
    </div>
  );
};


// ── Tile ──────────────────────────────────────
interface TileProps {
  label: string;
  live?: boolean;
  /** When set, a corner button opens this title's content full size in a Dialog. */
  expandTitle?: string;
  expanded?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

/** Bento tile: small muted label top-left, optional live dot, optional expand to a dialog. */
export const Tile: React.FC<TileProps> = ({ label, live, expandTitle, expanded, className = '', children }) => {
  const [open, setOpen] = React.useState(false);
  return (
    <section aria-label={label} className={`relative min-w-0 rounded-2xl border bg-surface/60 ${live ? 'border-gold/40 shadow-[0_0_0_1px_rgba(212,175,55,0.15)]' : 'border-line'} ${className}`}>
      <div className="flex items-center justify-between gap-3 px-5 pt-4">
        <div className="flex items-center gap-2 text-[10px] font-eyebrow uppercase tracking-widest text-text-muted">
          {live && (
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
            </span>
          )}
          {label}
        </div>
        {expandTitle && (
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`Expand ${label}`}
            className="grid size-7 place-items-center rounded-lg text-text-muted transition-colors hover:bg-white/5 hover:text-ivory"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4" />
            </svg>
          </button>
        )}
      </div>
      <div className="px-5 pb-5 pt-3">{children}</div>
      {open && (
        <Dialog onClose={() => setOpen(false)}>
          <div className="flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-line bg-surface-elevated shadow-2xl animate-scaleIn">
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <h3 className="text-base font-semibold text-ink">{expandTitle}</h3>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="grid size-8 place-items-center rounded-lg text-text-muted hover:bg-white/5 hover:text-ivory">&times;</button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto p-6">{expanded ?? children}</div>
          </div>
        </Dialog>
      )}
    </section>
  );
};


// ── ConfirmModal ──────────────────────────────
interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
  variant?: 'danger' | 'primary';
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
  variant = 'danger',
}) => {
  if (!isOpen) return null;

  return (
    <Dialog onClose={onCancel}>
      <div className="bg-surface-elevated border border-border-subtle rounded-xl w-full max-w-md shadow-2xl overflow-hidden animate-scaleIn">
        <div className="p-6">
          <h3 className="text-xl font-bold text-ivory mb-2">{title}</h3>
          <p className="text-text-secondary text-sm leading-relaxed">{message}</p>
        </div>
        <div className="px-6 py-4 bg-surface-tertiary/30 border-t border-border-subtle flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-lg text-sm font-medium text-text-secondary hover:text-ivory hover:bg-surface-tertiary transition-colors"
          >
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              variant === 'danger'
                ? 'bg-error/10 text-error hover:bg-error hover:text-ivory border border-error/30 hover:border-error'
                : 'bg-gold/10 text-gold hover:bg-gold hover:text-obsidian border border-gold/30 hover:border-gold'
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </Dialog>
  );
};
