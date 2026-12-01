---
name: blockchainiq-event-risk
description: Get scheduled market-moving events from Blockchain IQ for the next 1-90 days — CPI and jobs data, FOMC/ECB/BoJ decisions, Treasury auctions, crypto and regulatory milestones — each ranked by importance. Use before holding or opening positions across known event windows, or when the user asks what could move the market this week. Costs $0.05 USDC on Base per call, paid automatically via x402.
tags: [crypto, macro, events, risk, x402]
version: 1
visibility: public
metadata:
  clawdbot:
    requires:
      bins: [node]
      packages: [viem@2.58.0, "@x402/fetch@2.31.0", "@x402/evm@2.31.0"]
      env: [AGENT_PRIVATE_KEY]
---

# Blockchain IQ — Event Risk

One paid call returns the scheduled events that can move crypto markets:
US data releases (CPI, jobs, GDP, PCE), FOMC, ECB and Bank of Japan
decisions, Treasury auctions and dated crypto/regulatory milestones, each
ranked by importance (1 = low, 3 = high).

## Cost and payment

- Price: **$0.05 USDC per call**, settled on Base via x402 (HTTP 402 →
  sign → retry), gasless for the payer.
- Signed by the wallet in `AGENT_PRIVATE_KEY` — a dedicated wallet with a
  small USDC balance on Base, never a main wallet. The bundled script caps
  spend at $0.06 and refuses to pay more.
- Each run prints the settlement proof (transaction hash, network, payer);
  report the hash when telling the user what the data cost.

## How to run

```bash
node scripts/event-risk.mjs [days=7] [minImportance=1]
```

Output is JSON: `{ eventRisk: { ... }, settlement: { ... } }`. A non-zero
exit code means the call failed or did not settle — report the error
instead of guessing an event calendar.

## How to use the result

- Lead with importance-3 events and their exact dates/times.
- If a high-importance event lands inside a position's holding window,
  flag the timing risk explicitly.
- Pair with `blockchainiq-market-brief` for prices and same-week risk
  flags, and `blockchainiq-chain-activity` for on-chain confirmation.
- Market data and analysis, not investment advice.
