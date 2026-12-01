# Verified paid call

This package's demo was run for real against the production Blockchain IQ
x402 API on **2026-12-01**, from a fresh clone, through the
`blockchainiq-market-brief` skill script. The call paid for itself in USDC
on Base via x402 and returned live data.

## Run

```bash
git clone https://github.com/garrs27/blockchainiq-bankr-skills
cd blockchainiq-bankr-skills
npm install
AGENT_PRIVATE_KEY=0x… npm run demo:brief
```

- Endpoint: `GET https://www.blockchainiq.co/api/x402/v1/brief`
- Price paid: **$0.01 USDC** (x402, gasless EIP-3009 authorization)
- Response: live market brief JSON (BTC/ETH/SOL/XRP prices, upcoming
  macro/regulatory events, risk flags)

## Settlement proof (decoded from the PAYMENT-RESPONSE header)

```json
{
  "success": true,
  "payer": "0x73701fb8B2D544F1A8d853C1c272719E5c476d58",
  "transaction": "0x8982e34584064bf2bbedf6f69fa54485167fbe69ad7d6eea01144ef396922740",
  "network": "eip155:8453"
}
```

- On-chain verification: transaction receipt status `0x1` (success),
  block **64602718** on Base.
- Explorer: https://basescan.org/tx/0x8982e34584064bf2bbedf6f69fa54485167fbe69ad7d6eea01144ef396922740

The package ships three skills — `blockchainiq-market-brief` ($0.01),
`blockchainiq-event-risk` ($0.05) and `blockchainiq-chain-activity`
($0.10) — each with the same paid-call pattern and a per-call spend cap.
