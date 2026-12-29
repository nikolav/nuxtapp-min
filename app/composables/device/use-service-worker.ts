import { EMPTY, switchMap } from "rxjs";

export const useServiceWorker = (path: string) => {
  const { $$, $window$ } = useNuxtApp();
  const registration$ = $$.single$(
    $window$.pipe(
      switchMap((w) =>
        "serviceWorker" in w.navigator
          ? from(w.navigator.serviceWorker.register(path))
          : EMPTY,
      ),
    ),
  );

  //

  return { registration$ };
};
