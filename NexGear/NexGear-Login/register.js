// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyBbpBtADqdT9gCGDWHR3MeKmb9kRi2D6rM",
    authDomain: "nexgear-login-a9909.firebaseapp.com",
    projectId: "nexgear-login-a9909",
    storageBucket: "nexgear-login-a9909.firebasestorage.app",
    messagingSenderId: "841556963192",
    appId: "1:841556963192:web:c7884c6897a9ba3a3ba28d",
    measurementId: "G-P5EM1DV583"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);

  //input

    const emailInput = document.getElementById('email').value;
    const passwordInput = document.getElementById('password').value;

//button

    const registerButton = document.getElementById('register-button');
    registerButton.addEventListener('click', (event) => { 
        event.preventDefault()
        alert(5)
    })
