import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { TransactionProvider } from './context/TransactionContext';
import { AppLayout } from './components/layout/AppLayout';
import { OverviewPage } from './pages/OverviewPage';
import { CheckoutReplayPage } from './pages/CheckoutReplayPage';
import { ReviewQueuePage } from './pages/ReviewQueuePage';
import { CaseDetailPage } from './pages/CaseDetailPage';
import { DeviceInsightPage } from './pages/DeviceInsightPage';
import { ReportsPage } from './pages/ReportsPage';
import { LoginPage } from './pages/LoginPage';

export const App: React.FC = () => {
  return (
    <TransactionProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<AppLayout />}>
            <Route path="/" element={<OverviewPage />} />
            <Route path="/replay" element={<CheckoutReplayPage />} />
            <Route path="/review-queue" element={<ReviewQueuePage />} />
            <Route path="/cases/:id" element={<CaseDetailPage />} />
            <Route path="/device-insight" element={<DeviceInsightPage />} />
            <Route path="/reports" element={<ReportsPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </TransactionProvider>
  );
};

export default App;
