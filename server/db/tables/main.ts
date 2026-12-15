import { pgTable, varchar, json } from "drizzle-orm/pg-core";

import { timestamps } from "./mixin.timestamps";
import { uuid_primary } from "./mixin.uuid-primary";

export const main = pgTable("t_main", {
  ...uuid_primary,

  key: varchar("key").notNull().unique(),
  data: json("data").$type<TJsonData>().notNull().default({}),

  ...timestamps,
});

export type TModelMain = typeof main.$inferSelect;
export type TModelNewMain = typeof main.$inferInsert;
