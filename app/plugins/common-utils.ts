import get from "lodash-es/get";
import isString from "lodash-es/isString";
import trim from "lodash-es/trim";
import isEmpty from "lodash-es/isEmpty";
import omit from "lodash-es/omit";
import reduce from "lodash-es/reduce";
import difference from "lodash-es/difference";

import { onDebug } from "#shared/utils/on-debug/on-debug";
import { parseBoolean } from "#shared/utils/parse-boolean/parse-boolean";
import { deepmerge } from "#shared/utils/deepmerge/deepmerge";
import { isNumeric } from "#shared/utils/is/is-numeric";
import { isPresent } from "#shared/utils/is/is-present";
import { uuid } from "#shared/utils/uuid/uuid";
import { idGen } from "#shared/utils/id-gen/id-gen";
import { configsItem } from "#shared/utils/configs-item/configs-item";
import { StatusResult } from "#shared/lib/status-result/status-result";

import { resolved } from "~/utils/obs/resolved";
import { single$ } from "~/utils/obs/single-obs";
import { to$ } from "~/utils/obs/to-obs";

export default defineNuxtPlugin({
  enforce: "pre",
  name: "common-utils",
  setup: () => {
    return {
      provide: {
        $: {
          // lodash
          difference,
          reduce,
          omit,
          isEmpty,
          trim,
          isString,
          get,

          // other 3rd party
          uuid,

          //
          core: {
            cp: Object.assign.bind(Object),
          },

          // observables
          to$,
          single$,

          // local
          res: StatusResult.init.bind(StatusResult),
          idGen,
          resolved,
          merge: Object.assign(deepmerge(), {
            concat: deepmerge({ arrayMergeStrategy: deepmerge.concat }),
            concatDifference: deepmerge({
              arrayMergeStrategy: deepmerge.concatDifference,
            }),
            replace: deepmerge({ arrayMergeStrategy: deepmerge.replace }),
            replaceNonempty: deepmerge({
              arrayMergeStrategy: deepmerge.replaceNonempty,
            }),
            unique: deepmerge({
              arrayMergeStrategy: deepmerge.unique,
            }),
          }),
          parseBoolean,
          isNumeric,
          isPresent,
          onDebug,
          config: configsItem,
        },
      },
    };
  },
});
