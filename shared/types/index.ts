export type TNullish<T = unknown> = T | undefined | null;
export type TEventApp<TPayload = unknown> = {
  type: string;
  payload?: TPayload;
};
