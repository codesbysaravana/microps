import React from 'react';
import type { BillingOverview } from '../../services/billingService';

interface CurrentSubscriptionCardProps {
  overview?: BillingOverview | null;
  onUpgradeClick?: () => void;
  onManagePortalClick?: () => void;
}

const Meter: React.FC<{ label: string; used: number; limit: number; pct: number; unit: string }> = ({ label, used, limit, pct, unit }) => (
  <div className="space-y-2">
    <div className="flex justify-between text-sm text-text-secondary">
      <span>{label}</span>
      <span className="text-ink font-mono text-xs">{used} / {limit} {unit}</span>
    </div>
    <div className="w-full h-1.5 bg-canvas rounded-full overflow-hidden border border-line">
      <div className="h-full bg-gold transition-all duration-500" style={{ width: `${Math.min(100, pct)}%` }}></div>
    </div>
  </div>
);

export const CurrentSubscriptionCard: React.FC<CurrentSubscriptionCardProps> = ({ overview, onUpgradeClick, onManagePortalClick }) => {
  const planName = overview?.plan?.name;
  const planTier = overview?.plan?.tier;
  const buildMetric = overview?.usage?.find((u) => u.metricKey === 'build_minutes');
  const egressMetric = overview?.usage?.find((u) => u.metricKey === 'egress_gb');

  return (
    <div className="mb-10 bg-surface border border-line rounded-surface p-6 sm:p-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="font-eyebrow text-[10px] uppercase tracking-widest text-text-muted">Current plan</span>
            {planTier && (
              <span className="px-2.5 py-0.5 rounded-pill text-[10px] font-eyebrow uppercase tracking-wider text-gold border border-line">
                {planTier}
              </span>
            )}
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-ink">
            {planName || 'No plan data'}
            {overview?.organization?.name && (
              <span className="text-sm font-mono text-text-muted font-normal ml-3">({overview.organization.name})</span>
            )}
          </h2>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          {planTier && planTier !== 'FREE' && onManagePortalClick && (
            <button
              type="button"
              onClick={onManagePortalClick}
              className="px-5 py-2.5 bg-surface hover:bg-surface-elevated text-ink border border-line hover:border-line-strong text-sm font-medium rounded-pill transition-all"
            >
              Stripe Customer Portal
            </button>
          )}
          <button
            type="button"
            onClick={onUpgradeClick}
            className="px-5 py-2.5 bg-ink hover:bg-ink/90 text-canvas text-sm font-medium rounded-pill transition-all"
          >
            See plans
          </button>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-line grid grid-cols-1 sm:grid-cols-2 gap-6">
        {buildMetric ? (
          <Meter label="Build minutes used" used={buildMetric.used} limit={buildMetric.limit} pct={buildMetric.percentage} unit="min" />
        ) : (
          <p className="text-sm text-text-muted">No build usage recorded.</p>
        )}
        {egressMetric ? (
          <Meter label="Egress bandwidth" used={egressMetric.used} limit={egressMetric.limit} pct={egressMetric.percentage} unit="GB" />
        ) : (
          <p className="text-sm text-text-muted">No bandwidth usage recorded.</p>
        )}
      </div>
    </div>
  );
};
