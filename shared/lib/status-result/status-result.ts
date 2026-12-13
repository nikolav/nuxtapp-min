import type { ZodType } from "zod";
import { z } from "zod";

const schemaStatusResultDump = z.object({
  error: z.unknown(),
  result: z.unknown(),
});

export class StatusResult<TResult = unknown, TError = unknown> {
  constructor(
    public result: TNullish<TResult>,
    public error: TNullish<TError>,
  ) {}
  dump(schemaDump: ZodType = schemaStatusResultDump) {
    return schemaDump.parse(this);
  }
  static init(result: unknown, error?: unknown) {
    return new StatusResult(result, error);
  }
}
