import { db } from "./fb.js";
import { collection, doc, onSnapshot, query, orderBy } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

let projects = [];
let cat = "All";
const esc = (s) => { const d = document.createElement("div"); d.textContent = s || ""; return d.innerHTML; };

function drawProjects() {
  const list = cat === "All" ? projects : projects.filter((p) => p.category === cat);
  document.getElementById("projGrid").innerHTML = list.length
    ? list.map((p) => `<div class="card"><span class="tag">${esc(p.category)}</span><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p>${p.liveUrl ? `<a href="${esc(p.liveUrl)}" target="_blank">Live &rarr;</a>` : ""}${p.repoUrl ? `<a href="${esc(p.repoUrl)}" target="_blank">Code</a>` : ""}</div>`).join("")
    : `<div class="card"><p>No projects in this filter yet.</p></div>`;
}

document.getElementById("catBar").onclick = (e) => {
  const b = e.target.closest("button"); if (!b) return;
  document.querySelectorAll("#catBar button").forEach((x) => x.classList.remove("active"));
  b.classList.add("active"); cat = b.dataset.c; drawProjects();
};

onSnapshot(doc(db, "settings", "notice"), (s) => {
  const bar = document.getElementById("noticeBar");
  if (s.exists() && s.data().active && s.data().text) {
    document.getElementById("noticeText").textContent = s.data().text; bar.style.display = "flex";
  } else bar.style.display = "none";
});

onSnapshot(doc(db, "settings", "siteStats"), (s) => {
  if (!s.exists()) return;
  const d = s.data();
  if (d.projects) stProj.textContent = d.projects;
  if (d.clients) stCli.textContent = d.clients;
  if (d.uptime) stUp.textContent = d.uptime;
});

onSnapshot(query(collection(db, "services"), orderBy("createdAt", "asc")), (s) => {
  const arr = s.empty ? [{ icon: "∿", title: "Signal Processing", description: "Signal analysis & filtering." }, { icon: "▣", title: "Embedded Systems", description: "IoT & control systems." }, { icon: "🌐", title: "Web Development", description: "Modern scalable web apps." }] : s.docs.map((x) => x.data());
  srvGrid.innerHTML = arr.map((x) => `<div class="card"><b>${esc(x.icon)}</b><h3>${esc(x.title)}</h3><p>${esc(x.description)}</p></div>`).join("");
});

onSnapshot(query(collection(db, "companyProjects"), orderBy("createdAt", "desc")), (s) => {
  projects = s.docs.map((x) => ({ id: x.id, ...x.data() })); drawProjects();
});

onSnapshot(query(collection(db, "signals"), orderBy("createdAt", "desc")), (s) => {
  const arr = s.empty ? [{ code: "SG-10284", type: "RF Signal", status: "Active", strength: 92 }] : s.docs.map((x) => x.data());
  sigGrid.innerHTML = arr.slice(0, 6).map((x) => `<div class="card"><span class="tag">${esc(x.status)}</span><h3>${esc(x.code)}</h3><p>${esc(x.type)} &bull; ${esc(String(x.strength))}%</p></div>`).join("");
});