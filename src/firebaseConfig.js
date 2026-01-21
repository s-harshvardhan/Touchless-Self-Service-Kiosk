// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBlCTKVkWuRIPQObzEHI-6DCoLHX5xSmSM",
  authDomain: "thesis-touchless-kiosk.firebaseapp.com",
  projectId: "thesis-touchless-kiosk",
  storageBucket: "thesis-touchless-kiosk.appspot.com",
  messagingSenderId: "683028436422",
  appId: "1:683028436422:web:8ab149435d900d1ec40ec7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

export { db };