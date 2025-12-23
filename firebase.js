import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  where
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyB_-O__aTJ-fMDPmEuLe7Z1xIqNwlUyOLo",
  authDomain: "ofuje-e72dc.firebaseapp.com",
  projectId: "ofuje-e72dc",
  storageBucket: "ofuje-e72dc.firebasestorage.app",
  messagingSenderId: "885823596966",
  appId: "1:885823596966:web:e678834828ccc66aa2c767"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db, collection, addDoc, getDocs, query, where };
content://com.android.externalstorage.documents/tree/primary%3AOfuje%20::primary:Ofuje /html/firebase.js