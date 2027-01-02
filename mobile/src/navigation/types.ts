export type MainTabParamList = {
  Home: undefined;
  Cases: undefined;
  Replay: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Login: undefined;
  MainTabs: undefined;
  CaseReview: { transactionId: number };
};
