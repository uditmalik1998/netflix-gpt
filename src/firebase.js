// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyBghxTIsKQM1zmC-LxOj1VnPo5qCJE00Mw",
    authDomain: "netflixgpt-b465f.firebaseapp.com",
    projectId: "netflixgpt-b465f",
    storageBucket: "netflixgpt-b465f.appspot.com",
    messagingSenderId: "666380766224",
    appId: "1:666380766224:web:71048a06b022f447418e95",
    measurementId: "G-9267W4C28P"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth();