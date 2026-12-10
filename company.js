import { db, fsOps } from "./fb.js";
const { collection, getDocs } = fsOps;

const gridEl = document.getElementById("companyProjectsGrid");
const filterWrap = document.getElementById("projectFilters");
const statProjectsEl = document.getElementById("statProjects");
let allSites = [];
let activeFilter = "all";

function renderSites() {
  if (!gridEl) return;
  const list = activeFilter === "all"
    ? allSites
    : allSites.filter((item) => item.status === activeFilter);

  if (!list.length) {
    gridEl.innerHTML = `<div class="proj-card"><p>এই ফিল্টারে এখনো কোনো প্রজেক্ট যুক্ত করা হয়নি।</p></div>`;
    return;
  }

  gridEl.innerHTML = list.map((site) => `
    <article class="proj-card">
      <div class="proj-top">
        <strong>${escapeHtml(site.name || site.id)}</strong>
        <span class="proj-badge">${escapeHtml(site.status || "active")}</span>
      </div>
      <p>${escapeHtml(site.notice || "JS SignalCraft connected system & web application.")}</p>
      ${site.url ? `<a class="proj-link" href="${escapeAttr(site.url)}" target="_blank" rel="noopener">Open Project →</a>` : ""}
    </article>
  `).join("");
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}
function escapeAttr(str) {
  return String(str).replace(/"/g, "&quot;");
}

filterWrap?.querySelectorAll(".pill").forEach((btn) => {
  btn.onclick = () => {
    filterWrap.querySelectorAll(".pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderSites();
  };
});

async function loadCompanyProjects() {
  try {
    const snap = await getDocs(collection(db, "jssc_sites"));
    allSites = [];
    snap.forEach((docSnap) => allSites.push({ id: docSnap.id, ...docSnap.data() }));
    if (statProjectsEl && allSites.length > 0) {
      statProjectsEl.textContent = `${allSites.length}+`;
    }
    renderSites();
  } catch {
    gridEl.innerHTML = `<div class="proj-card"><p>প্রজেক্ট লোড করা যাচ্ছে না—সংযোগ ও Rules যাচাই করুন।</p></div>`;
  }
}

loadCompanyProjects();