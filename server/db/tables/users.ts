import { pgTable, varchar, uuid } from "drizzle-orm/pg-core";

import { timestamps } from "./timestamps.mixin";

export const users = pgTable("t_users", {
  id: uuid("id").defaultRandom().primaryKey(),

  email: varchar("email").notNull().unique(),
  password: varchar("password").notNull(),

  ...timestamps,
});

export type TModelUser = typeof users.$inferSelect;
export type TModelNewUser = typeof users.$inferInsert;
