# data

Simulated data shared by **web** and **mobile**. Both apps read the same file, so any change
to the format must be agreed with the web and mobile owners first.

| File | Content |
|---|---|
| `transactions.sample.json` | 5 sample records – use it to start building UI right away |
| `transactions.json` | ~300 simulated records (to be generated) |

## Simulation rules (close to IEEE-CIS statistics)

| Field | Rule |
|---|---|
| Fraud rate (`is_fraud = 1`) | ~3.5% |
| Has identity | ~24% of transactions (≈76% missing) |
| `transaction_amt` | mostly 20–150, long tail, median ≈ 70 |
| `product_cd` | W (most), C, R, H, S – C is riskier |
| `card4` / `card6` | visa, mastercard, amex, discover / debit, credit (credit is riskier) |
| Email | gmail, yahoo, hotmail, anonymous…; purchaser ≠ recipient domain raises risk |
| Score | 0–100, computed from the factors above; fraud usually scores high but **not always** |

Thresholds: `< 60` Allow · `60–79` Verify · `>= 80` Review.

## Record format

| Field | Type | Note |
|---|---|---|
| `transaction_id` | number | unique |
| `transaction_time` | string (ISO) | display time |
| `transaction_amt` | number | USD |
| `product_cd` | `"W" \| "C" \| "R" \| "H" \| "S"` | |
| `card4` | string | card network |
| `card6` | `"debit" \| "credit"` | |
| `p_emaildomain` / `r_emaildomain` | string \| null | purchaser / recipient |
| `identity` | object \| null | `null` = identity missing |
| `identity_missing` | boolean | |
| `score_full` | number \| null | score with identity; `null` if identity missing |
| `score_no_identity` | number | score without identity |
| `score` | number | score actually used |
| `risk_level` | `"Low" \| "Medium" \| "High"` | |
| `recommended_action` | `"Allow" \| "Verify" \| "Review"` | |
| `signals` | `{ name, value }[]` | value 0–1, top factors |
| `model_version` | string | |
| `status` | `"Pending" \| "Allowed" \| "Verifying" \| "In review"` | |
| `is_fraud` | `0 \| 1` | hidden label – show only after a decision |
