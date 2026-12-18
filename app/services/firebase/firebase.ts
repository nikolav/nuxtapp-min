import { initializeApp, getApp, getApps } from "firebase/app";
// import { getAuth, GoogleAuthProvider } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";

import { firebaseConfig as config } from "#shared/config/firebase";

// initialize firebase
export const app = 0 < getApps().length ? getApp() : initializeApp(config);

// // Initialize Cloud Firestore and get a reference to the service
// export const auth = getAuth(app);

// // init auth providers
// const googleAuthProvider = new GoogleAuthProvider();
// googleAuthProvider.setCustomParameters({
//   prompt: "consent select_account",
// });

// export const firebaseOAuthProviders = {
//   google: googleAuthProvider,
// };

// export const firestore = getFirestore(app);
