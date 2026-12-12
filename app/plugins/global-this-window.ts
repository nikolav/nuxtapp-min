import { defer, EMPTY, of } from "rxjs";
import { catchError } from "rxjs/operators";

import { single$ } from "#shared/utils/single-obs/single-obs";
import { onDebug } from "#shared/utils/on-debug/on-debug";

export default defineNuxtPlugin({
  name: "global-this-window",
  setup: (_nuxtapp) => ({
    provide: {
      window$: single$(
        defer(() =>
          import.meta.client
            ? globalThis.window
              ? of(globalThis.window)
              : EMPTY
            : EMPTY,
        ).pipe(
          catchError((error) => {
            onDebug({ "plugin:global-this-window": error });
            return EMPTY;
          }),
        ),
      ),
    },
  }),
});
