// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyB4FpwutzWMaS-jwitS1AIkn0PKRk1KStQ",
  authDomain: "raj-e70ac.firebaseapp.com",
  databaseURL: "https://raj-e70ac-default-rtdb.firebaseio.com",
  projectId: "raj-e70ac",
  storageBucket: "raj-e70ac.firebasestorage.app",
  messagingSenderId: "498659669193",
  appId: "1:498659669193:web:a8be0ebf72c5e5347b8918",
  measurementId: "G-Q1PFKX9Q5T""
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };