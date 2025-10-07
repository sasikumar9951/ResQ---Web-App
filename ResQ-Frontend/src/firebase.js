// Import Firebase modules
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import {getStorage} from 'firebase/storage'

const firebaseConfig = {
  apiKey: "AIzaSyBOde186BbRQNvMk-uwzfm-aRAlr0E0ehM",
  authDomain: "resq-ba3fc.firebaseapp.com",
  projectId: "resq-ba3fc",
  storageBucket: "resq-ba3fc.firebasestorage.app",
  messagingSenderId: "156324378227",
  appId: "1:156324378227:web:b57c8de4ca7d433f479c06",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
