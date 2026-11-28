
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
  getAuth
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
  getFirestore
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

import {
  getStorage
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyDVnm_yXmvDh5oHafdjVgEdNSphSQEM-hg",
  authDomain: "pemungutan-suara-online.firebaseapp.com",
  projectId: "pemungutan-suara-online",
  storageBucket: "pemungutan-suara-online.firebasestorage.app",
  messagingSenderId: "966946886664",
  appId: "1:966946886664:web:5bc6195d5948c89cc62dbd",
  measurementId: "G-PQ1CZ8NE2Q"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
