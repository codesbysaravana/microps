import React from 'react';

/** Shared surface: dark card, 16px radius, faint 1px border. */
export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className = '', ...props }) => (
  <div
    className={`rounded-2xl border border-white/10 bg-surface-elevated/60 transition-colors duration-300 hover:border-gold/40 ${className}`}
    {...props}
  />
);

/** Small mono label chip (accent by default). */
export const Chip: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <span
    className={`inline-block px-3 py-1 rounded-full border border-gold/25 bg-gold/10 text-gold font-mono text-[11px] uppercase tracking-widest ${className}`}
  >
    {children}
  </span>
);

/** Section title block: optional chip, serif headline, muted paragraph. */
export const SectionHeader: React.FC<{
  chip?: string;
  title: React.ReactNode;
  subtitle?: string;
}> = ({ chip, title, subtitle }) => (
  <div className="text-center mb-16 space-y-4">
    {chip && <Chip>{chip}</Chip>}
    <h2 className="font-headline-md text-3xl sm:text-5xl font-semibold text-ivory">{title}</h2>
    {subtitle && <p className="font-body-md text-base sm:text-lg text-neutral-400 max-w-2xl mx-auto">{subtitle}</p>}
  </div>
);

/** Feature card: line icon, title, text, footer link label. */
export const FeatureCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  text: string;
  cta: string;
}> = ({ icon, title, text, cta }) => (
  <Card className="p-8 flex flex-col justify-between group">
    <div>
      <div className="w-11 h-11 rounded-xl border border-white/10 flex items-center justify-center text-gold mb-6">
        {icon}
      </div>
      <h3 className="font-body-md text-xl font-semibold text-ivory mb-3">{title}</h3>
      <p className="font-body-md text-sm text-neutral-400 leading-relaxed">{text}</p>
    </div>
    <div className="mt-8 pt-4 border-t border-white/10 font-mono text-xs text-gold flex items-center gap-1">
      <span>{cta}</span>
      <span className="transition-transform group-hover:translate-x-1">→</span>
    </div>
  </Card>
);
