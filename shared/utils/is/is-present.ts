export const isPresent = <T>(v: TNullish<T>): v is T => null != v;
