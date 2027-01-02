import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTransactions } from '../context/TransactionContext';
import type { UserRole } from '../types/transaction';

const DEMO_USERS: { username: string; fullName: string; role: UserRole }[] = [
  { username: 'analyst01', fullName: 'Alex Nguyen', role: 'Analyst' },
  { username: 'admin01', fullName: 'Morgan Tran', role: 'Admin' },
  { username: 'viewer01', fullName: ' Casey Le', role: 'Viewer' },
];

export const LoginPage: React.FC = () => {
  const { setCurrentUser } = useTransactions();
  const navigate = useNavigate();

  const handleQuickLogin = (user: {
    username: string;
    fullName: string;
    role: UserRole;
  }) => {
    setCurrentUser(user);
    navigate('/');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
      }}
    >
      <div className="surface-card" style={{ maxWidth: 440, width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="brand" style={{ padding: 0 }}>
            <div className="brand-icon">C</div>
            <span className="brand-name">CommerceShield</span>
          </div>
          <span className="illustrative-badge">ILLUSTRATIVE DATA</span>
        </div>

        <h2 style={{ marginBottom: 6 }}>Sign in to Demo Workspace</h2>
        <p style={{ color: '#64748b', fontSize: 13, marginTop: 0 }}>
          Starter Login scaffold — expand with username/password form and role
          permission summary.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16 }}>
          {DEMO_USERS.map((u) => (
            <button
              key={u.username}
              type="button"
              className="btn-outline"
              style={{ textAlign: 'left', padding: '10px 14px' }}
              onClick={() => handleQuickLogin(u)}
            >
              <strong>{u.role}</strong> &middot; {u.username}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
