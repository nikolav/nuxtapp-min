import get from "lodash-es/get";
import isString from "lodash-es/isString";

import { configItem } from "#shared/utils/config-item/config-item";
import { onDebug } from "#shared/utils/on-debug/on-debug";
import { isPresent } from "#shared/utils/is-present/is-present";
import { isNumeric } from "#shared/utils/is-numeric/is-numeric";

export default defineNuxtPlugin({
  enforce: "pre",
  name: "common-utils",
  setup: () => {
    return {
      provide: {
        $: {
          // lodash
          isString,
          get,

          // local
          isNumeric,
          isPresent,
          onDebug,
          config: configItem,
        },
      },
    };
  },
});
