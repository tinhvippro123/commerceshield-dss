import React from 'react';
import type { RiskLevel } from '../../types/transaction';

interface ScoreBarProps {
  score: number;
  level: RiskLevel;
}

export const ScoreBar: React.FC<ScoreBarProps> = ({ score, level }) => {
  const color =
    level === 'High' ? '#dc2626' : level === 'Medium' ? '#d97706' : '#16a34a';

  return (
    <div className="score-widget">
      <div className="score-number-row">
        <span className="score-number" style={{ color }}>
          {score}
        </span>
        <span className="score-caption">Illustrative risk / 100</span>
      </div>
      <div className="score-track">
        <div
          className="score-fill"
          style={{ width: `${Math.min(100, Math.max(0, score))}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
};
