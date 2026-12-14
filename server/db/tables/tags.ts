import { pgTable, timestamp, varchar, uuid } from "drizzle-orm/pg-core";

export const tags = pgTable("t_tags", {
  id: uuid("id").defaultRandom().primaryKey(),

  tag: varchar("tag").unique().notNull(),

  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

export type TModelTags = typeof tags.$inferSelect;
export type TModelNewTags = typeof tags.$inferInsert;
