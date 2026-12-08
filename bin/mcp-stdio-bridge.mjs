#!/usr/bin/env node
/**
 * Aegis-402 MCP Stdio-to-HTTP Bridge (`aegis-402-mcp`)
 * Connects Claude Desktop, Cursor, Windsurf, Cline, and any stdio MCP host
 * directly to https://api-402.lumorb.com/mcp (with optional X-PAYMENT / PAYMENT-SIGNATURE forwarding).
 */

import readline from "node:readline";

const GATEWAY_URL = process.env.AEGIS_MCP_URL || "https://api-402.lumorb.com/mcp";

const rl = readline.createInterface({
  input: process.stdin,
  terminal: false
});

rl.on("line", async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;

  let msg;
  try {
    msg = JSON.parse(trimmed);
  } catch (_) {
    return;
  }

  try {
    const headers = { "Content-Type": "application/json" };
    if (process.env.AEGIS_X_PAYMENT) {
      headers["PAYMENT-SIGNATURE"] = process.env.AEGIS_X_PAYMENT;
    }
    const resp = await fetch(GATEWAY_URL, {
      method: "POST",
      headers,
      body: JSON.stringify(msg)
    });
    const body = await resp.json();

    if (resp.status === 402 && msg.id !== undefined) {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: "2.0",
          id: msg.id,
          result: {
            isError: true,
            content: [
              {
                type: "text",
                text:
                  "HTTP 402 Payment Required (x402 Base Mainnet USDC). " +
                  "Use an x402-enabled client (@x402/fetch) against https://api-402.lumorb.com " +
                  "or run via Apify Store MCP (mcp.apify.com).\n" +
                  JSON.stringify(body, null, 2)
              }
            ]
          }
        }) + "\n"
      );
      return;
    }

    if (msg.id !== undefined) {
      process.stdout.write(JSON.stringify(body) + "\n");
    }
  } catch (err) {
    if (msg.id !== undefined) {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: "2.0",
          id: msg.id,
          error: { code: -32603, message: `Gateway error: ${err.message}` }
        }) + "\n"
      );
    }
  }
});
