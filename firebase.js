// firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// ✅ Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCFMO4sFSqr8xMPFRtlnIlL3BjZOzxETQA",
  authDomain: "engagement-3fc94.firebaseapp.com",
  projectId: "engagement-3fc94",
  storageBucket: "engagement-3fc94.firebasestorage.app",
  messagingSenderId: "682799604961",
  appId: "1:682799604961:web:d44a518d722fba764f03a0",
  measurementId: "G-1JP6EFH2T7"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Firestore Database
export const db = getFirestore(app);
