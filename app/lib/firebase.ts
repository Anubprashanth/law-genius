import { initializeApp, getApps } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDZR5zl5cB0h7fZSbhycwoPyd8-XkTRBDA",
  authDomain: "vidhisetu-1f0e8.firebaseapp.com",
  projectId: "vidhisetu-1f0e8",
  storageBucket: "vidhisetu-1f0e8.firebasestorage.app",
  messagingSenderId: "180236427016",
  appId: "1:180236427016:web:c1f49fe6a4530765d156bd",
  measurementId: "G-EVMVE6S3GE"
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

const auth = getAuth(app);

const db = initializeFirestore(app, {
  localCache: persistentLocalCache({
    tabManager: persistentMultipleTabManager()
  })
});

const googleProvider = new GoogleAuthProvider();

export { app, auth, db, googleProvider };