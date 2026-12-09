export const firebaseConfig = {
  apiKey: "REMPLACER_PAR_API_KEY",
  authDomain: "youngests-digital.firebaseapp.com",
  projectId: "youngests-digital",
  storageBucket: "youngests-digital.firebasestorage.app",
  messagingSenderId: "REMPLACER_PAR_SENDER_ID",
  appId: "REMPLACER_PAR_APP_ID"
};
export const isFirebaseConfigured =
  firebaseConfig.apiKey !== "REMPLACER_PAR_API_KEY" &&
  firebaseConfig.messagingSenderId !== "REMPLACER_PAR_SENDER_ID" &&
  firebaseConfig.appId !== "REMPLACER_PAR_APP_ID";
