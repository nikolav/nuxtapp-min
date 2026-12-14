// drizzle.config.ts
import { defineConfig } from "drizzle-kit";

import { params } from "./server/db/connection-params";

export default defineConfig({
  schema: "./server/db/schema.ts",
  out: "./server/db/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: params.url,
  },
  verbose: true,
});
