import type { ServiceAccount as TServiceAccount } from "firebase-admin/app";
import { cert, getApp, getApps, initializeApp } from "firebase-admin/app";
import { getMessaging } from "firebase-admin/messaging";
import memoize_ from "lodash-es/memoize";

import creds from "#server/config/key-firebase-adminsdk.credentials.json" with { type: "json" };

export const useApp = memoize_(() =>
  0 < getApps().length
    ? getApp()
    : initializeApp({
        credential: cert(<TServiceAccount>creds),
      }),
);

export const useMessaging = () => getMessaging(useApp());
