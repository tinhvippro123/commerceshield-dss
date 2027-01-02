import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTransactions } from '../context/TransactionContext';
import { RiskBadge } from '../components/ui/RiskBadge';
import { ScoreBar } from '../components/ui/ScoreBar';
import { SignalBar } from '../components/ui/SignalBar';

export const CaseDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { transactions, submitDecision, hasDecided, currentUser } =
    useTransactions();
  const [reason, setReason] = useState('');

  const tx = transactions.find((t) => String(t.transaction_id) === id);

  if (!tx) {
    return (
      <div className="surface-card">
        <p>Transaction not found.</p>
        <button
          type="button"
          className="btn-outline"
          onClick={() => navigate('/review-queue')}
        >
          Back to Review queue
        </button>
      </div>
    );
  }

  const decided = hasDecided(tx.transaction_id);

  const handleAction = (action: 'Allow' | 'Verify' | 'Review') => {
    if (!reason.trim()) {
      alert('Please enter a decision reason before saving.');
      return;
    }
    submitDecision(tx.transaction_id, action, reason);
  };

  return (
    <div className="surface-card">
      <div className="scaffold-banner">
        <strong>Case Detail scaffold ready.</strong> Enhance layout with full
        transaction &amp; device metadata, model comparison card, and RBAC
        viewer lock.
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ margin: 0 }}>TX-{tx.transaction_id}</h2>
          <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: 13 }}>
            Model: {tx.model_version} &middot; Status: {tx.status}
          </p>
        </div>
        <div>
          <RiskBadge level={tx.risk_level} />
        </div>
      </div>

      <ScoreBar score={tx.score} level={tx.risk_level} />

      <h4>Example signals</h4>
      {tx.signals.map((sig) => (
        <SignalBar key={sig.name} signal={sig} />
      ))}

      <div style={{ marginTop: 18 }}>
        <label
          htmlFor="decision-reason"
          style={{ display: 'block', fontWeight: 600, marginBottom: 6 }}
        >
          Decision reason (required)
        </label>
        <textarea
          id="decision-reason"
          rows={3}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Document evidence and reason for decision..."
          style={{
            width: '100%',
            padding: 10,
            borderRadius: 8,
            border: '1px solid #cbd5e1',
            fontFamily: 'inherit',
          }}
        />
        <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
          <button
            type="button"
            className="btn-primary"
            disabled={currentUser.role === 'Viewer'}
            onClick={() => handleAction('Review')}
          >
            Send to review
          </button>
          <button
            type="button"
            className="btn-outline"
            disabled={currentUser.role === 'Viewer'}
            onClick={() => handleAction('Verify')}
          >
            Verify
          </button>
          <button
            type="button"
            className="btn-outline"
            disabled={currentUser.role === 'Viewer'}
            onClick={() => handleAction('Allow')}
          >
            Allow
          </button>
        </div>
      </div>

      <div
        style={{
          marginTop: 18,
          padding: 12,
          borderRadius: 8,
          background: '#f8fafc',
          fontSize: 13,
        }}
      >
        <strong>Research ground-truth label: </strong>
        {decided
          ? tx.is_fraud === 1
            ? 'Fraud (isFraud = 1)'
            : 'Legitimate (isFraud = 0)'
          : 'Hidden until analyst decision is recorded'}
      </div>
    </div>
  );
};
