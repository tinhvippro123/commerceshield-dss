# CommerceShield – Checkout Risk Center

Decision support system for detecting risky online payment transactions in e-commerce.
Course project: **Hệ hỗ trợ ra quyết định** – class 12_ĐH_CNPM3 – **Group 4 – Topic A04**.

> Research demo only. All data is simulated (illustrative). No real payment, no payment gateway connection.

## What the system does

Each online payment is given a **risk score (0–100)** and a recommended action:

| Score | Recommended action | Meaning |
|---|---|---|
| < 60 | **Allow** | Process normally |
| 60–79 | **Verify** | Ask for additional verification |
| ≥ 80 | **Review** | Send to the analyst review queue |

An analyst (on web or mobile) opens flagged payments, sees **why** the score is high,
compares the score **with / without identity (device) data**, and makes the final decision with a reason.

Reference dataset: [IEEE-CIS Fraud Detection](https://www.kaggle.com/c/ieee-fraud-detection) (`transaction` + `identity` tables, joined by `TransactionID`).

## Repository structure

```
commerceshield-dss/
├── docs/     Database design (ERD), flow diagrams (draw.io), data dictionary
├── data/     Simulated data shared by web and mobile (JSON)
├── web/      Web app – React + Vite + TypeScript + ECharts
└── mobile/   Mobile app – React Native + Expo + TypeScript
```

## Tech stack

| Part | Technology |
|---|---|
| Database | PostgreSQL |
| Web | React, Vite, TypeScript, ECharts |
| Mobile | React Native, Expo, TypeScript |
| Diagrams | draw.io |
| Task board | [Trello – CommerceShield Nhóm 4](https://trello.com/b/QIA8fUC3/commerceshield-nh%C3%B3m-4) |

## Team

| Member | Student ID | Role |
|---|---|---|
| Mai Quang Thiện | 1250080184 | Web |
| Lê Ngọc Thuận | 1250080192 | Flow diagrams, simulated data, mobile (Replay, Profile) |
| Lê Thanh Tính | 1250080199 | Database design, web (Login, Device Insight, Reports) |
| Dương Minh Triết | 1250080211 | Mobile |

## Working rules

1. `git pull` before you start, `git push` as soon as you finish.
2. Only edit your own folder unless agreed with the owner.
3. Never commit `node_modules/`, `.env` or build output (already in `.gitignore`).
4. UI text must be in **English**.
5. Show the **ILLUSTRATIVE DATA** (web) / **DEMO** (mobile) badge on every screen.
6. Commit message format: `web: add overview page`, `mobile: case review screen`, `docs: update ERD`, `data: add 300 records`.
