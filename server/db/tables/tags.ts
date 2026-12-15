 import { pgTable, varchar } from "drizzle-orm/pg-core";

import { timestamps } from "./mixin.timestamps";
import { uuid_primary } from "./mixin.uuid-primary";

export const tags = pgTable("t_tags", {
  ...uuid_primary,

  tag: varchar("tag").unique().notNull(),

  ...timestamps,
});

export type TModelTags = typeof tags.$inferSelect;
export type TModelNewTags = typeof tags.$inferInsert;
