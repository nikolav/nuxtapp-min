import { firstValueFrom } from "rxjs";
import { filter } from "rxjs/operators";

import { isPresent } from "#shared/utils/is/is-present";
import { toObservable } from "#shared/utils/obs/to-observable";

export const toPromise = <T = unknown>(val: TMaybeAsync<T>, present = false) =>
  firstValueFrom(
    toObservable(val).pipe(filter((val) => (present ? isPresent(val) : true))),
  );
