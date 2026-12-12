import type { Observable } from "rxjs";

export type TMaybeAsync<T> = T | Observable<T> | Promise<T>;
export type TFnMaybeAsync<T = unknown> = () => TMaybeAsync<T>;
