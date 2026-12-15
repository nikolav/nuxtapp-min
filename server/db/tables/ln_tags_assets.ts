import { json, pgTable, primaryKey, uuid } from "drizzle-orm/pg-core";

import { assets } from "./assets";
import { tags } from "./tags";
import { timestamps } from "#server/db/mixins/timestamps";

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

    ...timestamps,
  },
  (table) => [
    primaryKey({
      name: "ln_tags_assets_pkey",
      columns: [table.tags_id, table.assets_id],
    }),
  ],
);
