import type { Observable } from "rxjs";
import { from, of } from "rxjs";
import { filter, switchMap, take } from "rxjs/operators";

export default defineNuxtPlugin({
  name: "service-worker",
  dependsOn: ["global-this-window", "common-utils"],
  setup: (_nuxtapp) => {
    const { $window$, $$ } = useNuxtApp();

    const enabled$: Observable<boolean> = $$.single$(
      $window$.pipe(
        //
        switchMap((w) => of("serviceWorker" in w.navigator)),
      ),
    );

    const service$: Observable<ServiceWorkerContainer> = $$.single$(
      enabled$.pipe(
        //
        filter((enabled) => enabled),
        switchMap(() =>
          $window$.pipe(
            //
            switchMap((w) => of(w.navigator.serviceWorker)),
          ),
        ),
      ),
    );

    const ready$: Observable<ServiceWorkerRegistration> = service$.pipe(
      //
      switchMap((sw) => from(sw.ready)),
    );

    const register = (path: string, options?: RegistrationOptions) =>
      service$.pipe(
        //
        switchMap((sw) => from(sw.register(path, options))),
        take(1),
      );

    return {
      provide: {
        sw: {
          enabled$,
          service$,
          ready$,
          register,
        },
      },
    };
  },
});
