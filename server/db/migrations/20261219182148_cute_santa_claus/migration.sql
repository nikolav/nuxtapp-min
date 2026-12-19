ALTER TABLE "t_main" ALTER COLUMN "created_at" SET DATA TYPE timestamp(3) USING "created_at"::timestamp(3);--> statement-breakpoint
ALTER TABLE "t_main" ALTER COLUMN "updated_at" SET DATA TYPE timestamp(3) USING "updated_at"::timestamp(3);--> statement-breakpoint
ALTER TABLE "t_tags" ALTER COLUMN "created_at" SET DATA TYPE timestamp(3) USING "created_at"::timestamp(3);--> statement-breakpoint
ALTER TABLE "t_tags" ALTER COLUMN "updated_at" SET DATA TYPE timestamp(3) USING "updated_at"::timestamp(3);--> statement-breakpoint
ALTER TABLE "t_assets" ALTER COLUMN "created_at" SET DATA TYPE timestamp(3) USING "created_at"::timestamp(3);--> statement-breakpoint
ALTER TABLE "t_assets" ALTER COLUMN "updated_at" SET DATA TYPE timestamp(3) USING "updated_at"::timestamp(3);--> statement-breakpoint
ALTER TABLE "ln_tags_assets" ALTER COLUMN "created_at" SET DATA TYPE timestamp(3) USING "created_at"::timestamp(3);--> statement-breakpoint
ALTER TABLE "ln_tags_assets" ALTER COLUMN "updated_at" SET DATA TYPE timestamp(3) USING "updated_at"::timestamp(3);--> statement-breakpoint
ALTER TABLE "ln_tags_main" ALTER COLUMN "created_at" SET DATA TYPE timestamp(3) USING "created_at"::timestamp(3);--> statement-breakpoint
ALTER TABLE "ln_tags_main" ALTER COLUMN "updated_at" SET DATA TYPE timestamp(3) USING "updated_at"::timestamp(3);--> statement-breakpoint
ALTER TABLE "t_users" ALTER COLUMN "updated_at" SET DATA TYPE timestamp(3) USING "updated_at"::timestamp(3);--> statement-breakpoint
ALTER TABLE "t_users" ALTER COLUMN "created_at" SET DATA TYPE timestamp(3) USING "created_at"::timestamp(3);--> statement-breakpoint
ALTER TABLE "ln_tags_users" ALTER COLUMN "updated_at" SET DATA TYPE timestamp(3) USING "updated_at"::timestamp(3);--> statement-breakpoint
ALTER TABLE "ln_tags_users" ALTER COLUMN "created_at" SET DATA TYPE timestamp(3) USING "created_at"::timestamp(3);