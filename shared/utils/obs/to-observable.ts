import { of, from, isObservable } from "rxjs";
import isArrayLikeObject from "lodash-es/isArrayLikeObject";

import { isPromiseLike } from "#shared/utils/is/is-promise-like";

export const toObservable = <T = unknown>(input: TMaybeAsync<T>) => {
  // Observable
  if (isObservable(input)) return input;

  // PromiseLike
  if (isPromiseLike<T>(input)) return from(input);

  // lists
  if (isArrayLikeObject(input)) return from(<T[]>Array.from(input));

  // values
  return of(input);
};
