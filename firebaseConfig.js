// firebaseConfig.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-analytics.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDwSrdPYDzSdV4sK38k31JG60pxwbul0QU",
  authDomain: "checkpoint-383f9.firebaseapp.com",
  projectId: "checkpoint-383f9",
  storageBucket: "checkpoint-383f9.firebaseapp.com",
  messagingSenderId: "182123341377",
  appId: "1:182123341377:web:2606af815789331e2c48c0",
};

export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const auth = getAuth(app);
