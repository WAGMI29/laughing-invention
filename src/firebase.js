// src/firebase.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
 apiKey: "AIzaSyDFwJUFdhESnNILVEakKVLexZClP7OPW8c",
  authDomain: "project002-f38c2.firebaseapp.com",
  projectId: "project002-f38c2",
  storageBucket: "project002-f38c2.firebasestorage.app",
  messagingSenderId: "875816793143",
  appId: "1:875816793143:web:6f7f62ccf5e8ebd3af3bb2",
  measurementId: "G-J0JHE873LR"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };
