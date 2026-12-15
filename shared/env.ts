import "dotenv/config";
import { z } from "zod";

const reProd = /production/i;

const isProd = [
  //
  process.env.NODE_ENV,
].some((e) => e && reProd.test(e));

const schemaEnv = z.object({
  //
});

export const env = {
  ...schemaEnv.parse(process.env),
  isProd,
};
