# Coolours!

A colour palette selection tool built for fun by [Anthony Cregan](https://www.anthonycregan.co.uk/)

## Live Site

Visit [Coolours.perpetualsummer.ltd](https://coolours.perpetualsummer.ltd/)

## Development

Built with [React Router](https://reactrouter.com/) (framework mode, SSR).

```bash
npm install
npm run dev        # dev server with HMR at http://localhost:5173
npm test           # vitest
npm run typecheck
npm run build
```

## Deployment

The manual `deploy` job in GitLab CI SSHes to the VPS and runs `~/server/deploy.sh coolours.perpetualsummer.ltd`. That script pulls this repo into a checkout on the VPS, runs `npm install` and `npm run build`, then restarts the PM2 process serving `build/` on port 3007. See the `vps-hosting` repo.

## MCP server

### What it does

The Coolours MCP server lets AI agents show you the colour palettes they design. When an agent suggests a palette, it calls the server and gives you a link that opens the palette in Coolours, where you can preview and adjust it. It has three tools:

| Tool | What it does |
| ---- | ------------ |
| `create_palette_link` | Turns colours (hex, `rgb()`, CSS names) into a Coolours link. Also returns each colour's Coolours name and the WCAG contrast ratio of every pair |
| `parse_palette_link` | Reads a Coolours link back into colours, for example after you've edited the palette on the site |
| `export_palette` | Outputs the palette as CSS custom properties or a JS object, the same as the site's Export feature |

Coolours has no alpha channel, so colours with transparency are rejected.

### How to use it

Ask your agent for a palette and to show it in Coolours, for example: *"Design a dark-mode palette for a fintech dashboard and show it to me in Coolours."* Open the link it gives you, change the palette if you like, then paste the new link back so the agent can read your edits. Ask for CSS or JS when you want code for the palette.

### How to add it

The server is at `https://coolours.perpetualsummer.ltd/mcp` (remote, Streamable HTTP).

- **Claude Code:**
  ```sh
  claude mcp add --transport http coolours https://coolours.perpetualsummer.ltd/mcp
  ```
- **Claude (claude.ai and Claude Desktop):** go to Settings, then Connectors, choose Add custom connector, and paste the server URL.
- **VS Code and Cursor:** use the install links in the MCP button in the site's header.
- **Other agents:** add a remote (Streamable HTTP) MCP server with the server URL.

### Development

[`mcp/`](mcp/) is an MCP server that lets AI agents open the palettes they design in Coolours. See [mcp/README.md](mcp/README.md).

It's served publicly at `https://coolours.perpetualsummer.ltd/mcp` by the resource route [`app/routes/mcp.ts`](app/routes/mcp.ts), so the site build includes it and the site depends on the MCP SDK. The header's MCP button explains how to install it. Each initialize and tool call logs one JSON line (`mcp_initialize` / `mcp_tool_call`) to the PM2 logs. Rate limiting is in nginx (`vps-hosting`).

`mcp/` also has its own `package.json` and a stdio build for local development.

Palette links (`/create/RRGGBB-RRGGBB?name=...`) are a public contract: agents build them through the MCP server. Don't change the `create/:swatches?` route or `generateUrlPath` without checking `mcp/`.
