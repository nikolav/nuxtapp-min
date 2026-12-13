import isFunction from "lodash-es/isFunction";

export const isPromiseLike = <T = unknown>(x: any): x is PromiseLike<T> =>
  isFunction(Object(x).then);
