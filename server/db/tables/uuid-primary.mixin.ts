import { uuid } from "drizzle-orm/pg-core";

export const uuid_primary = {
  id: uuid("id").defaultRandom().primaryKey(),
};
