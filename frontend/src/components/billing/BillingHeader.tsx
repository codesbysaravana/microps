import React from 'react';
import { PageHeader } from '../ui/primitives';

export const BillingHeader: React.FC = () => {
  return (
    <PageHeader
      title="Billing"
      description="Your plan and recorded usage. Paid plans and limits are set up in the database, but payments are not switched on yet and limits are not enforced."
    />
  );
};
