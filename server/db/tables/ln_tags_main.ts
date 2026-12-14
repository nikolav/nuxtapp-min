import {
  json,
  pgTable,
  primaryKey,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

import { main } from "./main";
import { tags } from "./tags";

export const ln_tags_main = pgTable(
  "ln_tags_main",
  {
    main_id: uuid("main_id")
      .notNull()
      .references(() => main.id, { onDelete: "cascade" }),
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
      name: "ln_tags_main_pkey",
      columns: [table.tags_id, table.main_id],
    }),
  ],
);
