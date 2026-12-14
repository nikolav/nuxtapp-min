// server/utils/db.ts
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import memoize_ from "lodash-es/memoize";

import { params } from "#server/db/connection-params";
import { relations } from "#server/db/schema";

export const useDB = memoize_(() =>
  drizzle({
    client: postgres(params.url),
    relations,
  }),
);
