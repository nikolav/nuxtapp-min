 import { pgTable, varchar } from "drizzle-orm/pg-core";

import { timestamps } from "./timestamps.mixin";
import { uuid_primary } from "./uuid-primary.mixin";

export const tags = pgTable("t_tags", {
  ...uuid_primary,

  tag: varchar("tag").unique().notNull(),

  ...timestamps,
});

export type TModelTags = typeof tags.$inferSelect;
export type TModelNewTags = typeof tags.$inferInsert;
