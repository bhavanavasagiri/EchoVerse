// ✅ Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyDza64CtTcS8XI_UKgqJRCryCmUb3UK4",
  authDomain: "echoverse---india.firebaseapp.com",
  databaseURL: "https://echoverse---india-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "echoverse---india",
  storageBucket: "echoverse---india.appspot.com",
  messagingSenderId: "135917505994",
  appId: "1:135917505994:web:be7108ae55f45ee391333"
};

// ✅ Initialize Firebase
firebase.initializeApp(firebaseConfig);

// ✅ Login Logic
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!username || !password) {
    alert("Please fill in both Email and Password.");
    return;
  }

  // ✅ Check in Firebase if this email exists
  const dbRef = firebase.database().ref("echoverse-join-forms");

  let userFound = false;

  dbRef.once("value")
    .then(snapshot => {
      snapshot.forEach(child => {
        const userData = child.val();
        if (userData.email === username) {
          userFound = true;
        }
      });

      if (userFound) {
        alert("Login successful! Welcome to EchoVerse!");
        // window.location.href = "dashboard.html"; // Optional redirect
      } else {
        alert("You are not registered with EchoVerse.");
      }
    })
    .catch(error => {
      console.error("Error checking user:", error);
      alert("Something went wrong. Try again later.");
    });
});
