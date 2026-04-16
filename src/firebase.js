import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyD7ppn2aFuVs5tkNk1VUi9qgmNxg_iEiXw",
  authDomain: "lms-sm.firebaseapp.com",
  projectId: "lms-sm",
  storageBucket: "lms-sm.firebasestorage.app",
  messagingSenderId: "709199173912",
  appId: "1:709199173912:web:01b48d262e1815b8e2266d",
  measurementId: "G-LVXWVQNH42"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
