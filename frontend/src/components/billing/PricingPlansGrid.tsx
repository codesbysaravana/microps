import React, { useState } from 'react';
import { Toast } from '../ui/primitives';

interface PricingPlansGridProps {
  onSelectTier?: (tier: string) => void;
}

// Plan names, prices and limits as seeded in the database (init_enterprise_schema.ts).
// Limits are recorded but not enforced yet.
const PLANS = [{"tier": "FREE", "name": "Hobby", "price": "$0", "cta": "Start with Hobby", "limits": [["3", "projects"], ["10", "deployments"], ["100", "build minutes"], ["50 GB", "egress"], ["No", "custom domains"]]}, {"tier": "PRO", "name": "Pro", "price": "$29", "cta": "Choose Pro", "limits": [["25", "projects"], ["200", "deployments"], ["1,000", "build minutes"], ["500 GB", "egress"], ["Yes", "custom domains"]]}, {"tier": "ULTRA", "name": "Ultra", "price": "$99", "cta": "Choose Ultra", "limits": [["100", "projects"], ["1,000", "deployments"], ["5,000", "build minutes"], ["2,500 GB", "egress"], ["Yes", "custom domains"]]}, {"tier": "ENTERPRISE", "name": "Enterprise", "price": "$499", "cta": "Choose Enterprise", "limits": [["9,999", "projects"], ["99,999", "deployments"], ["50,000", "build minutes"], ["25,000 GB", "egress"], ["Yes", "custom domains"]]}] as const;

export const PricingPlansGrid: React.FC<PricingPlansGridProps> = ({ onSelectTier }) => {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  return (
    <div className="mb-10">
      {toastMessage && <Toast message={toastMessage} type="info" onDismiss={() => setToastMessage(null)} />}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch select-none">
        {PLANS.map((plan) => (
          <div key={plan.tier} className="bg-surface border border-line rounded-surface p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-semibold text-ink">{plan.name}</h3>
              <div className="flex items-baseline gap-1 my-3">
                <span className="text-4xl font-semibold text-ink tracking-tight">{plan.price}</span>
                <span className="text-xs text-text-muted">/mo</span>
              </div>
              <ul className="space-y-3 mt-6 mb-8 text-sm text-text-secondary">
                {plan.limits.map(([value, label]) => (
                  <li key={label} className="flex items-center justify-between border-b border-line pb-2">
                    <span>{label}</span>
                    <span className="text-ink font-mono text-xs">{value}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => (onSelectTier ? onSelectTier(plan.tier) : setToastMessage(`Selected ${plan.name}.`))}
              className="w-full py-2.5 border border-line hover:border-gold text-ink hover:text-gold text-sm font-medium rounded-pill transition-colors"
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
