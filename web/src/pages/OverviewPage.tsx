import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTransactions } from '../context/TransactionContext';
import { KpiCard } from '../components/ui/KpiCard';
import { RiskBadge } from '../components/ui/RiskBadge';

export const OverviewPage: React.FC = () => {
  const { transactions } = useTransactions();
  const navigate = useNavigate();

  const totalPayments = transactions.length;
  const inReviewCount = transactions.filter(
    (t) => t.recommended_action === 'Review'
  ).length;
  const missingIdentityPct =
    totalPayments > 0
      ? Math.round(
          (transactions.filter((t) => t.identity_missing).length /
            totalPayments) *
            100
        )
      : 0;

  return (
    <div>
      <div className="scaffold-banner">
        <strong>Overview scaffold ready.</strong> Expand this page with time /
        risk filters, ECharts <em>Review volume by time</em>, and the Selected
        Item preview panel (see Trello card checklist).
      </div>

      <div className="kpi-grid">
        <KpiCard
          label="Payments"
          value={totalPayments}
          subtitle="Demo session"
          accentColor="#2563eb"
        />
        <KpiCard
          label="In review"
          value={inReviewCount}
          subtitle="Pending"
          accentColor="#0d9488"
        />
        <KpiCard
          label="Identity missing"
          value={`${missingIdentityPct}%`}
          subtitle="Illustrative"
          accentColor="#dc2626"
        />
      </div>

      <div className="surface-card">
        <h3 style={{ marginTop: 0 }}>Payment review (starter preview)</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Payment</th>
              <th>Amount (u.)</th>
              <th>Identity</th>
              <th>Risk</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {transactions.slice(0, 5).map((tx) => (
              <tr
                key={tx.transaction_id}
                onClick={() => navigate(`/cases/${tx.transaction_id}`)}
              >
                <td>
                  <strong>TX-{tx.transaction_id}</strong>
                </td>
                <td>{tx.transaction_amt.toFixed(2)}</td>
                <td>{tx.identity_missing ? 'Missing' : 'Available'}</td>
                <td>
                  <RiskBadge level={tx.risk_level} />
                </td>
                <td>{tx.recommended_action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
