import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyAIid_ahZz3yqwA4dbkSC5MKyyqyi5j39A",
  authDomain: "fir-prueba-e4bc8.firebaseapp.com",
  databaseURL: "https://fir-prueba-e4bc8-default-rtdb.firebaseio.com",
  projectId: "fir-prueba-e4bc8",
  storageBucket: "fir-prueba-e4bc8.firebasestorage.app",
  messagingSenderId: "641865933554",
  appId: "1:641865933554:web:8620353f20a67959cf266b",
  measurementId: "G-XR11N3KQD5"
};

// Initialize Firebase
let app;
let auth;
let db;

try {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  console.log('Firebase initialized successfully');
} catch (error) {
  console.error('Error initializing Firebase:', error);
}

export { auth, db };
export default app;