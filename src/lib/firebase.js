import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCsbrP5CLczEfan1tWNoQJAMx2dWEfu9HI",
  authDomain: "facebooklogin-bb794.firebaseapp.com",
  projectId: "facebooklogin-bb794",
  storageBucket: "facebooklogin-bb794.firebasestorage.app",
  messagingSenderId: "301872677813",
  appId: "1:301872677813:web:4541743994fa1e97f94ffc",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);