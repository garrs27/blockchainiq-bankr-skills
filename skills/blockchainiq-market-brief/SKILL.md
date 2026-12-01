---
name: blockchainiq-market-brief
description: Get the Blockchain IQ crypto market brief — BTC, ETH, SOL and XRP prices with 24h/7d/30d moves, macro and crypto events in the next 48 hours, and risk flags. Use at the start of any trading, portfolio or market-research task, or whenever the user asks what the market looks like today. Costs $0.01 USDC on Base per call, paid automatically via x402.
tags: [crypto, market-data, x402, trading, research]
version: 1
visibility: public
metadata:
  clawdbot:
    requires:
      bins: [node]
      packages: [viem@2.58.0, "@x402/fetch@2.31.0", "@x402/evm@2.31.0"]
      env: [AGENT_PRIVATE_KEY]
---

# Blockchain IQ — Market Brief

One paid call to Blockchain IQ's x402 API returns a compact market brief:
BTC, ETH, SOL and XRP prices with 24h / 7d / 30d moves and rank, the
scheduled macro and crypto events of the next 48 hours, and short risk
flags. Treat it as the opening call of a trading, portfolio or research
loop.

## Cost and payment

- Price: **$0.01 USDC per call**, settled on Base (eip155:8453) via the
  x402 protocol (HTTP 402 → sign an EIP-3009 authorization → retry).
  Gasless for the payer.
- Payment is signed by the wallet in `AGENT_PRIVATE_KEY`. This must be a
  dedicated wallet holding a small USDC balance on Base — never a main
  wallet. The bundled script caps spend at $0.02 for this call and refuses
  to pay more.
- Every run prints a settlement proof (transaction hash, network, payer)
  decoded from the `PAYMENT-RESPONSE` header. Surface the transaction hash
  to the user when reporting what the data cost.

## How to run

```bash
node scripts/brief.mjs
```

Output is JSON: `{ brief: { ... }, settlement: { success, transaction,
network, payer } }`. A non-zero exit code means the call failed or did not
settle — report the error instead of inventing data.

## How to use the result

- Quote prices with their 24h/7d/30d moves; do not round away the sign.
- Read the risk flags before suggesting any trade; if the brief lists a
  high-importance event inside the next 48 hours, say so explicitly.
- For a deeper event calendar, use the companion skill
  `blockchainiq-event-risk`. For on-chain activity across networks, use
  `blockchainiq-chain-activity`.
- This is market data and analysis, not investment advice — present it as
  information, and let the user decide.
