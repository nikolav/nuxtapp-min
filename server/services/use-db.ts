import { drizzle } from "drizzle-orm/postgres-js";
import memoize from "lodash-es/memoize";

import { params } from "#server/db/connection-params";
import { relations } from "#server/db/schema";

export const useDB = memoize(() =>
  drizzle({
    connection: {
      url: params.url,
    },
    relations,
  }),
);
