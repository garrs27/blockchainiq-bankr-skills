# Blockchain IQ x402 API — market brief reference

- Catalog: `GET https://www.blockchainiq.co/api/x402/v1` (free) lists every
  resource, its price class and price.
- This skill calls `GET /api/x402/v1/brief` — price class P3, **$0.01**.
- Payment: x402 v2, `exact` scheme. Accepted rails include USDC on Base
  (eip155:8453), USDC on Solana, and USDC on Polygon; this skill's script
  pays on Base.
- Response envelope: `{ source, disclaimer, data: { ... } }` — the script
  unwraps `data` and attaches the decoded settlement proof.
- Settlement proof fields: `success`, `transaction` (Base tx hash),
  `network` (`eip155:8453`), `payer` (the signing wallet).
- Terms: https://www.blockchainiq.co/terms — market data and analysis, not
  investment advice.
