import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDX3AZwYpuXYfn6iepuBLgqhrkTqcVe8LA",
    authDomain: "prova-bd-nao-relacional.firebaseapp.com",
    projectId: "prova-bd-nao-relacional",
    storageBucket: "prova-bd-nao-relacional.firebasestorage.app",
    messagingSenderId: "678151039873",
    appId: "1:678151039873:web:ee2aebe9edf749d4139680"
  };
  

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);