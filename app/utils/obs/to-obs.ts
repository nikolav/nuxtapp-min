import type { WatchOptions } from "vue";
import { toRef } from "vue";
import type { Observable } from "rxjs";
import { defer, from, isObservable } from "rxjs";
import { from as vufrom } from "@vueuse/rxjs";

import { isPromiseLike } from "#shared/utils/is/is-promise-like";

export const to$ = <T = unknown>(
  input: TMaybeAsync<T>,
  watchOptins: WatchOptions = { immediate: true },
) =>
  defer(() => {
    // Observable
    if (isObservable(input)) return input;

    // Promise / PromiseLike
    if (isPromiseLike<T>(input)) return from(input);

    // else Vue reactivity|getter
    return <Observable<T>>vufrom(toRef<T>(input), watchOptins);
  });
