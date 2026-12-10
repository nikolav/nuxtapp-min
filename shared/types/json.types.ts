import type z from "zod";

import {
  schemaJsonLiteral,
  schemaJsonData,
  schemaJsonDataRecord,
} from "#shared/schemas/json.schema";

export type TJsonLiteral = z.infer<typeof schemaJsonLiteral>;
export type TJson = z.infer<typeof schemaJsonData>;
export type TJsonData = z.infer<typeof schemaJsonDataRecord>;
