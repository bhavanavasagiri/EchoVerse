// Firebase SDK (No need to reinitialize here if already added in HTML)
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getDatabase, ref, set } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDza64CtTcS8XI_UKgqJRCryCmUb3UK4",
  authDomain: "echoverse---india.firebaseapp.com",
  databaseURL: "https://echoverse---india-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "echoverse---india",
  storageBucket: "echoverse---india.appspot.com",
  messagingSenderId: "135917505994",
  appId: "1:135917505994:web:be7108ae55f45ee391333"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Submit Form Logic
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("joinForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get input values
    const name = document.querySelector("input[name='fullname']").value;
    const stageName = document.querySelector("input[name='stagename']").value;
    const email = document.querySelector("input[name='email']").value;
    const phone = document.querySelector("input[name='phone']").value;
    const age= document.querySelector("input[name='age']").value;
    const role = document.querySelector("select[name='role']").value;
    const location = document.querySelector("input[name='location']").value;
    const gender = document.querySelector("input[name='gender']:checked")?.value;
    const portfolio = document.querySelector("input[name='portfolio']").value;
    const message = document.querySelector("textarea[name='message']").value;

    // Validate essential fields (simplified check)
    if (!name || !email || !phone || !age || !role || !location || !gender) {
      alert("Please fill all required fields.");
      return;
    }

    // Save to Firebase Realtime Database
    const formData = {
      name,
      stageName,
      email,
      phone,
      age,
      role,
      location,
      gender,
      portfolio,
      message
    };

    const newRef = ref(db, "echoverse-join-forms/" + Date.now());
    set(newRef, formData)
      .then(() => {
        alert("Form submitted successfully!");
        form.reset();
      })
      .catch((error) => {
        alert("Error: " + error.message);
      });
  });
});
