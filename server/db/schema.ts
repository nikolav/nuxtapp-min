import { pgTable, timestamp, varchar, uuid, json } from "drizzle-orm/pg-core";

export const tMain = pgTable("t_main", {
  id: uuid("id").defaultRandom().primaryKey(),

  key: varchar("key").notNull().unique(),
  data: json("data").$type<Record<string, unknown>>().notNull().default({}),

  // timestamps
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

export type Main = typeof tMain.$inferSelect;
export type NewMain = typeof tMain.$inferInsert;
