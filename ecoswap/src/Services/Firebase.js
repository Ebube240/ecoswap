import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";
import {getFirestore} from "firebase/firestore";
import {getStorage} from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDppmrbKiD9ofB0P2_hKykUdKGgLRZivCE",
  authDomain: "ecoswap-16fcc.firebaseapp.com",
  projectId: "ecoswap-16fcc",
  storageBucket: "ecoswap-16fcc.firebasestorage.app",
  messagingSenderId: "216272690462",
  appId: "1:216272690462:web:c12431a82b1d1918ccbd0f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);