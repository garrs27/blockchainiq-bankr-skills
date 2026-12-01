#!/usr/bin/env node
/**
 * Blockchain IQ — Event Risk (paid x402 call).
 *
 * Performs ONE paid call to GET /api/x402/v1/event-risk ($0.05 USDC on
 * Base): scheduled market-moving events (CPI, FOMC, ECB, BoJ, Treasury
 * auctions, crypto/regulatory milestones) ranked by importance.
 *
 * Usage: node event-risk.mjs [days=7] [minImportance=1]
 * Env: AGENT_PRIVATE_KEY — dedicated Base wallet key holding a little USDC.
 * Spend is capped at $0.06 for this call.
 */
import { privateKeyToAccount } from "viem/accounts";
import {
  wrapFetchWithPayment,
  x402Client,
  decodePaymentResponseHeader,
} from "@x402/fetch";
import { ExactEvmScheme } from "@x402/evm/exact/client";

const days = Number(process.argv[2] ?? 7);
const minImportance = Number(process.argv[3] ?? 1);
if (!Number.isInteger(days) || days < 1 || days > 90) {
  console.error("days must be an integer 1-90");
  process.exit(2);
}
if (![1, 2, 3].includes(minImportance)) {
  console.error("minImportance must be 1, 2 or 3");
  process.exit(2);
}

const key = process.env.AGENT_PRIVATE_KEY;
if (!key) {
  console.error(
    "AGENT_PRIVATE_KEY is not set. Provide a dedicated Base wallet private key (0x...) holding a little USDC."
  );
  process.exit(2);
}

const account = privateKeyToAccount(key);
const client = x402Client.fromConfig({
  schemes: [{ network: "eip155:*", client: new ExactEvmScheme(account) }],
  spendControls: { maxAmountPerPayment: 0.06 }, // this resource costs $0.05
});
const payFetch = wrapFetchWithPayment(fetch, client);

const url = `https://www.blockchainiq.co/api/x402/v1/event-risk?days=${days}&minImportance=${minImportance}`;
const res = await payFetch(url);
if (!res.ok) {
  console.error(`Blockchain IQ request failed: HTTP ${res.status}`);
  process.exit(1);
}
const body = await res.json();
const header = res.headers.get("payment-response");
const settlement = header ? decodePaymentResponseHeader(header) : null;
console.log(
  JSON.stringify({ eventRisk: body?.data ?? body, settlement }, null, 2)
);
if (!settlement?.success) {
  console.error("Paid call did not settle successfully");
  process.exit(1);
}
