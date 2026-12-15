import { json, pgTable, primaryKey, uuid } from "drizzle-orm/pg-core";

import { users } from "./users";
import { tags } from "./tags";
import { timestamps } from "./timestamps.mixin";

export const ln_tags_users = pgTable(
  "ln_tags_users",
  {
    users_id: uuid("users_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    tags_id: uuid("tags_id")
      .notNull()
      .references(() => tags.id, { onDelete: "cascade" }),

    data: json("data").$type<TJsonData>(),

    ...timestamps,
  },
  (table) => [
    primaryKey({
      name: "ln_tags_users_pkey",
      columns: [table.tags_id, table.users_id],
    }),
  ],
);
