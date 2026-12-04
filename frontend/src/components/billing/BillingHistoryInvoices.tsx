import { Badge } from '../ui/primitives';
import React from 'react';
import type { Invoice } from '../../services/billingService';

interface BillingHistoryInvoicesProps {
  invoices?: Invoice[];
}

export const BillingHistoryInvoices: React.FC<BillingHistoryInvoicesProps> = ({ invoices }) => {
  const rows = (invoices ?? []).map((inv) => ({
    id: inv.invoice_number,
    date: new Date(inv.created_at).toLocaleDateString() || inv.billing_period,
    amount: `$${(inv.amount_paid_cents / 100).toFixed(2)}`,
    status: inv.status,
    period: inv.billing_period,
  }));

  return (
    <div className="bg-surface border border-line rounded-surface overflow-hidden mb-10">
      <div className="p-6 border-b border-line">
        <h3 className="text-lg font-semibold text-ink">Invoices</h3>
      </div>
      {rows.length === 0 ? (
        <p className="p-6 text-sm text-text-muted">No invoices yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-text-muted font-eyebrow text-[10px] uppercase tracking-wider border-b border-line">
                <th className="py-3 px-6 font-normal">Invoice</th>
                <th className="py-3 px-6 font-normal">Date</th>
                <th className="py-3 px-6 font-normal">Period</th>
                <th className="py-3 px-6 font-normal">Amount</th>
                <th className="py-3 px-6 font-normal">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-text-secondary">
              {rows.map((inv) => (
                <tr key={inv.id}>
                  <td className="py-3 px-6 text-ink font-mono text-xs">{inv.id}</td>
                  <td className="py-3 px-6">{inv.date}</td>
                  <td className="py-3 px-6">{inv.period}</td>
                  <td className="py-3 px-6 text-ink tabular-nums">{inv.amount}</td>
                  <td className="py-3 px-6">
                    <Badge tone={/paid|success/i.test(String(inv.status)) ? 'success' : /fail|uncollect|void/i.test(String(inv.status)) ? 'danger' : /open|pending|due/i.test(String(inv.status)) ? 'warning' : 'neutral'}>{inv.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
