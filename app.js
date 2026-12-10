import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getFirestore, collection, doc, onSnapshot, query, orderBy } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDZyNK-zG3MYPf4bIXZLqTaFvjvf_LVgEc",
  authDomain: "js-signalcraft.firebaseapp.com",
  projectId: "js-signalcraft",
  storageBucket: "js-signalcraft.firebasestorage.app",
  messagingSenderId: "640265379878",
  appId: "1:640265379878:web:6ae531777cc20663dc46e7",
  measurementId: "G-DHK4FZHBNY"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const liveBadge = document.getElementById("liveNodeBadge");
const publicGrid = document.getElementById("publicSignalGrid");

const fallbackNodes = [
  { code: "SG-10284", type: "RF Signal", status: "Active", strength: 92 },
  { code: "SG-10283", type: "Wi-Fi 5GHz", status: "Active", strength: 78 },
  { code: "SG-10282", type: "Bluetooth", status: "Degraded", strength: 45 }
];

function renderNodes(items) {
  publicGrid.innerHTML = items
    .slice(0, 6)
    .map(
      (item) => `
      <article class="service-card">
        <div class="service-icon">${item.strength}%</div>
        <h3>${item.code} &bull; ${item.type}</h3>
        <p>Status: <strong>${item.status}</strong></p>
      </article>
    `
    )
    .join("");
}

// Sync site stats updated by Admin Panel
onSnapshot(
  doc(db, "settings", "siteStats"),
  (snap) => {
    if (snap.exists()) {
      const d = snap.data();
      if (d.projects) document.getElementById("statProjects").textContent = d.projects;
      if (d.clients) document.getElementById("statClients").textContent = d.clients;
      if (d.uptime) document.getElementById("statUptime").textContent = d.uptime;
    }
  },
  () => {}
);

// Sync live signals
const q = query(collection(db, "signals"), orderBy("createdAt", "desc"));
onSnapshot(
  q,
  (snap) => {
    liveBadge.textContent = "LIVE NODE";
    const list = snap.empty ? fallbackNodes : snap.docs.map((d) => d.data());
    renderNodes(list);
  },
  () => {
    liveBadge.textContent = "STAND-BY NODE";
    renderNodes(fallbackNodes);
  }
);