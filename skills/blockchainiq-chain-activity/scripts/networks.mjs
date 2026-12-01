#!/usr/bin/env node
/**
 * Blockchain IQ — Chain Activity (paid x402 call).
 *
 * Performs ONE paid call to GET https://www.blockchainiq.co/api/x402/v1/networks
 * ($0.10 USDC on Base) using the x402 protocol: the first request returns
 * HTTP 402, this script signs an EIP-3009 payment authorization with the
 * wallet in AGENT_PRIVATE_KEY, retries, and prints the all-networks
 * activity snapshot JSON plus the settlement proof (transaction hash,
 * network, payer) decoded from the PAYMENT-RESPONSE header.
 *
 * Env: AGENT_PRIVATE_KEY — dedicated Base wallet key (0x...) holding a
 * little USDC. Never a main wallet. Spend is capped at $0.12 for this call.
 */
import { privateKeyToAccount } from "viem/accounts";
import {
  wrapFetchWithPayment,
  x402Client,
  decodePaymentResponseHeader,
} from "@x402/fetch";
import { ExactEvmScheme } from "@x402/evm/exact/client";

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
  spendControls: { maxAmountPerPayment: 0.12 }, // this resource costs $0.10
});
const payFetch = wrapFetchWithPayment(fetch, client);

const res = await payFetch("https://www.blockchainiq.co/api/x402/v1/networks");
if (!res.ok) {
  console.error(`Blockchain IQ request failed: HTTP ${res.status}`);
  process.exit(1);
}
const body = await res.json();
const header = res.headers.get("payment-response");
const settlement = header ? decodePaymentResponseHeader(header) : null;
console.log(JSON.stringify({ networks: body?.data ?? body, settlement }, null, 2));
if (!settlement?.success) {
  console.error("Paid call did not settle successfully");
  process.exit(1);
}
