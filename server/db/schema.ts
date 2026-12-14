// server/db/schema.ts
import { pgTable, text, timestamp, varchar, uuid } from "drizzle-orm/pg-core";

export const t_main = pgTable("t_main", {
  id: uuid("id").defaultRandom().primaryKey(),
  key: varchar().notNull().unique(),
  content: text(),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

export type Main = typeof t_main.$inferSelect;
export type NewMain = typeof t_main.$inferInsert;
