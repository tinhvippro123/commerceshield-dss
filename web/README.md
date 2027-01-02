# web – CommerceShield Checkout Risk Center

Web scaffold built with **React + Vite + TypeScript + ECharts + React Router**.
UI language: **100% English**.

## Run locally

```bash
cd web
npm install
npm run dev
```

Build & typecheck before pushing:

```bash
npm run build
```

## Project layout (edit only your assigned screen file to avoid Git conflicts)

| File | Purpose / Trello Card |
|---|---|
| `src/types/transaction.ts` | Shared TypeScript types matching `../data/transactions.sample.json` |
| `src/context/TransactionContext.tsx` | Shared state: transactions, thresholds (`60`/`80`), analyst decisions, role (`Analyst`/`Admin`/`Viewer`), `resetDemo()` |
| `src/components/layout/AppLayout.tsx` | Left sidebar + topbar with **`ILLUSTRATIVE DATA`** badge |
| `src/components/ui/` | Reusable `KpiCard`, `RiskBadge`, `ScoreBar`, `SignalBar` |
| `src/pages/OverviewPage.tsx` | **Màn hình Web: Overview (Payment Dashboard)** |
| `src/pages/ReviewQueuePage.tsx` | **Màn hình Web: Review Queue** |
| `src/pages/CaseDetailPage.tsx` | **Màn hình Web: Case Detail** |
| `src/pages/CheckoutReplayPage.tsx` | **Màn hình Web: Checkout Replay** |
| `src/pages/LoginPage.tsx` | **Màn hình Web: Login** |
| `src/pages/DeviceInsightPage.tsx` | **Màn hình Web: Device Insight** |
| `src/pages/ReportsPage.tsx` | **Màn hình Web: Reports (Audit trail & Export CSV)** |

When `../data/transactions.json` (~300 simulated records) is pushed, switch the import in `src/context/TransactionContext.tsx` from `transactions.sample.json` to `transactions.json`.
