import { initializeApp, cert } from "firebase-admin/app";

export default defineNitroPlugin((nitroapp) => {
  const app = initializeApp({
    credential: cert(JSON.parse(useRuntimeConfig().creds.firebaseAdmin)),
  });

  void app;
});
