import get from "lodash-es/get";
import isString from "lodash-es/isString";

import { cloned } from "#shared/utils/cloned/cloned";
import { configItem } from "#shared/utils/config-item/config-item";
import { isNumeric } from "#shared/utils/is-numeric/is-numeric";
import { isPresent } from "#shared/utils/is-present/is-present";
import { onDebug } from "#shared/utils/on-debug/on-debug";
import { parseBoolean } from "#shared/utils/parse-boolean/parse-boolean";
import { resolved } from "~/utils/obs/resolved";
import { uuid } from "#shared/utils/uuid/uuid";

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

          //
          core: {
            cp: Object.assign.bind(Object),
          },

          // local
          cloned,
          uuid,
          resolved,
          parseBoolean,
          isNumeric,
          isPresent,
          onDebug,
          config: configItem,
        },
      },
    };
  },
});
