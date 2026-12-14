import { z } from "zod";

export const schemaNumeric_gte2 = z.coerce.number().gte(2);
