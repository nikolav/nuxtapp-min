import { firstValueFrom } from "rxjs";
import { filter } from "rxjs/operators";

import { isPresent } from "#shared/utils/is/is-present";
import { to$ } from "./to-obs";

export const resolved = <T = unknown>(val: TMaybeAsync<T>, present = false) =>
  firstValueFrom(
    to$(val).pipe(filter((val) => (present ? isPresent(val) : true))),
  );
