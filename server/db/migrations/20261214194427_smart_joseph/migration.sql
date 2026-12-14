CREATE TABLE "ln_tags_assets" (
	"assets_id" uuid,
	"tags_id" uuid,
	"data" json,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "ln_tags_assets_pkey" PRIMARY KEY("tags_id","assets_id")
);
--> statement-breakpoint
CREATE TABLE "ln_tags_main" (
	"main_id" uuid,
	"tags_id" uuid,
	"data" json,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "ln_tags_main_pkey" PRIMARY KEY("tags_id","main_id")
);
--> statement-breakpoint
ALTER TABLE "t_assets" ADD COLUMN "parent_id" uuid;--> statement-breakpoint
ALTER TABLE "t_assets" ADD CONSTRAINT "t_assets_parent_id_t_assets_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "t_assets"("id") ON DELETE SET NULL;--> statement-breakpoint
ALTER TABLE "ln_tags_assets" ADD CONSTRAINT "ln_tags_assets_assets_id_t_assets_id_fkey" FOREIGN KEY ("assets_id") REFERENCES "t_assets"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "ln_tags_assets" ADD CONSTRAINT "ln_tags_assets_tags_id_t_tags_id_fkey" FOREIGN KEY ("tags_id") REFERENCES "t_tags"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "ln_tags_main" ADD CONSTRAINT "ln_tags_main_main_id_t_main_id_fkey" FOREIGN KEY ("main_id") REFERENCES "t_main"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "ln_tags_main" ADD CONSTRAINT "ln_tags_main_tags_id_t_tags_id_fkey" FOREIGN KEY ("tags_id") REFERENCES "t_tags"("id") ON DELETE CASCADE;