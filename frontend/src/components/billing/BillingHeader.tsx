import React from 'react';

export const BillingHeader: React.FC = () => {
  return (
    <div className="mb-10 flex flex-col gap-2 border-b border-line pb-6 select-none">
      <h1 className="text-3xl sm:text-4xl font-semibold text-ink tracking-tight">Billing</h1>
      <p className="text-sm text-text-secondary max-w-2xl">
        Your plan and recorded usage. Paid plans and limits are set up in the database, but payments are not switched on yet and limits are not enforced.
      </p>
    </div>
  );
};
