import { first, shareReplay } from "rxjs/operators";

import type { TMaybeAsync } from "#shared/types/streams.types";
import { isPresent } from "#shared/utils/is-present/is-present";
import { to$ } from "~/utils/obs/to-obs";

export const single$ = <T = unknown>(stream: TMaybeAsync<T>) =>
  to$(stream).pipe(
    first(isPresent),
    shareReplay({ bufferSize: 1, refCount: false }),
  );
