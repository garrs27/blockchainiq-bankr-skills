# blockchainiq-bankr-skills

A [Bankr](https://bankr.bot) skills package for the
[Blockchain IQ](https://www.blockchainiq.co) x402 pay-per-call crypto data
API. Three installable skills give any Bankr agent paid, per-call access
to Blockchain IQ market data — every call settles in **USDC on Base** via
the [x402 protocol](https://www.x402.org) and prints an on-chain
settlement proof (transaction hash, network, payer).

Built for the Blockchain IQ Happy Holidays Build Contest (Bankr skills
package slot).

## Skills

| Skill | What it does | Cost per call |
| --- | --- | --- |
| [`blockchainiq-market-brief`](skills/blockchainiq-market-brief/) | BTC/ETH/SOL/XRP prices with 24h/7d/30d moves, next-48h macro & crypto events, risk flags | $0.01 |
| [`blockchainiq-event-risk`](skills/blockchainiq-event-risk/) | Scheduled market-moving events for the next 1–90 days, ranked by importance | $0.05 |
| [`blockchainiq-chain-activity`](skills/blockchainiq-chain-activity/) | On-chain activity snapshot across all 28 tracked networks in one call | $0.10 |

## Install into Bankr

Ask your Bankr agent:

```
install the blockchainiq-market-brief skill from https://github.com/garrs27/blockchainiq-bankr-skills/tree/main/skills/blockchainiq-market-brief
```

(and likewise for the other two skill folders). Each folder follows the
Bankr `SKILL.md` format with a `catalog.json`, a runnable `scripts/`
helper, and a `references/` API note.

## Make a paid call from a fresh clone (contest test path)

```bash
git clone https://github.com/garrs27/blockchainiq-bankr-skills
cd blockchainiq-bankr-skills
npm install
AGENT_PRIVATE_KEY=0x... npm run demo:brief
```

`AGENT_PRIVATE_KEY` is a dedicated Base wallet holding a little USDC —
**never a main wallet, never committed**. The demo performs one real paid
call ($0.01) and prints the brief plus the settlement proof (see
`PROOF.md` for a verified run). Each skill script also runs standalone
from its own folder and enforces a per-call spend cap just above its
resource price.

## Spend safety

- Per-call caps are set in every script ($0.02 / $0.06 / $0.12) — a
  resource priced above the cap is refused before signing.
- No secrets in the repo: the payer key comes only from the environment.

## License

MIT — see `LICENSE`. Market data and analysis from Blockchain IQ, not
investment advice.
