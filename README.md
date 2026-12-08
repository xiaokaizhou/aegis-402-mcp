# Aegis-402 MCP & Base USDC Deterministic Agent Tools

Zero-hallucination deterministic financial, compliance, supply-chain security, and AI-readiness verification tools for autonomous AI agents and developer workflows.

Available via **Model Context Protocol (MCP)**, **HTTP `x402` (Base Mainnet `USDC`, gasless via PayAI Facilitator)**, and **Apify Store (`PAY_PER_EVENT`)**.

## Live Endpoints

- **MCP Streamable HTTP Server**: `https://api-402.lumorb.com/mcp`
- **x402 v2 Discovery Manifest**: `https://api-402.lumorb.com/.well-known/x402`
- **OpenAPI 3.1 Specification (`x-payment-info`)**: `https://api-402.lumorb.com/openapi.json`
- **Agent Plain-Text Map (`llms.txt`)**: `https://api-402.lumorb.com/llms.txt`
- **Free Sample Preview (No Wallet/Key Needed)**: `https://api-402.lumorb.com/v1/preview?tool=iso20022`

## 5 Deterministic Verification Tools

| Tool / Endpoint | Price (Base USDC) | Apify Store Actor | Description |
| :--- | :---: | :--- | :--- |
| `POST /v1/iso20022/validate` | `$0.008` | `brightish_binturong/iso-20022-xml-payment-validator` | Exact-Decimal ISO-20022 (`pain.001` / `camt.053` / `pacs.008`) `CtrlSum` & `NbOfTxs` reconciler + IBAN Mod-97 & SWIFT/BIC check |
| `POST /v1/sec-edgar/xbrl-financials` | `$0.010` | `brightish_binturong/sec-edgar-xbrl-financials-ratios` | Live US SEC EDGAR XBRL (`10-K` / `10-Q`) normalized Revenue, Net Income, Cash, Debt, OCF & financial health ratios by Ticker or CIK |
| `POST /v1/security/sbom-osv-kev-audit` | `$0.008` | `brightish_binturong/osv-kev-sbom-supply-chain-auditor` | Live Google `OSV.dev` CVEs + CISA Known Exploited Vulnerabilities + `postinstall` hook backdoor & typosquat SBOM scanner |
| `POST /v1/agent-readiness/x402-mcp-llms-audit` | `$0.010` | `brightish_binturong/ai-agent-x402-mcp-llms-txt-auditor` | Live audit of 14 AI search crawlers (`GPTBot`, `ClaudeBot`, `PerplexityBot`), `/llms.txt`, `/.well-known/x402` & OpenAPI `x-payment-info` |
| `POST /v1/eu-b2b/vat-iban-invoice-verify` | `$0.006` | `brightish_binturong/eu-vies-vat-iban-invoice-validator` | Live European Commission VIES VAT check + ISO-13616 IBAN Mod-97 + exact-Decimal B2B invoice VAT reconciler |

## Connect in Claude Desktop / Cursor / Windsurf (MCP)

### Option A: Direct Streamable HTTP MCP
```json
{
  "mcpServers": {
    "aegis-402": {
      "url": "https://api-402.lumorb.com/mcp"
    }
  }
}
```

### Option B: Local Stdio Bridge (`node >= 18`)
```json
{
  "mcpServers": {
    "aegis-402": {
      "command": "node",
      "args": ["/path/to/aegis-402-mcp/bin/mcp-stdio-bridge.mjs"]
    }
  }
}
```

## Consume Directly via `@x402/fetch` (Gasless Base Mainnet USDC)

```javascript
import { wrapFetchWithPayment } from "@x402/fetch";
import { privateKeyToAccount } from "viem/accounts";

const account = privateKeyToAccount(process.env.EVM_PRIVATE_KEY);
const fetch402 = wrapFetchWithPayment(fetch, account);

const res = await fetch402("https://api-402.lumorb.com/v1/sec-edgar/xbrl-financials", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ ticker: "AAPL" })
});
console.log(await res.json());
```

## License

MIT
