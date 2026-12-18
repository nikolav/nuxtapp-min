import { from, EMPTY, of, defer, Observable, BehaviorSubject } from "rxjs";
import { switchMap } from "rxjs/operators";
import {
  isSupported,
  getMessaging,
  onRegistered,
  onUnregistered,
  onMessage,
  register,
  unregister,
} from "firebase/messaging";

import { single$ } from "~/utils/obs/single-obs";
import { app } from "~/services/firebase/firebase";
import { useRequestNotifications$ } from "~/composables/device/use-request-notifications-obs";
import { useCleanup } from "~/composables/utils/use-cleanup";
import { useAppEmitter } from "~/composables/utils/use-app-emitter";

const messagingSupported$ = single$(defer(() => from(isSupported())));

export const useMessagingDeviceToken$ = () => {
  const { $$ } = useNuxtApp();
  const emitter$ = useAppEmitter();
  const cleanup = useCleanup();
  const notificationsEnabled$ = useRequestNotifications$();

  const messaging$ = messagingSupported$.pipe(
    switchMap((messagingSupported) => {
      return messagingSupported ? notificationsEnabled$ : EMPTY;
    }),
    switchMap((supportedEnabled) =>
      supportedEnabled ? of(getMessaging(app)) : EMPTY,
    ),
  );

  return {
    destroy$: messaging$.pipe(
      switchMap(
        (messaging) =>
          new Observable((observer) => {
            (async () => {
              await unregister(messaging);
              await cleanup.run();
              observer.next(void 0);
              observer.complete();
            })();
          }),
      ),
    ),
    tokens$: messaging$.pipe(
      switchMap((messaging) => {
        const tokens$ = new BehaviorSubject<Record<string, string>>({});

        cleanup.task(
          onMessage(messaging, (payload) => {
            emitter$.next(<TEventApp<TFCMMessagePayload>>{
              type: $$.config("app.events.EVENT_FMC_MESSAGE"),
              payload,
            });
          }),
        );

        cleanup.task(
          onRegistered(messaging, (fid) => {
            tokens$.next({
              ...tokens$.getValue(),
              ...{ [fid]: new Date().toISOString() },
            });
          }),
        );

        cleanup.task(
          onUnregistered(messaging, (fid) => {
            tokens$.next($$.omit({ ...tokens$.getValue() }, [fid]));
          }),
        );

        return new Observable((observer) => {
          (async () => {
            await register(messaging, {
              vapidKey: $$.config<string>("run.public.fcmVapidKey")!,
            });
            observer.next(void 0);
            observer.complete();
          })();
        }).pipe(switchMap(() => tokens$));
      }),
    ),
  };
};
