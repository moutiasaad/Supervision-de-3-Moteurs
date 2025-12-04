// src/firebase.js
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyC4y9r7l0c0RB0vT934Qs3Ea-5UwycICoM",
  authDomain: "suivermoture.firebaseapp.com",
  databaseURL: "https://suivermoture-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "suivermoture",
  storageBucket: "suivermoture.firebasestorage.app",
  messagingSenderId: "686917573737",
  appId: "1:686917573737:web:2cfe81b393fe6a238f96f8",
  measurementId: "G-P0G2R8Y4NX",
};

const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);
