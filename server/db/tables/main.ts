import { pgTable, timestamp, varchar, uuid, json } from "drizzle-orm/pg-core";

export const main = pgTable("t_main", {
  id: uuid("id").defaultRandom().primaryKey(),

  key: varchar("key").notNull().unique(),
  data: json("data").$type<TJsonData>().notNull().default({}),

  // timestamps
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

export type TModelMain = typeof main.$inferSelect;
export type TModelNewMain = typeof main.$inferInsert;
