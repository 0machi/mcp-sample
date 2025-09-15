import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { asc, between, count, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/d1";
import type { Context } from "hono";
import z from "zod";
import { movieTable } from "../drizzle/schema";
import type { Env } from ".";

export const getMcpServer = async (c: Context<Env>) => {
	const server = new McpServer({
		name: "my-mcp-server",
		version: "1.0.0",
	});

	const db = drizzle(c.env.MOVIE_DB);

	server.registerTool(
		"get-all-movies",
		{
			title: "Get All Movies",
			description: "Get all list of movies",
		},
		async () => {
			const result = await db
				.select()
				.from(movieTable)
				.orderBy(desc(movieTable.productionYear), asc(movieTable.movieId));
			return { content: [{ type: "text", text: JSON.stringify(result) }] };
		},
	);

	server.registerTool(
		"get-movies-by-production-year",
		{
			title: "Get Movies By Production Year",
			description: "Get a list of movies produced between the specified years",
			inputSchema: {
				fromYear: z.number(),
				toYear: z.number(),
			},
		},
		async (params) => {
			const result = await db
				.select()
				.from(movieTable)
				.where(
					between(movieTable.productionYear, params.fromYear, params.toYear),
				)
				.orderBy(desc(movieTable.productionYear), asc(movieTable.movieId));
			return { content: [{ type: "text", text: JSON.stringify(result) }] };
		},
	);

	server.registerTool(
		"get-watched-movies-count-by-production-year",
		{
			title: "Get Watched Movies Count By Production Year",
			description: "Get the count of watched movies grouped by production year",
		},
		async () => {
			const result = await db
				.select({
					productionYear: movieTable.productionYear,
					watchedCount: count(movieTable.movieId),
				})
				.from(movieTable)
				.groupBy(movieTable.productionYear)
				.orderBy(desc(movieTable.productionYear));
			return { content: [{ type: "text", text: JSON.stringify(result) }] };
		},
	);

	return server;
};
