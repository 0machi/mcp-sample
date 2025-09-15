CREATE TABLE `movie` (
	`movie_id` integer PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`production_year` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `idx_movie_title` ON `movie` (`title`);--> statement-breakpoint
CREATE INDEX `idx_movie_production_year` ON `movie` (`production_year`);
