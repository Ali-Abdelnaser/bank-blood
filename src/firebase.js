// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database"; 

const firebaseConfig = {
  apiKey: "AIzaSyD8qLXvdyGo4dZmsecLtWybN6BcSnWqH2Q",
  authDomain: "bank-blood-c9091.firebaseapp.com",
  databaseURL: "https://bank-blood-c9091-default-rtdb.firebaseio.com",
  projectId: "bank-blood-c9091",
  storageBucket: "bank-blood-c9091.firebasestorage.app",
  messagingSenderId: "678085599116",
  appId: "1:678085599116:web:97e22388fc9b05d8ea00a9",
  measurementId: "G-T72CPL7YFV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const rtdb = getDatabase(app);

export { app, auth, db, rtdb };
