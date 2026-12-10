import type { InjectionKey } from "vue";
import type { Subject } from "rxjs";

export const TOKEN_appEmitter$ = <InjectionKey<Subject<TEventApp>>>Symbol();
