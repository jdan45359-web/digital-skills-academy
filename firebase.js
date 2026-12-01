
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
  getAuth
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import {
  getFirestore
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCJ9ha8McnHa3h955KppiCOJ6YWT13twB8",
  authDomain: "digital-skills-academy-e9ac9.firebaseapp.com",
  projectId: "digital-skills-academy-e9ac9",
  storageBucket: "digital-skills-academy-e9ac9.firebasestorage.app",
  messagingSenderId: "420962923867",
  appId: "1:420962923867:web:a10034d62cdc7dee3a167e"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
