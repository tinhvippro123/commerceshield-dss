# mobile – CommerceShield Mobile Risk Review

Mobile scaffold built with **React Native + Expo + TypeScript + React Navigation**.
UI language: **100% English**.

## Run locally on your phone

1. Install **Expo Go** from App Store / Google Play on your phone (connect phone and laptop to the same Wi-Fi).
2. Run:

```bash
cd mobile
npm install
npx expo start
```

3. Scan the QR code shown in the terminal.

Typecheck before pushing:

```bash
npm run typecheck
```

## Project layout (edit only your assigned screen file to avoid Git conflicts)

| File | Purpose / Trello Card |
|---|---|
| `src/types/transaction.ts` | Shared TypeScript types matching `../data/transactions.sample.json` |
| `src/context/AppContext.tsx` | Shared state: transactions, thresholds (`60`/`80`), mobile decisions, role (`Analyst`/`Viewer`), `resetDemo()` |
| `src/navigation/AppNavigator.tsx` | Bottom Tabs (`Home`, `Cases`, `Replay`, `Profile`) + Stack (`Login`, `CaseReview`) |
| `src/components/` | Reusable `MobileHeader` (with **`DEMO`** badge), `RiskBadge`, `ScoreHeaderCard`, `SignalRow` |
| `src/screens/HomeScreen.tsx` | **Màn hình Mobile: Home (Checkout review)** |
| `src/screens/CaseReviewScreen.tsx` | **Màn hình Mobile: Case Review** |
| `src/screens/LoginScreen.tsx` | **Màn hình Mobile: Login** |
| `src/screens/CasesScreen.tsx` | **Màn hình Mobile: Cases** |
| `src/screens/ReplayScreen.tsx` | **Màn hình Mobile: Replay** |
| `src/screens/ProfileScreen.tsx` | **Màn hình Mobile: Profile** |

`metro.config.js` is pre-configured to watch `../data`, so `AppContext.tsx` reads directly from the shared `data/` folder. When `../data/transactions.json` (~300 records) is pushed, switch the import in `src/context/AppContext.tsx` from `transactions.sample.json` to `transactions.json`.
