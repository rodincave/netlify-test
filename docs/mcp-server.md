# MCP Server

This page documents the Skybridge MCP server used for documentation search and
reference discovery.

## Endpoint

`https://docs.skybridge.tech/mcp`

## Server Metadata

- Name: Skybridge
- Version: 1.0.0
- Transport: http

## Capabilities

### SearchSkybridge

Search across the Skybridge knowledge base to find relevant information, code
examples, API references, and guides.

## Quick Install Buttons

<a href="https://cursor.com/en/install-mcp?name=skybridge&config=eyJ1cmwiOiJodHRwczovL2RvY3Muc2t5YnJpZGdlLnRlY2gvbWNwIn0%3D"><img src="https://cursor.com/deeplink/mcp-install-dark.svg" alt="Add Skybridge MCP server to Cursor" height="32" /></a>

[![Add to VS Code](https://img.shields.io/badge/Add%20to%20VS%20Code-007ACC?logo=visualstudiocode&logoColor=white)](vscode:mcp/install?%7B%22name%22%3A%22skybridge%22%2C%22url%22%3A%22https%3A%2F%2Fdocs.skybridge.tech%2Fmcp%22%7D)

[![Add to Claude Code](https://img.shields.io/badge/Add%20to%20Claude%20Code-111111?logo=anthropic&logoColor=white)](#claude-code-cli)

## Claude Code CLI

```bash
claude mcp add --transport http skybridge https://docs.skybridge.tech/mcp
```

## Generic MCP Config

Use this configuration with clients that accept `mcpServers` JSON.

```json
{
  "mcpServers": {
    "skybridge": {
      "url": "https://docs.skybridge.tech/mcp"
    }
  }
}
```
