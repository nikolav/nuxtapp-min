import get from "lodash-es/get";

import { configItem } from "#shared/utils/config-item/config-item";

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
          config: configItem,
        },
      },
    };
  },
});
