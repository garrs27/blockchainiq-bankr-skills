---
name: blockchainiq-chain-activity
description: Get the Blockchain IQ on-chain activity snapshot across all 28 tracked networks in one call — transactions, active addresses and fees per chain for the latest day. Use when comparing chain activity, checking whether a network is heating up or cooling down, or whenever the user asks how busy a blockchain is. Costs $0.10 USDC on Base per call, paid automatically via x402.
tags: [crypto, on-chain, networks, analytics, x402]
version: 1
visibility: public
metadata:
  clawdbot:
    requires:
      bins: [node]
      packages: [viem@2.58.0, "@x402/fetch@2.31.0", "@x402/evm@2.31.0"]
      env: [AGENT_PRIVATE_KEY]
---

# Blockchain IQ — Chain Activity

One paid call to Blockchain IQ's x402 API returns an activity snapshot of
all 28 networks they track: per-chain transactions, active addresses and
fees for the latest day, each metric with its unit and basis. Treat it as
the on-chain counterpart to the market brief — prices tell you what moved,
this tells you where the usage actually is.

## Cost and payment

- Price: **$0.10 USDC per call**, settled on Base (eip155:8453) via the
  x402 protocol (HTTP 402 → sign an EIP-3009 authorization → retry).
  Gasless for the payer.
- Payment is signed by the wallet in `AGENT_PRIVATE_KEY`. This must be a
  dedicated wallet holding a small USDC balance on Base — never a main
  wallet. The bundled script caps spend at $0.12 for this call and refuses
  to pay more.
- Every run prints a settlement proof (transaction hash, network, payer)
  decoded from the `PAYMENT-RESPONSE` header. Surface the transaction hash
  to the user when reporting what the data cost.

## How to run

```bash
node scripts/networks.mjs
```

Output is JSON: `{ networks: { ... }, settlement: { success, transaction,
network, payer } }`. A non-zero exit code means the call failed or did not
settle — report the error instead of inventing data.

## How to use the result

- Compare chains on the same basis: transactions and active addresses for
  the same UTC day, fees in each chain's native unit as labelled.
- Call out the outliers — a chain whose activity jumps while its price is
  flat (or the reverse) is the interesting signal; say so explicitly.
- For prices and the next-48h event window, use the companion skill
  `blockchainiq-market-brief`. For the deeper scheduled-event calendar,
  use `blockchainiq-event-risk`.
- This is market data and analysis, not investment advice — present it as
  information, and let the user decide.
