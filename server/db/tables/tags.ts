import { pgTable, varchar, uuid } from "drizzle-orm/pg-core";

import { timestamps } from "#server/db/mixins/timestamps";

export const tags = pgTable("t_tags", {
  id: uuid("id").defaultRandom().primaryKey(),

  tag: varchar("tag").unique().notNull(),

  ...timestamps,
});

export type TModelTags = typeof tags.$inferSelect;
export type TModelNewTags = typeof tags.$inferInsert;
