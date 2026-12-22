#!/usr/bin/env node
// rigel-tools-mcp — stdio MCP server. Each tool runs one public Apify Actor by rigel-tools
// on the caller's own Apify account (APIFY_TOKEN). Pricing is pay-per-result, shown on each Actor page.
import { readFileSync } from "node:fs";
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { ListToolsRequestSchema, CallToolRequestSchema } from "@modelcontextprotocol/sdk/types.js";

const TOOLS = JSON.parse(readFileSync(new URL("./tools.json", import.meta.url), "utf8"));
const PKG = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
const MAX_CHARS = Number(process.env.RIGEL_MAX_CHARS || 60000);
const TIMEOUT_SECS = Number(process.env.RIGEL_TIMEOUT_SECS || 280);

const server = new Server({ name: "rigel-tools-mcp", version: PKG.version }, { capabilities: { tools: {} } });

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: TOOLS.map(({ name, title, description, inputSchema, annotations }) => ({ name, title, description, inputSchema, annotations })),
}));

server.setRequestHandler(CallToolRequestSchema, async (req) => {
  const tool = TOOLS.find((t) => t.name === req.params.name);
  if (!tool) return { isError: true, content: [{ type: "text", text: `Unknown tool: ${req.params.name}` }] };
  const token = process.env.APIFY_TOKEN;
  if (!token) return { isError: true, content: [{ type: "text", text: "Set APIFY_TOKEN (https://console.apify.com/settings/integrations) in the MCP server env." }] };
  const url = `https://api.apify.com/v2/acts/${tool.actor.replace("/", "~")}/run-sync-get-dataset-items?timeout=${TIMEOUT_SECS}&clean=true`;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(req.params.arguments || {}),
    });
    const body = await res.text();
    if (!res.ok) return { isError: true, content: [{ type: "text", text: `Apify error ${res.status}: ${body.slice(0, 2000)}` }] };
    const text = body.length > MAX_CHARS ? body.slice(0, MAX_CHARS) + `\n…truncated (${body.length} chars). Lower maxItems or set RIGEL_MAX_CHARS.` : body;
    return { content: [{ type: "text", text }] };
  } catch (e) {
    return { isError: true, content: [{ type: "text", text: `Request failed: ${e.message}` }] };
  }
});

await server.connect(new StdioServerTransport());
