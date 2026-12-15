CREATE TABLE "t_assets" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"key" varchar NOT NULL UNIQUE,
	"code" varchar UNIQUE,
	"type" varchar,
	"name" varchar,
	"status" varchar,
	"condition" varchar,
	"location" varchar,
	"data" json DEFAULT '{}' NOT NULL,
	"notes" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "t_assets_name_idx" ON "t_assets" ("name");--> statement-breakpoint
CREATE INDEX "t_assets_type_idx" ON "t_assets" ("type");--> statement-breakpoint
CREATE INDEX "t_assets_status_idx" ON "t_assets" ("status");