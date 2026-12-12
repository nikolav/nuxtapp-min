export type TDeepmergeArrayMergeStrategy<T = unknown> = (
  targetArray: T[],
  sourceArray: T[],
) => T[];

export interface IDeepMergeOptions<T = unknown> {
  arrayMergeStrategy: TDeepmergeArrayMergeStrategy<T>;
}
