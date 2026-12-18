// # /firebase-messaging-sw.js

(() => {
  "use strict";

  const FIREBASE_VERSION = "12.19.0";
  const TAG = "[firebase-messaging-sw]";
  const nowIso = () => new Date().toISOString();

  // Toggle off in production if needed
  const DEBUG = true;

  const log = (...args) => {
    if (!DEBUG) return;
    // eslint-disable-next-line no-console
    console.log(TAG, nowIso(), ...args);
  };

  const warn = (...args) => {
    // eslint-disable-next-line no-console
    console.warn(TAG, nowIso(), ...args);
  };

  try {
    importScripts(
      `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-app-compat.js`,
      `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-messaging-compat.js`,
    );
  } catch (e) {
    warn("importScripts failed; FCM SW will be inactive.", e);
    return;
  }

  if (!self.firebase?.initializeApp) {
    warn("Firebase compat SDK not available on self.firebase; aborting.");
    return;
  }

  const firebaseConfig = {
    apiKey: "AIzaSyDQK3AWnvhc3d7c9aUa0UDq0Pi6Np1V2Wk",
    authDomain: "junhzyqmxyn--dev.firebaseapp.com",
    projectId: "junhzyqmxyn--dev",
    storageBucket: "junhzyqmxyn--dev.firebasestorage.app",
    messagingSenderId: "527729584059",
    appId: "1:527729584059:web:28cbd8bca772c69723469e",
  };

  try {
    if (!self.firebase.apps?.length) {
      self.firebase.initializeApp(firebaseConfig);
      log("Firebase initialized.");
    } else {
      log("Firebase already initialized.");
    }
  } catch (e) {
    warn("Firebase initializeApp failed; aborting.", e);
    return;
  }

  let messaging;
  try {
    messaging = self.firebase.messaging();
  } catch (e) {
    warn("firebase.messaging() failed; aborting.", e);
    return;
  }

  messaging.onBackgroundMessage((payload) => {
    try {
      log("Received background message payload:", { payload });

      const summary = {
        from: payload?.from,
        collapseKey: payload?.collapseKey,
        messageId: payload?.messageId,
        hasNotification: Boolean(payload?.notification),
        dataKeys: payload?.data ? Object.keys(payload.data) : [],
      };
      log("Payload summary:", summary);
    } catch (e) {
      warn("Error while logging payload:", e);
    }
  });

  self.addEventListener("install", () => {
    log("install");
  });

  self.addEventListener("activate", () => {
    log("activate");
  });
})();
