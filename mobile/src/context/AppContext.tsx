import React, { createContext, useContext, useState } from 'react';
import sampleData from '../../../data/transactions.sample.json';
import type {
  CaseStatus,
  DecisionRecord,
  RecommendedAction,
  Transaction,
  UserSession,
} from '../types/transaction';

interface AppContextValue {
  transactions: Transaction[];
  verifyThreshold: number;
  reviewThreshold: number;
  decisions: DecisionRecord[];
  currentUser: UserSession;
  setCurrentUser: (user: UserSession) => void;
  updateThresholds: (verify: number, review: number) => void;
  submitDecision: (
    transactionId: number,
    action: RecommendedAction,
    reason: string
  ) => void;
  hasDecided: (transactionId: number) => boolean;
  resetDemo: () => void;
}

const DEFAULT_USER: UserSession = {
  username: 'analyst01',
  fullName: 'Alex Nguyen',
  role: 'Analyst',
};

const INITIAL_TRANSACTIONS = sampleData as Transaction[];

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [transactions, setTransactions] =
    useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [verifyThreshold, setVerifyThreshold] = useState<number>(60);
  const [reviewThreshold, setReviewThreshold] = useState<number>(80);
  const [decisions, setDecisions] = useState<DecisionRecord[]>([]);
  const [currentUser, setCurrentUser] = useState<UserSession>(DEFAULT_USER);

  const updateThresholds = (verify: number, review: number) => {
    const safeVerify = Math.max(10, Math.min(verify, review - 5));
    const safeReview = Math.max(safeVerify + 5, Math.min(99, review));
    setVerifyThreshold(safeVerify);
    setReviewThreshold(safeReview);
    setTransactions((prev) =>
      prev.map((tx) => ({
        ...tx,
        risk_level:
          tx.score >= safeReview
            ? 'High'
            : tx.score >= safeVerify
              ? 'Medium'
              : 'Low',
        recommended_action:
          tx.score >= safeReview
            ? 'Review'
            : tx.score >= safeVerify
              ? 'Verify'
              : 'Allow',
      }))
    );
  };

  const submitDecision = (
    transactionId: number,
    action: RecommendedAction,
    reason: string
  ) => {
    const target = transactions.find(
      (tx) => tx.transaction_id === transactionId
    );
    if (!target) return;

    const statusMap: Record<RecommendedAction, CaseStatus> = {
      Allow: 'Allowed',
      Verify: 'Verifying',
      Review: 'In review',
    };

    setTransactions((prev) =>
      prev.map((tx) =>
        tx.transaction_id === transactionId
          ? { ...tx, status: statusMap[action] }
          : tx
      )
    );

    const record: DecisionRecord = {
      id: `MDEC-${Date.now().toString().slice(-5)}`,
      transaction_id: transactionId,
      score: target.score,
      model_version: target.model_version,
      action,
      reason: reason.trim(),
      decided_by: currentUser.username,
      role: currentUser.role,
      source: 'mobile',
      decided_at: new Date().toISOString(),
      ground_truth_is_fraud: target.is_fraud,
    };

    setDecisions((prev) => [record, ...prev]);
  };

  const hasDecided = (transactionId: number): boolean =>
    decisions.some((d) => d.transaction_id === transactionId);

  const resetDemo = () => {
    setVerifyThreshold(60);
    setReviewThreshold(80);
    setTransactions(INITIAL_TRANSACTIONS);
    setDecisions([]);
  };

  return (
    <AppContext.Provider
      value={{
        transactions,
        verifyThreshold,
        reviewThreshold,
        decisions,
        currentUser,
        setCurrentUser,
        updateThresholds,
        submitDecision,
        hasDecided,
        resetDemo,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextValue => {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider');
  }
  return ctx;
};
