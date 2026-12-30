import { from, of } from "rxjs";
import { catchError, finalize, map, mergeMap, reduce } from "rxjs/operators";

import { useSet } from "~/composables/state/use-set";

const CONCURRENCY = 22;
export const useCleanup = <T = void>() => {
  const { $$ } = useNuxtApp();
  const gc = useSet<TFnMaybeAsync<T>>();

  const reset = () => {
    gc.clear();
  };
  const task = (cleanupTask: TFnMaybeAsync<T>) => {
    gc.add(cleanupTask);
  };
  const run = async () => {
    await $$.resolved(
      !$$.isEmpty(gc.items.value)
        ? from(gc.items.value).pipe(
            // execut cleanup
            mergeMap(
              (cleanup) =>
                $$.to$(cleanup()).pipe(
                  map(() => null),
                  // send errors
                  catchError((error) => of({ error })),
                ),
              CONCURRENCY,
            ),
            // collect errors
            reduce(
              (accum, res) => {
                if (null != res?.error) {
                  (<any[]>accum.error).push(res.error);
                }
                return accum;
              },
              $$.res(null, <any[]>[]),
            ),
            // map, close
            map((res) => res.dump()),
            finalize(reset),
          )
        : of($$.res(null, []).dump()),
      false,
    );
  };

  return { task, run, reset };
};
