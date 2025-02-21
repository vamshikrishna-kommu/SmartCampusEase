import { initializeApp } from "firebase/app";
import { getAuth, initializeAuth, getReactNativePersistence } from "firebase/auth";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyA4ceJe3_fJO-vjJJk-xBdG6_9JNgL6_sc",
  authDomain: "smartcampusease.firebaseapp.com",
  projectId: "smartcampusease",
  storageBucket: "smartcampusease.firebaseapp.com",
  messagingSenderId: "116350625768",
  appId: "1:116350625768:android:c3a4ade715a9517190665d",
};

const app = initializeApp(firebaseConfig);
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});

export { auth };
