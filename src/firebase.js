// src/firebase.js

import { initializeApp } from "firebase/app";

import {
  getAuth
} from "firebase/auth";

import {
  getFirestore
} from "firebase/firestore";

import {
  getStorage
} from "firebase/storage";

import {
  getAnalytics
} from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDwBPtO5cqHHeApSlPK11gQSo6uX7dBoxU",
  authDomain: "minesh-rathva.firebaseapp.com",
  projectId: "minesh-rathva",
  storageBucket: "minesh-rathva.firebasestorage.app",
  messagingSenderId: "365800475712",
  appId: "1:365800475712:web:50292592d33280fa6123a5",
  measurementId: "G-MDYLGJQ5LC"
};

// INIT APP

const app = initializeApp(firebaseConfig);

// SERVICES

const auth = getAuth(app);

const db = getFirestore(app);

const storage = getStorage(app);

const analytics = getAnalytics(app);

// EXPORT

export {
  app,
  auth,
  db,
  storage,
  analytics
};