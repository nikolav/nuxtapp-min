import { timestamp } from "drizzle-orm/pg-core";

// columns.helpers.ts
export const timestamps = {
  updated_at: timestamp("updated_at", { precision: 3 })
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
  created_at: timestamp("created_at", { precision: 3 }).defaultNow().notNull(),
};
