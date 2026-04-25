// Firebase CDN imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getDatabase, ref, set } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCxsqenL5zqaOADD5hsqz0aw3c6_MsMZOE",
  authDomain: "echoverse--competitions.firebaseapp.com",
  projectId: "echoverse--competitions",
  storageBucket: "echoverse--competitions.firebasestorage.app",
  messagingSenderId: "460009815884",
  appId: "1:460009815884:web:1b166c58910a9e3aba19e9",
  databaseURL: "https://echoverse--competitions-default-rtdb.asia-southeast1.firebasedatabase.app"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Form submission
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("competeForm");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.querySelector("input[name='fullname']").value.trim();
    const email = document.querySelector("input[name='email']").value.trim();
    const phone = document.querySelector("input[name='phone']").value.trim();
    const age = document.querySelector("input[name='age']").value.trim();
    const location = document.querySelector("input[name='location']").value.trim();

    // Validation
    if (!name || !email || !phone || !age || !location) {
      alert("Please fill all required fields.");
      return;
    }

    if (phone.length !== 10) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }

    if (age < 10 || age > 30) {
      alert("Age must be between 10 and 30.");
      return;
    }

    const formData = { name, email, phone, age, location };

    try {
      // Save to Firebase
      await set(ref(db, "echoverse-competition-forms/" + Date.now()), formData);
      
      // Send confirmation email using EmailJS
      emailjs.send("service_ujtcfws", "template_1rdeq8w", {
        user_name: name,
        user_email: email,
        user_phone: phone,
        user_age: age,
        user_location: location,
        google_form_link: "https://docs.google.com/forms/d/e/1FAIpQLScsbn_5NTiQYy2gGMbsesx4Mf0bVb426YCavsuR_HT8-88fzA/viewform?usp=dialog",
      })
      .then(() => {
        console.log("Confirmation email sent!");
      })
      .catch((err) => {
        console.error("EmailJS error:", err);
      });

      alert("Form submitted successfully! Check your email for the confirmation link.");
      form.reset();
    } catch (error) {
      alert("Error submitting form: " + error.message);
    }
  });
});
