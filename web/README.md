# web

Web app – React + Vite + TypeScript + ECharts. UI in English.

## Create the project (first time, run from the repo root)

```bash
npm create vite@latest web -- --template react-ts
# choose "Ignore files and continue" if asked about existing files
cd web
npm install
npm install echarts echarts-for-react react-router-dom
npm run dev
```

## Screens

| Screen | Priority |
|---|---|
| Overview | core |
| Review Queue | core |
| Case Detail | core |
| Checkout Replay | |
| Login | |
| Device Insight | |
| Reports | |

Data: read `../data/transactions.json` (use `transactions.sample.json` until the full file is ready).
