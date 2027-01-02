import React from 'react';
import { useTransactions } from '../context/TransactionContext';

export const DeviceInsightPage: React.FC = () => {
  const { verifyThreshold, reviewThreshold } = useTransactions();

  return (
    <div className="surface-card">
      <div className="scaffold-banner">
        <strong>Device Insight scaffold ready.</strong> Add ECharts identity
        coverage breakdown, Full vs. No-Identity score comparison, and
        interactive threshold sliders (currently {verifyThreshold} /{' '}
        {reviewThreshold}).
      </div>
      <h2 style={{ marginTop: 0 }}>Device insight &amp; threshold lab</h2>
      <p style={{ color: '#475569' }}>
        Compare full-feature scoring against fallback scoring when device
        identity records are absent (~76% of transactions).
      </p>
    </div>
  );
};
