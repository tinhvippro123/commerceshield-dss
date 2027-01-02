import React from 'react';
import { useTransactions } from '../context/TransactionContext';

export const CheckoutReplayPage: React.FC = () => {
  const { transactions } = useTransactions();

  return (
    <div className="surface-card">
      <div className="scaffold-banner">
        <strong>Checkout Replay scaffold ready.</strong> Implement Start / Pause
        / Reset controls, speed selector (1x–10x), auto-pause on missing
        identity, and the 3-step pipeline (Received &rarr; Scored &rarr;
        Decided).
      </div>
      <h2 style={{ marginTop: 0 }}>Checkout replay</h2>
      <p style={{ color: '#475569' }}>
        Loaded <strong>{transactions.length}</strong> simulated transactions
        ready for offline stream replay. No real payment gateway is connected.
      </p>
    </div>
  );
};
