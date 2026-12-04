# querying.ai plugins

Plugins that connect AI coding agents to [querying.ai](https://querying.ai): answers and cited sources from ChatGPT, Gemini, Perplexity, Google AI Overviews, Copilot and other AI engines, web search and scraping, prompt research, online store and social reads, Brand Index intelligence, ad libraries, and GEO monitors.

Every client talks to the remote MCP server `https://mcp.querying.ai/mcp`. The first time the agent uses it, your browser opens the querying.ai sign-in page; approve the connection and the agent is connected to your account. You can see and disconnect connected apps at https://querying.ai/dashboard/keys.

## Install

Claude Code:

```bash
claude plugin marketplace add OPACTOR-DEV/querying-plugins
claude plugin install querying@querying
```

Then run `/mcp` and choose Authenticate for `querying`.

Codex:

```bash
codex plugin marketplace add OPACTOR-DEV/querying-plugins
codex plugin add querying@querying
codex mcp login querying
```

The last command opens the sign-in page in your browser if Codex has not opened it already.

Cursor:

```bash
cursor-agent plugin marketplace add https://github.com/OPACTOR-DEV/querying-plugins
```

Then open `/plugins` in Cursor Agent and install `querying`, and click Connect (or sign in from `/mcp`).

Gemini CLI:

```bash
gemini extensions install https://github.com/OPACTOR-DEV/querying-plugins
```

Then run `/mcp auth querying`.

Any other MCP client: add a Streamable HTTP server at `https://mcp.querying.ai/mcp`. Clients that support MCP authorization sign in on their own. For a client without a browser, such as a CI job, send the header `Authorization: Bearer <key>` with an API key from https://querying.ai/dashboard/keys. Agents that read Agent Skills can use [skills/querying/SKILL.md](skills/querying/SKILL.md).

## Layout

- `plugins/querying/`: the plugin for Claude Code, Codex and Cursor (manifests, MCP config, skill, icons).
- `gemini-extension.json`, `GEMINI.md`: the Gemini CLI extension at the repository root.
- `skills/querying/`: the skill, copied into `plugins/querying/skills/` and `GEMINI.md` by `node scripts/sync-skill.mjs`.
- `server.json`: the MCP Registry entry.

Docs: https://docs.querying.ai/prompting-mcp. CLI: `npm install -g @querying/cli` (https://docs.querying.ai/cli). License: MIT.
