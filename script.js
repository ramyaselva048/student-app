import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js";
import { getDatabase, ref, push, onValue, remove, update } 
from "https://www.gstatic.com/firebasejs/12.12.1/firebase-database.js";

import { getAuth, onAuthStateChanged, signOut } 
from "https://www.gstatic.com/firebasejs/12.12.1/firebase-auth.js";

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
const db = getDatabase(app);
const auth = getAuth(app);

const list = document.getElementById("list");
const count = document.getElementById("count");
const welcome = document.getElementById("welcome");

let studentArray = [];
let userId = null;

// 🔐 AUTH CHECK
onAuthStateChanged(auth, (user) => {

  if (user) {
    userId = user.uid;

    // ✅ SHOW USER EMAIL
    welcome.innerText = "Welcome, " + user.email;

    loadStudents();

  } else {
    window.location.href = "login.html";
  }
});

// ➕ ADD
window.addStudent = () => {

  if (!userId) {
    alert("User not ready ❌");
    return;
  }

  const name = document.getElementById("name").value.trim();
  const roll = document.getElementById("roll").value.trim();

  if (!name || !roll) {
    alert("Fill all fields");
    return;
  }

  push(ref(db, "students/" + userId), { name, roll });

  document.getElementById("name").value = "";
  document.getElementById("roll").value = "";
};

// 📋 LOAD
function loadStudents() {
  onValue(ref(db, "students/" + userId), (snapshot) => {

    list.innerHTML = "";
    studentArray = [];
    let total = 0;

    if (!snapshot.exists()) {
      count.innerText = 0;
      return;
    }

    snapshot.forEach((child) => {
      const data = child.val();
      const key = child.key;

      total++;
      studentArray.push(data);

      const li = document.createElement("li");

      li.innerHTML = `
        ${data.name} - ${data.roll}
        <div>
          <button onclick="editStudent('${key}','${data.name}','${data.roll}')">✏️</button>
          <button onclick="deleteStudent('${key}')">❌</button>
        </div>
      `;

      list.appendChild(li);
    });

    count.innerText = total;
  });
}

// ❌ DELETE
window.deleteStudent = (id) => {
  remove(ref(db, "students/" + userId + "/" + id));
};

// ✏️ EDIT
window.editStudent = (id, name, roll) => {
  const newName = prompt("Name:", name);
  const newRoll = prompt("Roll:", roll);

  if (newName && newRoll) {
    update(ref(db, "students/" + userId + "/" + id), {
      name: newName,
      roll: newRoll
    });
  }
};

// 🔍 SEARCH
window.searchStudent = () => {
  const value = document.getElementById("search").value.toLowerCase();
  const items = document.querySelectorAll("#list li");

  items.forEach(li => {
    li.style.display = li.innerText.toLowerCase().includes(value) ? "" : "none";
  });
};

// 📥 DOWNLOAD
window.downloadData = () => {
  if (studentArray.length === 0) {
    alert("No data");
    return;
  }

  let csv = "Name,Roll\n";

  studentArray.forEach(s => {
    csv += `${s.name},${s.roll}\n`;
  });

  const blob = new Blob([csv]);
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "students.csv";
  a.click();
};

// 🚪 LOGOUT
window.logout = () => {
  signOut(auth)
    .then(() => {
      window.location.href = "login.html";
    })
    .catch(err => alert(err.message));
};