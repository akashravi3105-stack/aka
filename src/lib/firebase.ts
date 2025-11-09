// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, GithubAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBXicZNTUaDs-Zx8KaCYB4TWE499sLjb50",
  authDomain: "mec-payalugaa.firebaseapp.com",
  projectId: "mec-payalugaa",
  storageBucket: "mec-payalugaa.firebasestorage.app",
  messagingSenderId: "968026328937",
  appId: "1:968026328937:web:f74a5a9beab2b3f5caf7f8",
  measurementId: "G-SM7J14YTHZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Providers
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();