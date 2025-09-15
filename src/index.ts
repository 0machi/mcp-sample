import { StreamableHTTPTransport } from "@hono/mcp";
import { Hono } from "hono";
import { env } from "hono/adapter";
import { bearerAuth } from "hono/bearer-auth";
import { getMcpServer } from "./mcp";

export type Env = {
	Bindings: {
		MOVIE_DB: D1Database;
	};
};

const app = new Hono<Env>();
const transport = new StreamableHTTPTransport();
let isConnected = false;

app.use(
	"/mcp",
	bearerAuth({
		verifyToken: async (token, c) => {
			const { TOKEN } = env<{ TOKEN: string }>(c);
			return token === TOKEN;
		},
	}),
);

app.all("/mcp", async (c) => {
	const mcpServer = await getMcpServer(c);
	const connectedToServer = mcpServer.connect(transport).then(() => {
		isConnected = true;
	});
	if (!isConnected) {
		await connectedToServer;
	}
	return transport.handleRequest(c);
});

export default app;
