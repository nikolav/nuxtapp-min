CREATE TABLE "t_users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"email" varchar NOT NULL UNIQUE,
	"password" varchar NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "ln_tags_users" (
	"users_id" uuid,
	"tags_id" uuid,
	"data" json,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "ln_tags_users_pkey" PRIMARY KEY("tags_id","users_id")
);
--> statement-breakpoint
ALTER TABLE "ln_tags_users" ADD CONSTRAINT "ln_tags_users_users_id_t_users_id_fkey" FOREIGN KEY ("users_id") REFERENCES "t_users"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "ln_tags_users" ADD CONSTRAINT "ln_tags_users_tags_id_t_tags_id_fkey" FOREIGN KEY ("tags_id") REFERENCES "t_tags"("id") ON DELETE CASCADE;