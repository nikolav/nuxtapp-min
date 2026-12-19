import { pgTable } from "drizzle-orm/pg-core";

import { timestamps } from "./mixin.timestamps";
import { uuid_primary } from "./mixin.uuid-primary";

export const main = pgTable("t_main", (t) => ({
  ...uuid_primary,

  key: t.varchar("key").notNull().unique(),
  data: t.json("data").$type<TJsonData>().notNull().default({}),

  ...timestamps,
}));

export type TModelMain = typeof main.$inferSelect;
export type TModelNewMain = typeof main.$inferInsert;
