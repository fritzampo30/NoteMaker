// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBJh01-vfZ7_BhhPMCiZz-3MueQyIAU960",
  authDomain: "notemaker-90d7c.firebaseapp.com",
  projectId: "notemaker-90d7c",
  storageBucket: "notemaker-90d7c.firebasestorage.app",
  messagingSenderId: "534255745979",
  appId: "1:534255745979:web:50fa7a42b6afe63ba7229e"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)