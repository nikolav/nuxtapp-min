import { pgTable, varchar } from "drizzle-orm/pg-core";

import { timestamps } from "./mixin.timestamps";
import { uuid_primary } from "./mixin.uuid-primary";

export const users = pgTable("t_users", {
  ...uuid_primary,

  email: varchar("email").notNull().unique(),
  password: varchar("password").notNull(),

  ...timestamps,
});

export type TModelUser = typeof users.$inferSelect;
export type TModelNewUser = typeof users.$inferInsert;
