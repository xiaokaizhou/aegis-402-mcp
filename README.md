# Aegis-402 — Deterministic APIs for AI Agents, MCP & Bulk Automation

[![Official MCP Registry](https://img.shields.io/badge/MCP%20Registry-io.github.xiaokaizhou%2Faegis--402-0ea5e9)](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.xiaokaizhou%2Faegis-402/versions/latest)
[![Aegis-402 MCP connector](https://glama.ai/mcp/connectors/io.github.xiaokaizhou/aegis-402/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.xiaokaizhou/aegis-402)
[![x402scan Listed](https://img.shields.io/badge/x402scan-12%20Endpoints%20Verified-10b981)](https://www.x402scan.com/server/34458c9b-61ae-49d1-9a73-fd4997487bcc)
[![Base Mainnet USDC](https://img.shields.io/badge/Payment-x402%20Base%20USDC-2563eb)](https://api-402.lumorb.com/.well-known/x402)
[![Apify Store](https://img.shields.io/badge/Apify%20Store-mr.xiao-f59e0b)](https://apify.com/mr.xiao)

**Zero-hallucination EVM token/wallet security, lead & email verification, ATS jobs feeds, edge webpage-to-markdown, financial compliance & supply-chain security tools** — usable **pay-per-call with no API key via HTTP x402 (Base Mainnet USDC)**, via **Model Context Protocol (`/mcp`)**, or at **bulk scale on Apify Store ($0 start fee, 45%–85% below legacy SaaS)**.

- **Glama MCP Connector Listing (Try Online / Inspect Quality Score)**: [https://glama.ai/mcp/connectors/io.github.xiaokaizhou/aegis-402](https://glama.ai/mcp/connectors/io.github.xiaokaizhou/aegis-402) — browse all 13 MCP tools (including `get_aegis_free_preview`), check our quality score, and test the server online using [Glama MCP Inspector](https://glama.ai/mcp/inspector).
- **Live Gateway & Interactive Docs**: [https://api-402.lumorb.com](https://api-402.lumorb.com)
- **Live GitHub Pages Comparison & Free Tester**: [https://xiaokaizhou.github.io/aegis-402-mcp/](https://xiaokaizhou.github.io/aegis-402-mcp/)
- **Streamable HTTP MCP Endpoint**: `https://api-402.lumorb.com/mcp`
- **Official MCP Registry ID**: `io.github.xiaokaizhou/aegis-402`
- **Apify Storefront**: [https://apify.com/mr.xiao](https://apify.com/mr.xiao)

---

## Why Teams & AI Agents Switch (Price Arbitrage)

| Tool / Workflow | Legacy SaaS / Competing Price | Aegis-402 Bulk (Apify) | Aegis-402 Instant (x402 Base USDC) |
| :--- | :--- | :--- | :--- |
| **Bulk Email Verifier (MX/SPF/DMARC/Disposable)** | `$0.89–$8.00 / 1,000` | **`$0.49 / 1,000`** (`$0.31` Diamond) | `$0.004 / call` (up to 25 emails) |
| **Live ATS Jobs Feed (Greenhouse/Lever/Ashby)** | `$7.00 / 1,000 jobs` | **`$0.90 / 1,000`** (`$0.58` Diamond) | `$0.008 / call` (up to 100 jobs) |
| **Website Contacts, Socials & Tech Stack** | `$2.00–$5.00 / 1,000` | **`$0.80 / 1,000`** (`$0.51` Diamond) | `$0.008 / domain` |
| **Shopify Store Products & Price Monitor** | `$0.90–$3.00 / 1,000` | **`$0.45 / 1,000`** (`$0.29` Diamond) | Apify bulk |
| **Hacker News Jobs & Startup Trends** | `$0.50–$1.50 / 1,000` | **`$0.25 / 1,000`** (`$0.16` Diamond) | Apify bulk |
| **ISO-20022 XML Payment Validator (`pain.001`)** | Enterprise ERP add-on | **`$0.004 / batch`** | `$0.008 / batch` |
| **SEC EDGAR XBRL Financials & Ratios** | `$49–$299 / mo` | **`$0.005 / company`** | `$0.010 / company` |
| **OSV.dev + CISA KEV SBOM Security Auditor** | `$50+ / seat / mo` | **`$0.004 / manifest`** | `$0.008 / manifest` |
| **EU VIES Live VAT + IBAN Mod-97 Reconciler** | `$29–$99 / mo` | **`$0.003 / invoice`** | `$0.006 / invoice` |

---

## 1-Click MCP Installation (Cursor / Claude Code / VS Code / Windsurf)

Add our **Official MCP Registry** remote server directly to your MCP config (zero local install required):

```json
{
  "mcpServers": {
    "aegis-402": {
      "url": "https://api-402.lumorb.com/mcp"
    }
  }
}
```

Or connect our bulk **Apify Store Actors** through Apify's hosted MCP endpoint:
```text
https://mcp.apify.com/?tools=mr.xiao/iso-20022-xml-payment-validator,mr.xiao/sec-edgar-xbrl-financials-ratios,mr.xiao/osv-kev-sbom-supply-chain-auditor,mr.xiao/ai-agent-x402-mcp-llms-txt-auditor,mr.xiao/eu-vies-vat-iban-invoice-validator
```

---

## 12 Live Pay-Per-Call x402 Endpoints (Base Mainnet USDC, `eip155:8453`) + Free MCP Preview Tool

No signup, no subscription, no API key — send a `POST` (JSON) or `GET` (query params) request, receive standard HTTP `402 Payment Required` (`PAYMENT-REQUIRED` header), attach your EIP-3009 Base USDC `PAYMENT-SIGNATURE`, and settle gaslessly via PayAI Facilitator. On `/mcp`, call `get_aegis_free_preview` anytime for free!

| Endpoint | Price (USDC) | Free Sample Preview |
| :--- | :---: | :--- |
| `POST/GET /v1/crypto/token-honeypot-audit` | `$0.005` | [`/v1/preview?tool=token`](https://api-402.lumorb.com/v1/preview?tool=token) |
| `POST/GET /v1/crypto/wallet-intel` | `$0.004` | [`/v1/preview?tool=wallet`](https://api-402.lumorb.com/v1/preview?tool=wallet) |
| `POST/GET /v1/web/markdown-extract` | `$0.003` | [`/v1/preview?tool=markdown`](https://api-402.lumorb.com/v1/preview?tool=markdown) |
| `POST/GET /v1/email/verify` | `$0.004` | [`/v1/preview?tool=email`](https://api-402.lumorb.com/v1/preview?tool=email) |
| `POST/GET /v1/ats/jobs` | `$0.008` | [`/v1/preview?tool=ats`](https://api-402.lumorb.com/v1/preview?tool=ats) |
| `POST/GET /v1/website/contacts-tech` | `$0.008` | [`/v1/preview?tool=dns`](https://api-402.lumorb.com/v1/preview?tool=dns) |
| `POST/GET /v1/domain/dns-dmarc-intel` | `$0.005` | [`/v1/preview?tool=dns`](https://api-402.lumorb.com/v1/preview?tool=dns) |
| `POST/GET /v1/iso20022/validate` | `$0.008` | [`/v1/preview?tool=iso20022`](https://api-402.lumorb.com/v1/preview?tool=iso20022) |
| `POST/GET /v1/sec-edgar/xbrl-financials` | `$0.010` | [`/openapi.json`](https://api-402.lumorb.com/openapi.json) |
| `POST/GET /v1/security/sbom-osv-kev-audit` | `$0.008` | [`/v1/preview?tool=sbom`](https://api-402.lumorb.com/v1/preview?tool=sbom) |
| `POST/GET /v1/agent-readiness/x402-mcp-llms-audit` | `$0.010` | [`/llms.txt`](https://api-402.lumorb.com/llms.txt) |
| `POST/GET /v1/eu-b2b/vat-iban-invoice-verify` | `$0.006` | [`/openapi.json`](https://api-402.lumorb.com/openapi.json) |

### Machine Discovery Surfaces
- **x402 Manifest**: `https://api-402.lumorb.com/.well-known/x402`
- **OpenAPI 3.1 Spec (`x-payment-info`)**: `https://api-402.lumorb.com/openapi.json`
- **LLM Index**: `https://api-402.lumorb.com/llms.txt`
- **Health**: `https://api-402.lumorb.com/v1/health`

---

## Ready-to-Import n8n Workflow Templates

Import any JSON file from [`workflows/`](./workflows/) directly into **n8n** (`Import from File`):
1. [`workflows/email-verifier-n8n.json`](./workflows/email-verifier-n8n.json) — Clean & verify CRM / outbound lead lists at `$0.49/1K` and route only `VALID` (score >= 80) emails.
2. [`workflows/ats-jobs-monitor-n8n.json`](./workflows/ats-jobs-monitor-n8n.json) — Daily Greenhouse / Lever / Ashby hiring feed monitor for AI & remote engineering roles.
3. [`workflows/shopify-price-monitor-n8n.json`](./workflows/shopify-price-monitor-n8n.json) — Scheduled Shopify competitor catalog & price-drop tracker at `$0.45/1K` products.

---

## 10 Zero-Config Apify Store Actors (`mr.xiao`)

Every Actor supports **zero-config 1-click Start (`{}`)**, explicit `output_schema.json` + `dataset_schema.json` table views, and **Tiered Pay-Per-Event pricing with `$0` start fee**:

- [ISO 20022 XML Payment Validator](https://apify.com/mr.xiao/iso-20022-xml-payment-validator)
- [SEC EDGAR XBRL Financials & Ratios](https://apify.com/mr.xiao/sec-edgar-xbrl-financials-ratios)
- [OSV / CISA KEV SBOM Supply Chain Auditor](https://apify.com/mr.xiao/osv-kev-sbom-supply-chain-auditor)
- [AI Crawler, llms.txt & x402 Readiness Auditor](https://apify.com/mr.xiao/ai-agent-x402-mcp-llms-txt-auditor)
- [EU VIES VAT + IBAN Invoice Validator](https://apify.com/mr.xiao/eu-vies-vat-iban-invoice-validator)
- [Bulk Email Verifier (MX, SPF, DMARC & Disposable)](https://apify.com/mr.xiao/bulk-email-verifier-mx-spf-dmarc)
- [ATS Jobs Scraper (Greenhouse, Lever & Ashby)](https://apify.com/mr.xiao/ats-jobs-scraper-greenhouse-lever-ashby)
- [Website Contact Email, Phone, Social & Tech Extractor](https://apify.com/mr.xiao/website-email-phone-social-tech-extractor)
- [Shopify Store Products & Prices Scraper](https://apify.com/mr.xiao/shopify-store-products-prices-scraper)
- [Hacker News Posts, Who Is Hiring Jobs & Comments Scraper](https://apify.com/mr.xiao/hacker-news-jobs-posts-comments-scraper)

## License
MIT
