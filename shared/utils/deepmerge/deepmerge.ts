import mergeWith_ from "lodash-es/mergeWith";
import isArray_ from "lodash-es/isArray";
import difference_ from "lodash-es/difference";

import type { IDeepMergeOptions } from "#shared/types/deepmerge.types";

export const deepmerge = Object.assign(
  <T extends TJsonData = TJsonData>(
    options: IDeepMergeOptions<T> = { arrayMergeStrategy: deepmerge.replace },
  ) =>
    (target: T, ...sources: T[]): T =>
      mergeWith_(target, ...sources, (value: T, srcValue: T) =>
        isArray_(value) && isArray_(srcValue)
          ? options.arrayMergeStrategy(value, srcValue)
          : undefined,
      ),
  {
    concat: <T>(a1: T[], a2: T[]) => a1.concat(a2),
    concatDifference: <T>(a1: T[], a2: T[]) => a1.concat(difference_(a2, a1)),
    replace: <T>(_a1: T[], a2: T[]) => a2,
    replaceNonempty: <T>(a1: T[], a2: T[]) => (0 < a2.length ? a2 : a1),
    unique: <T>(a1: T[], a2: T[]) => [...new Set([...a1, ...a2])],
  },
);
