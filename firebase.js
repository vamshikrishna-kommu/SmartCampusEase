import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA4ceJe3_fJO-vjJJk-xBdG6_9JNgL6_sc",
  authDomain: "smartcampusease.firebaseapp.com",
  projectId: "smartcampusease",
  storageBucket: "smartcampusease.firebasestorage.app",
  messagingSenderId: "116350625768",
  appId: "1:116350625768:android:c3a4ade715a9517190665d",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
