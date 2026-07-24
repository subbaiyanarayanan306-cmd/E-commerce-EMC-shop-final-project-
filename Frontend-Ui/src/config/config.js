// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from 'firebase/auth'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDczmmG5r-byXo0lwodZu28yFOUJfX6qb0",
  authDomain: "poject-final.firebaseapp.com",
  projectId: "poject-final",
  storageBucket: "poject-final.firebasestorage.app",
  messagingSenderId: "189965765048",
  appId: "1:189965765048:web:e4792d2d1938368fd5e74d",
  measurementId: "G-SXD9L9YF3Y"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
 const auth=getAuth(app);
 const googleprovider=new GoogleAuthProvider();


// export default auth

export {auth,googleprovider}
