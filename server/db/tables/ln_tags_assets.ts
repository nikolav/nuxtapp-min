import {
  json,
  pgTable,
  primaryKey,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

import { assets } from "./assets";
import { tags } from "./tags";

export const ln_tags_assets = pgTable(
  "ln_tags_assets",
  {
    assets_id: uuid("assets_id")
      .notNull()
      .references(() => assets.id, { onDelete: "cascade" }),
    tags_id: uuid("tags_id")
      .notNull()
      .references(() => tags.id, { onDelete: "cascade" }),

    data: json("data").$type<TJsonData>(),

    created_at: timestamp("created_at").defaultNow().notNull(),
    updated_at: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    primaryKey({
      name: "ln_tags_assets_pkey",
      columns: [table.tags_id, table.assets_id],
    }),
  ],
);
