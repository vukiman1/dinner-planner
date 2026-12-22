CREATE TABLE `planned_meal_dishes` (
	`date` text NOT NULL,
	`position` integer NOT NULL,
	`dish_id` text NOT NULL,
	PRIMARY KEY(`date`, `position`),
	FOREIGN KEY (`dish_id`) REFERENCES `dishes`(`id`) ON UPDATE no action ON DELETE cascade
);
