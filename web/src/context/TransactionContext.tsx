import React, { createContext, useContext, useState } from 'react';
import sampleData from '../../../data/transactions.sample.json';
import type {
  CaseStatus,
  DecisionRecord,
  RecommendedAction,
  RiskLevel,
  Transaction,
  UserSession,
} from '../types/transaction';

interface TransactionContextValue {
  transactions: Transaction[];
  verifyThreshold: number;
  reviewThreshold: number;
  decisions: DecisionRecord[];
  currentUser: UserSession;
  setCurrentUser: (user: UserSession) => void;
  getRiskLevel: (score: number) => RiskLevel;
  getRecommendedAction: (score: number) => RecommendedAction;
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

const TransactionContext = createContext<TransactionContextValue | undefined>(
  undefined
);

export const TransactionProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [transactions, setTransactions] =
    useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [verifyThreshold, setVerifyThreshold] = useState<number>(60);
  const [reviewThreshold, setReviewThreshold] = useState<number>(80);
  const [decisions, setDecisions] = useState<DecisionRecord[]>([]);
  const [currentUser, setCurrentUser] = useState<UserSession>(DEFAULT_USER);

  const getRiskLevel = (score: number): RiskLevel => {
    if (score >= reviewThreshold) return 'High';
    if (score >= verifyThreshold) return 'Medium';
    return 'Low';
  };

  const getRecommendedAction = (score: number): RecommendedAction => {
    if (score >= reviewThreshold) return 'Review';
    if (score >= verifyThreshold) return 'Verify';
    return 'Allow';
  };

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
      id: `DEC-${Date.now().toString().slice(-5)}`,
      transaction_id: transactionId,
      score: target.score,
      model_version: target.model_version,
      action,
      reason: reason.trim(),
      decided_by: currentUser.username,
      role: currentUser.role,
      source: 'web',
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
    <TransactionContext.Provider
      value={{
        transactions,
        verifyThreshold,
        reviewThreshold,
        decisions,
        currentUser,
        setCurrentUser,
        getRiskLevel,
        getRecommendedAction,
        updateThresholds,
        submitDecision,
        hasDecided,
        resetDemo,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
};

export const useTransactions = (): TransactionContextValue => {
  const ctx = useContext(TransactionContext);
  if (!ctx) {
    throw new Error('useTransactions must be used within TransactionProvider');
  }
  return ctx;
};
