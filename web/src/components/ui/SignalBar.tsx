import React from 'react';
import type { RiskSignal } from '../../types/transaction';

interface SignalBarProps {
  signal: RiskSignal;
}

export const SignalBar: React.FC<SignalBarProps> = ({ signal }) => {
  const pct = Math.round(Math.min(1, Math.max(0, signal.value)) * 100);
  const barColor = pct >= 70 ? '#2563eb' : pct >= 45 ? '#0d9488' : '#64748b';

  return (
    <div className="signal-row">
      <div className="signal-label-row">
        <span>{signal.name}</span>
        <span className="signal-pct">{pct}%</span>
      </div>
      <div className="signal-track">
        <div
          className="signal-fill"
          style={{ width: `${pct}%`, backgroundColor: barColor }}
        />
      </div>
    </div>
  );
};
