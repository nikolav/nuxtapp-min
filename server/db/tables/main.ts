import { pgTable, varchar, uuid, json } from "drizzle-orm/pg-core";

import { timestamps } from "#server/db/mixins/timestamps";

export const main = pgTable("t_main", {
  id: uuid("id").defaultRandom().primaryKey(),

  key: varchar("key").notNull().unique(),
  data: json("data").$type<TJsonData>().notNull().default({}),

  ...timestamps,
});

export type TModelMain = typeof main.$inferSelect;
export type TModelNewMain = typeof main.$inferInsert;
