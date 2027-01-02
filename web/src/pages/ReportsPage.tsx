import React from 'react';
import { useTransactions } from '../context/TransactionContext';

export const ReportsPage: React.FC = () => {
  const { decisions } = useTransactions();

  return (
    <div className="surface-card">
      <div className="scaffold-banner">
        <strong>Reports &amp; Audit Trail scaffold ready.</strong> Add summary
        KPI cards, action/analyst filters, full audit table, and Export CSV
        download button.
      </div>
      <h2 style={{ marginTop: 0 }}>Reports &amp; decision audit trail</h2>
      <p style={{ color: '#475569' }}>
        Decisions recorded in current demo session:{' '}
        <strong>{decisions.length}</strong>
      </p>
    </div>
  );
};
