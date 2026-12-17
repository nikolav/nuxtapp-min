import { from, of, throwError } from "rxjs";
import { switchMap, map } from "rxjs/operators";

export const useRequestNotifications$ = () => {
  const { $window$ } = useNuxtApp();
  return $window$.pipe(
    switchMap((w) => {
      if (!("Notification" in w))
        throwError(() => "Notification API is not supported.");
      return "granted" !== w.Notification.permission
        ? from(w.Notification.requestPermission())
        : of("granted");
    }),
    map((permission) => "granted" === permission),
  );
};
