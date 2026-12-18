import { z } from "zod";

export const schemaStatusResultDump = z.object({
  error: z.unknown(),
  result: z.unknown(),
});
