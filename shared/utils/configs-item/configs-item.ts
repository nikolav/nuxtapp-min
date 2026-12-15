import { z } from "zod";
import get_ from "lodash-es/get";

import { onDebug } from "#shared/utils/on-debug/on-debug";

const reSrcPath = /^(app|run)\.(.+)$/;
const schemaInput = z.string().regex(reSrcPath);

const configs = {
  app: () => useAppConfig(),
  run: () => useRuntimeConfig(),
};
type TKConfigs = keyof typeof configs;

const config = (key: TKConfigs) => configs[key]();

// app.foo.bar -> useAppConfig.foo.bar
// run.foo.bar -> useRuntimeConfig.foo.bar
export const configsItem = (configSrcPath: string, DEFAULT?: unknown) => {
  try {
    const [_m, src, path] = schemaInput.parse(configSrcPath).match(reSrcPath)!;
    return get_(config(<TKConfigs>src), path!, DEFAULT);
  } catch (error) {
    onDebug({ "*:config:get": error });
  }
  return DEFAULT;
};
