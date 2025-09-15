import { faker } from "@faker-js/faker";
import { drizzle } from "drizzle-orm/bun-sqlite";
import { reset, seed } from "drizzle-seed";
import { movieTable } from "./schema";

async function main() {
	const db = drizzle(process.env.DB_CREDENTIALS_URL as string);
	await reset(db, { movieTable });

	const movieTitles = Array.from({ length: 10 }).map(
		() => `${faker.word.adjective()} ${faker.word.noun()}`,
	);
	await seed(db, { movieTable }).refine((f) => ({
		movieTable: {
			columns: {
				movieId: f.intPrimaryKey(),
				title: f.valuesFromArray({ values: movieTitles }),
				productionYear: f.year(),
			},
		},
	}));
}

main();
