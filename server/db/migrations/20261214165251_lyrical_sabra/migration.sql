CREATE TABLE "t_main" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"key" varchar NOT NULL UNIQUE,
	"data" json DEFAULT '{}' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
