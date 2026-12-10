import get from "lodash-es/get";

import { configItem } from "#shared/utils/config-item/config-item";
import { onDebug } from "#shared/utils/on-debug/on-debug";
import { isPresent } from "#shared/utils/is-present/is-present";

export default defineNuxtPlugin({
  enforce: "pre",
  name: "common-utils",
  setup: () => {
    return {
      provide: {
        $: {
          // lodash
          get,

          // local
          isPresent,
          onDebug,
          config: configItem,
        },
      },
    };
  },
});
