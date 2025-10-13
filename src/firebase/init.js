// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB_j3hL-37EN9MSO26ptfc6nFRvL63e7go",
  authDomain: "yushu-nutriconnect-c4209.firebaseapp.com",
  projectId: "yushu-nutriconnect-c4209",
  storageBucket: "yushu-nutriconnect-c4209.firebasestorage.app",
  messagingSenderId: "778004657495",
  appId: "1:778004657495:web:e41a110d33a2bf0a1cfa12"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);