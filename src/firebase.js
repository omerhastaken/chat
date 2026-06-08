// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getDatabase } from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBI4nbPXXo6oDvo6WgCasZPdwRCTCyvzzk",
  authDomain: "chat-f0c73.firebaseapp.com",
  databaseURL:
    "https://chat-f0c73-default-rtdb.europe-west1.firebasedatabase.app/",
  projectId: "chat-f0c73",
  storageBucket: "chat-f0c73.firebasestorage.app",
  messagingSenderId: "810062209621",
  appId: "1:810062209621:web:e5d13b017e7a7790072adc",
};

const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
