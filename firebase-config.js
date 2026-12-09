
export const firebaseConfig = {
  apiKey: "AIzaSyBVUznhFBbUhJTLEMHcS5J8OUEc4dL6xUc",
  authDomain: "youngests-digital.firebaseapp.com",
  projectId: "youngests-digital",
  storageBucket: "youngests-digital.firebasestorage.app",
  messagingSenderId: "230012080539",
  appId: "1:230012080539:web:7f14b2a551e551aedc913e"
};

export const isFirebaseConfigured =
  firebaseConfig.apiKey !== "REMPLACER_PAR_API_KEY" &&
  firebaseConfig.messagingSenderId !== "REMPLACER_PAR_SENDER_ID" &&
  firebaseConfig.appId !== "REMPLACER_PAR_APP_ID";    
