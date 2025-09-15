# movie-mcp
- MCP Server Sample App using @hono/mcp

# 環境構築
## D1
```bash
bun run install
bun run d1:local:migrate
bun run d1:local:seed
bun run d1:local:studio
```

## MCP Server
```bash
cp .example.vars .dev.vars
bun run dev
bunx @modelcontextprotocol/inspector
```

## MCP Inspector
```bash
bunx @modelcontextprotocol/inspector
```

- url: http://localhost:8787/mcp
- Header Name: Authorization
- Bearer Token: TOKEN
