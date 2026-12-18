export type TOptional<T = unknown> = T | undefined;
export type TNullish<T = unknown> = TOptional<T> | null;
export type TEventApp<TPayload = unknown> = {
  type: string;
  payload?: TPayload;
};
