CREATE TABLE "t_tags" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"tag" varchar NOT NULL UNIQUE,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
