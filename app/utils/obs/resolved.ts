import { firstValueFrom } from "rxjs";
import { filter } from "rxjs/operators";

import { to$ } from "./to-obs";
import { isPresent } from "#shared/utils/is-present/is-present";

export const resolved = <T = unknown>(val: TMaybeAsync<T>, present = false) =>
  firstValueFrom(
    to$(val).pipe(filter((val) => (present ? isPresent(val) : true))),
  );
