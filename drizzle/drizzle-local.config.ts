import { defineConfig } from "drizzle-kit";

export default defineConfig({
	out: "./drizzle",
	dialect: "sqlite",
	schema: "./drizzle/schema.ts",
	dbCredentials: {
		url: process.env.DB_CREDENTIALS_URL as string,
	},
});
