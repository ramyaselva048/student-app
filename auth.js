import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/12.12.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDn5y7k9TNS6W9EGC4mhluQ6YHR3YT0S4E",
  authDomain: "student-management-syste-88d3d.firebaseapp.com",
  databaseURL: "https://student-management-syste-88d3d-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "student-management-syste-88d3d",
  storageBucket: "student-management-syste-88d3d.firebasestorage.app",
  messagingSenderId: "1083491537427",
  appId: "1:1083491537427:web:343602dcf84d7dd2f7e5e6"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

window.signup = () => {
  createUserWithEmailAndPassword(auth,
    email.value, password.value
  ).then(() => location.href="login.html")
   .catch(e => alert(e.message));
};

window.login = () => {
  signInWithEmailAndPassword(auth,
    email.value, password.value
  ).then(() => location.href="index.html")
   .catch(e => alert(e.message));
};

window.logout = () => {
  signOut(auth).then(()=>location.href="login.html");
};