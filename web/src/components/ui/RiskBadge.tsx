import React from 'react';
import type { RiskLevel } from '../../types/transaction';

interface RiskBadgeProps {
  level: RiskLevel;
}

export const RiskBadge: React.FC<RiskBadgeProps> = ({ level }) => {
  const cls =
    level === 'High'
      ? 'risk-badge risk-high'
      : level === 'Medium'
        ? 'risk-badge risk-medium'
        : 'risk-badge risk-low';

  return <span className={cls}>{level}</span>;
};
