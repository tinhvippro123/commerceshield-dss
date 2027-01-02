export type ProductCD = 'W' | 'C' | 'R' | 'H' | 'S';
export type CardType = 'debit' | 'credit';
export type RiskLevel = 'Low' | 'Medium' | 'High';
export type RecommendedAction = 'Allow' | 'Verify' | 'Review';
export type CaseStatus = 'Pending' | 'Allowed' | 'Verifying' | 'In review';
export type UserRole = 'Analyst' | 'Admin' | 'Viewer';

export interface IdentityInfo {
  device_type: 'desktop' | 'mobile';
  device_info: string;
  os: string;
  browser: string;
}

export interface RiskSignal {
  name: string;
  value: number; // 0.0 - 1.0
}

export interface Transaction {
  transaction_id: number;
  transaction_time: string;
  transaction_amt: number;
  product_cd: ProductCD;
  card4: string;
  card6: CardType;
  p_emaildomain: string | null;
  r_emaildomain: string | null;
  identity: IdentityInfo | null;
  identity_missing: boolean;
  score_full: number | null;
  score_no_identity: number;
  score: number;
  risk_level: RiskLevel;
  recommended_action: RecommendedAction;
  signals: RiskSignal[];
  model_version: string;
  status: CaseStatus;
  is_fraud: 0 | 1; // Hidden research label - reveal only after decision
}

export interface DecisionRecord {
  id: string;
  transaction_id: number;
  score: number;
  model_version: string;
  action: RecommendedAction;
  reason: string;
  decided_by: string;
  role: UserRole;
  source: 'web' | 'mobile';
  decided_at: string;
  ground_truth_is_fraud: 0 | 1;
}

export interface UserSession {
  username: string;
  fullName: string;
  role: UserRole;
}
