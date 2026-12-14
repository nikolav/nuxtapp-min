import type { AnyPgColumn } from "drizzle-orm/pg-core";
import {
  index,
  json,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

export const assets = pgTable(
  "t_assets",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    parent_id: uuid("parent_id").references((): AnyPgColumn => assets.id, {
      onDelete: "set null", // "set null" | "cascade" | "restrict"
    }),

    // search key|slug
    key: varchar("key").unique().notNull(),
    // domain identifier|sku
    code: varchar("code").unique(),

    // the category of the asset ("physical", "digital", "financial")
    type: varchar("type"),
    // descriptive name for the asset ("laptop", "office space")
    name: varchar("name"),
    // indicates the current status ("active", "disposed", "maintenance", "sold")
    status: varchar("status"),
    // condition of the asset ("new", "good", "needs repair")
    condition: varchar("condition"),
    // physical or digital location of the asset ("warehouse 1", "cloud server")
    location: varchar("location"),

    // data
    data: json("data").$type<TJsonData>().notNull().default({}),
    // detailed description of the asset
    notes: text("notes"),

    created_at: timestamp("created_at").defaultNow().notNull(),
    updated_at: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    index("t_assets_name_idx").on(table.name),
    index("t_assets_type_idx").on(table.type),
    index("t_assets_status_idx").on(table.status),
  ],
);

export type TModelAssets = typeof assets.$inferSelect;
export type TModelNewAssets = typeof assets.$inferInsert;
