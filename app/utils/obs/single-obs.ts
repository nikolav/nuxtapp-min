import { first, shareReplay } from "rxjs/operators";

import type { TMaybeAsync } from "#shared/types/streams.types";
import { isPresent } from "#shared/utils/is-present/is-present";
import { True } from "#shared/utils/bool/bool";
import { to$ } from "~/utils/obs/to-obs";

export const single$ = <T = unknown>(stream: TMaybeAsync<T>, present = true) =>
  to$(stream).pipe(
    first(present ? isPresent : True),
    shareReplay({ bufferSize: 1, refCount: false }),
  );
