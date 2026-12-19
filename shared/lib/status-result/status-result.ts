import type { ZodType } from "zod";

import { schemaStatusResultDump } from "#shared/schemas/status-result.schema";

export class StatusResult<TResult = unknown, TError = unknown> {
  constructor(
    public result: TNullish<TResult>,
    public error: TNullish<TError>,
  ) {}
  dump(schemaDump: ZodType = schemaStatusResultDump) {
    return schemaDump.parse(this);
  }
  static init(result: unknown, error: unknown = null) {
    return new StatusResult(result, error);
  }
}
