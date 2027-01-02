import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useTransactions } from '../../context/TransactionContext';

const NAV_ITEMS = [
  { to: '/', label: 'Overview', end: true },
  { to: '/replay', label: 'Checkout replay' },
  { to: '/review-queue', label: 'Review queue' },
  { to: '/device-insight', label: 'Device insight' },
  { to: '/reports', label: 'Reports' },
];

export const AppLayout: React.FC = () => {
  const { currentUser, resetDemo, verifyThreshold, reviewThreshold } =
    useTransactions();
  const navigate = useNavigate();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">C</div>
          <span className="brand-name">CommerceShield</span>
        </div>

        <div className="sidebar-section-label">WORKSPACE</div>
        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                isActive ? 'nav-item nav-item-active' : 'nav-item'
              }
            >
              <span className="nav-dot" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-footer-title">Research demo</div>
          <div className="sidebar-footer-sub">Offline / sandbox</div>
          <div className="sidebar-footer-sub">
            Policy: Verify &ge; {verifyThreshold} &middot; Review &ge;{' '}
            {reviewThreshold}
          </div>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div>
            <h1 className="topbar-title">Checkout risk center</h1>
          </div>
          <div className="topbar-actions">
            <span className="illustrative-badge">ILLUSTRATIVE DATA</span>
            <button type="button" className="btn-outline" onClick={resetDemo}>
              Reset demo
            </button>
            <button
              type="button"
              className="btn-outline"
              onClick={() => navigate('/login')}
            >
              {currentUser.username} ({currentUser.role})
            </button>
          </div>
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
