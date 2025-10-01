import { initializeApp, getApps, getApp } from 'firebase/app';

// Your web app's Firebase configuration
const firebaseConfig = {
  projectId: "studio-4552423616-1db54",
  appId: "1:592731640467:web:6bbeb9ab72f4d68d2c3366",
  apiKey: "AIzaSyBeCwMSq40sRDuoyS8gxa-qZPXtVYP6vWY",
  authDomain: "studio-4552423616-1db54.firebaseapp.com",
  messagingSenderId: "592731640467",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export { app };
