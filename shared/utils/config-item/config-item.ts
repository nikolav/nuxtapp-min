import get_ from "lodash-es/get";

import type { TNullish } from "#shared/types";
import { isPresent } from "#shared/utils/is-present/is-present";

export const configItem = <T = unknown>(path: string, DEFAULT?: T) => {
  let value: TNullish<T>;
  for (
    let configs = [() => useRuntimeConfig(), () => useAppConfig()],
      i = 0,
      len = configs.length;
    i < len && !isPresent(value);
    value = <TNullish<T>>get_(configs[i++]!(), path)
  );

  return value ?? DEFAULT;
};
