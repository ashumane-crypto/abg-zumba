// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database";

// ✅ Your Firebase config for Zumba Classes
const firebaseConfig = {
  apiKey: "AIzaSyCCcLIPuVta6FWXTgLn7gymcBHPt5JRvTw",
  authDomain: "zumbaclasses-48b73.firebaseapp.com",
  databaseURL: "https://zumbaclasses-48b73-default-rtdb.firebaseio.com",
  projectId: "zumbaclasses-48b73",
  storageBucket: "zumbaclasses-48b73.firebasestorage.app",
  messagingSenderId: "562488616977",
  appId: "1:562488616977:web:d3df895e3100f2cc9ba9b0",
  measurementId: "G-REGEPRJNDM",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Analytics (optional)
let analytics;
(async () => {
  if (await isSupported()) analytics = getAnalytics(app);
})();

// Export services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const rtdb = getDatabase(app); // Realtime Database
export default app;




