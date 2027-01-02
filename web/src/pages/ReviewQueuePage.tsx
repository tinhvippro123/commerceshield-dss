import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTransactions } from '../context/TransactionContext';
import { RiskBadge } from '../components/ui/RiskBadge';

export const ReviewQueuePage: React.FC = () => {
  const { transactions } = useTransactions();
  const navigate = useNavigate();

  return (
    <div className="surface-card">
      <div className="scaffold-banner">
        <strong>Review Queue scaffold ready.</strong> Add search box, Risk /
        Identity / Status filter dropdowns, sorting, and pagination (15–20 rows
        per page).
      </div>
      <h2 style={{ marginTop: 0 }}>Review queue</h2>
      <table className="data-table">
        <thead>
          <tr>
            <th>Payment ID</th>
            <th>Amount (USD)</th>
            <th>Product / Card</th>
            <th>Identity</th>
            <th>Score</th>
            <th>Risk</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => (
            <tr
              key={tx.transaction_id}
              onClick={() => navigate(`/cases/${tx.transaction_id}`)}
            >
              <td>
                <strong>TX-{tx.transaction_id}</strong>
              </td>
              <td>${tx.transaction_amt.toFixed(2)}</td>
              <td>
                {tx.product_cd} &middot; {tx.card4} ({tx.card6})
              </td>
              <td>
                {tx.identity_missing
                  ? 'Missing'
                  : tx.identity?.device_type ?? 'Available'}
              </td>
              <td>
                <strong>{tx.score}</strong>
              </td>
              <td>
                <RiskBadge level={tx.risk_level} />
              </td>
              <td>{tx.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
