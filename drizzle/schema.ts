import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const movieTable = sqliteTable(
	"movie",
	{
		movieId: integer("movie_id").primaryKey(),
		title: text("title").notNull(),
		productionYear: integer("production_year").notNull(),
	},
	(table) => [
		index("idx_movie_title").on(table.title),
		index("idx_movie_production_year").on(table.productionYear),
	],
);
