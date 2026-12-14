import "dotenv/config";
import { z } from "zod";

const reProd = /production/i;

export const isProd = [
  //
  process.env.NODE_ENV,
].some((e) => e && reProd.test(e));

export const schemaParams = z
  .object({
    NUXT_DATABASE_URL: z.url(),
    NUXT_DATABASE_URL_DEV: z.nullish(z.url()),
  })
  .transform((res) => ({
    url: isProd
      ? res.NUXT_DATABASE_URL
      : (res.NUXT_DATABASE_URL_DEV ?? res.NUXT_DATABASE_URL),
  }));

export const params = schemaParams.parse(process.env);
